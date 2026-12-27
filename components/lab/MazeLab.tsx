"use client";

// The maze robot: it learns a maze from points alone, using the method in core/lab/maze.ts. You
// can change the maze at any time and see if it can learn the new one.

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useAnimator } from "@/components/motion/useAnimator";
import { COLS, MAZES, POINTS, ROWS, blankBrain, copyBrain, runTry, shortest, type Brain, type Maze, type Square, type Try } from "@/core/lab/maze";
import { finishChallenge } from "@/services/progress/localLabStore";
import MazeBoard, { Coin, Mud, squareName } from "./MazeBoard";
import { Card, Choices, LabSlider } from "./parts";

interface Attempt {
  steps: number;
  reached: boolean;
}
interface Walk {
  path: number[];
  at: number;
  stepMs: number;
}
const TOOLS: { kind: Square; label: string }[] = [
  { kind: "wall", label: "Wall" },
  { kind: "mud", label: `Mud ${POINTS.mud}`.replace("-", "−") },
  { kind: "coin", label: `Coin +${POINTS.coin}` },
  { kind: "floor", label: "Erase" },
];
const FIRST = MAZES[0].maze;
const HELLO = "It knows nothing yet. Let it practice, or watch it wander.";

export default function MazeLab() {
  const [mazeId, setMazeId] = useState(MAZES[0].id);
  const [maze, setMaze] = useState<Maze>(FIRST);
  const [brain, setBrain] = useState<Brain>(blankBrain);
  const [tries, setTries] = useState<Attempt[]>([]);
  const [curiosity, setCuriosity] = useState(0.2);
  const [walk, setWalk] = useState<Walk>({ path: [FIRST.start], at: 0, stepMs: 0 });
  const [busy, setBusy] = useState<"practice" | "show" | null>(null);
  const [note, setNote] = useState(HELLO);
  const [tool, setTool] = useState<Square>("wall");
  // The way it knew when it last reached the charger, and whether you've built a wall across it.
  const [way, setWay] = useState<{ path: number[]; blocked: boolean } | null>(null);
  // The square the keyboard is on. It's the only one Tab stops at; arrow keys reach the rest.
  const [spot, setSpot] = useState(FIRST.start);
  const { play, stop } = useAnimator();
  const board = useRef<HTMLDivElement>(null);
  const painting = useRef(false);

  const best = shortest(maze);
  const arrived = walk.at === walk.path.length - 1 && walk.path[walk.at] === maze.goal;

  function home(m: Maze) {
    stop();
    setBusy(null);
    setWalk({ path: [m.start], at: 0, stepMs: 0 });
  }
  function reset(m: Maze) {
    home(m);
    setMaze(m);
    setBrain(blankBrain());
    setTries([]);
    setWay(null);
    setNote(HELLO);
  }

  /** The robot shows the best way it knows, without exploring or learning. */
  function show(b: Brain) {
    const t = runTry(maze, b, 0, Math.random, false);
    const stepMs = Math.max(16, Math.min(110, 2600 / t.path.length));
    setBusy("show");
    play((ms) => {
      const at = Math.min(t.path.length - 1, Math.floor(ms / stepMs));
      setWalk({ path: t.path, at, stepMs });
      if (at < t.path.length - 1) return false;
      setBusy(null);
      finished(t);
      return true;
    });
  }

  function finished(t: Try) {
    const steps = t.path.length - 1;
    if (t.reached) {
      if (steps === best) finishChallenge("maze", "shortest");
      if (way?.blocked) finishChallenge("maze", "relearn");
      setWay({ path: t.path, blocked: false });
      setNote(steps === best ? `It got there in ${steps} steps. That's the shortest way there is.` : `It got there in ${steps} steps. The shortest way takes ${best}. More curiosity could help it find that.`);
    } else if (t.points >= 20) {
      finishChallenge("maze", "loophole");
      setNote(`It earned ${t.points} points and never went to the charger. It isn't broken. It found that the coin pays better.`);
    } else {
      setNote(best === null ? "There's no way to the charger any more. Erase a wall." : "Its battery ran out before it found the charger. Let it practice more.");
    }
  }

  function practiceTries(count: number) {
    const b = copyBrain(brain);
    const log = [...tries];
    const each = count <= 10 ? 110 : 1700 / count;
    let done = 0;
    setBusy("practice");
    setNote("Practicing. It tries, gets points or doesn't, and remembers.");
    play((ms) => {
      const upTo = Math.min(count, Math.floor(ms / each) + 1);
      let last: Try | null = null;
      for (; done < upTo; done++) {
        last = runTry(maze, b, curiosity, Math.random);
        log.push({ steps: last.path.length - 1, reached: last.reached });
      }
      if (last) {
        setBrain(copyBrain(b));
        setTries([...log]);
        setWalk({ path: last.path, at: last.path.length - 1, stepMs: 0 });
      }
      if (done < count) return false;
      show(b);
      return true;
    });
  }

  function paint(i: number) {
    if (i === maze.start || i === maze.goal || maze.squares[i] === tool) return;
    home(maze);
    setMaze({ ...maze, squares: maze.squares.map((s, k) => (k === i ? tool : s)) });
    const blocks = tool === "wall" && way !== null && way.path.includes(i);
    if (blocks) setWay({ ...way, blocked: true });
    if (blocks || way?.blocked) setNote("You blocked the way it knew. It doesn't know that yet. Let it practice.");
    else setNote(tries.length > 0 ? "The maze changed, but its memory didn't. Let it practice again." : HELLO);
  }
  function squareUnder(e: PointerEvent): number | null {
    const box = board.current!.getBoundingClientRect();
    const c = Math.floor(((e.clientX - box.left) / box.width) * COLS);
    const r = Math.floor(((e.clientY - box.top) / box.height) * ROWS);
    return c < 0 || c >= COLS || r < 0 || r >= ROWS ? null : r * COLS + c;
  }
  function drag(e: PointerEvent) {
    if (!painting.current) return;
    const i = squareUnder(e);
    if (i !== null) paint(i);
  }
  function onKey(e: KeyboardEvent, i: number) {
    const to = { ArrowUp: i - COLS, ArrowDown: i + COLS, ArrowLeft: i % COLS ? i - 1 : -1, ArrowRight: (i + 1) % COLS ? i + 1 : -1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    board.current?.querySelector<HTMLElement>(`[data-square="${to}"]`)?.focus();
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
      <div className="unit-panel flex flex-col gap-4 rounded-3xl p-4 sm:p-5">
        <div
          ref={board}
          className="cursor-pointer touch-none"
          onPointerDown={(e) => {
            painting.current = true;
            drag(e);
          }}
          onPointerMove={drag}
          onPointerUp={() => (painting.current = false)}
          onPointerCancel={() => (painting.current = false)}
          onPointerLeave={() => (painting.current = false)}
        >
          <MazeBoard
            maze={maze}
            brain={brain}
            path={walk.path}
            at={walk.at}
            stepMs={walk.stepMs}
            happy={arrived}
            cell={(i, look) => (
              <button
                type="button"
                data-square={i}
                tabIndex={i === spot ? 0 : -1}
                onFocus={() => setSpot(i)}
                aria-label={squareName(maze, i)}
                // Mouse and touch are handled by the board above. This is for the keyboard.
                onClick={(e) => e.detail === 0 && paint(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="block w-full cursor-pointer rounded-[18%] focus-visible:outline-offset-0"
              >
                {look}
              </button>
            )}
          />
        </div>
        <p role="status" className="min-h-12 leading-snug sm:min-h-6">
          {note}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-[color-mix(in_srgb,var(--unit)_22%,var(--surface))] pt-4">
          <p className="text-sm font-semibold">Change the maze</p>
          <div role="group" aria-label="What to paint" className="flex flex-wrap gap-2">
            {TOOLS.map((t) => (
              <button
                key={t.kind}
                type="button"
                aria-pressed={tool === t.kind}
                onClick={() => setTool(t.kind)}
                className={`option flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-medium ${tool === t.kind ? "option--on" : ""}`}
              >
                {t.kind === "mud" && <Mud className="h-5 w-5" />}
                {t.kind === "coin" && <Coin className="h-5 w-5" />}
                {t.kind === "wall" && <span className="h-4 w-4 rounded bg-[color-mix(in_srgb,var(--unit)_58%,var(--ink))]" aria-hidden />}
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Choices
          label="Which maze"
          options={MAZES.map((m) => ({ value: m.id, label: m.name }))}
          value={mazeId}
          onChange={(id) => {
            setMazeId(id);
            reset(MAZES.find((m) => m.id === id)!.maze);
          }}
        />
        <Card>
          <LabSlider
            label="Curiosity"
            reading={curiosity === 0 ? "Always its favorite move" : curiosity === 1 ? "Always tries something new" : `Tries something new ${Math.round(curiosity * 100)}% of the time`}
            low="Plays it safe"
            high="Explores"
            value={curiosity}
            min={0}
            max={1}
            step={0.05}
            onChange={setCuriosity}
          />
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <button type="button" onClick={() => practiceTries(10)} className="btn-primary col-span-2 px-6 py-3 text-lg">
              Practice 10 tries
            </button>
            <button type="button" onClick={() => practiceTries(100)} className="btn-secondary px-3 py-2.5">
              100 tries
            </button>
            <button type="button" onClick={() => show(brain)} disabled={busy === "show"} className="btn-secondary px-3 py-2.5 disabled:opacity-50">
              Show me
            </button>
          </div>
        </Card>
        <TryChart tries={tries} best={best} />
        <button type="button" onClick={() => reset(MAZES.find((m) => m.id === mazeId)!.maze)} className="self-start px-1 text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline">
          Wipe its memory and start over
        </button>
      </div>
    </div>
  );
}

const SHOWN = 48;
const TOP = 60;

/** One bar per try: how many steps it took. Shorter is better. */
function TryChart({ tries, best }: { tries: Attempt[]; best: number | null }) {
  const [over, setOver] = useState<number | null>(null);
  const first = Math.max(0, tries.length - SHOWN);
  const shown = tries.slice(first);
  const picked = over !== null && shown[over] ? over : shown.length - 1;
  const t = shown[picked];
  return (
    <Card title="Steps in each try" aside={t ? `Try ${first + picked + 1}: ${t.reached ? `${t.steps} steps` : "battery ran out"}` : "Shorter is better"} className="flex-1">
      <div className="relative h-28" onPointerLeave={() => setOver(null)}>
        <div className="flex h-full items-end gap-[2px] border-b border-line-strong" role="img" aria-label={`${tries.length} tries. ${tries.filter((x) => x.reached).length} reached the charger.`}>
          {Array.from({ length: SHOWN }, (_, i) => {
            const x = shown[i];
            return (
              <span key={i} className="flex h-full min-w-0 flex-1 items-end" onPointerEnter={() => setOver(i)}>
                {x && (
                  <span
                    className="block w-full rounded-t-[3px]"
                    style={{
                      height: `${x.reached ? (Math.min(x.steps, TOP) / TOP) * 100 : 100}%`,
                      background: x.reached ? "var(--unit)" : "var(--fill-strong)",
                      opacity: over === null || over === i ? 1 : 0.5,
                    }}
                  />
                )}
              </span>
            );
          })}
        </div>
        {best !== null && (
          <div className="pointer-events-none absolute inset-x-0 border-t-[1.5px] border-dashed border-muted" style={{ bottom: `${(best / TOP) * 100}%` }}>
            {tries.length < SHOWN * 0.7 && <span className="absolute right-0 bottom-1 text-[0.8125rem] text-muted">Shortest way: {best}</span>}
          </div>
        )}
      </div>
      <p className="mt-2.5 flex flex-wrap gap-x-4 text-[0.8125rem] text-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[var(--unit)]" aria-hidden /> Reached the charger
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-fill-strong" aria-hidden /> Battery ran out
        </span>
      </p>
    </Card>
  );
}
