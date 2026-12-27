"use client";

// The group finder: dots with no labels, split into as many groups as you ask for. The method
// (k-means clustering) is in core/lab/groups.ts.

import { useState, type MouseEvent } from "react";
import { useAnimator } from "@/components/motion/useAnimator";
import { dotSets, joinNearest, moveCenters, settled, startCenters, type Dot, type DotSet } from "@/core/lab/groups";
import { seededRandom } from "@/core/lesson/shuffle";
import { finishChallenge } from "@/services/progress/localLabStore";
import DotPlot from "./DotPlot";
import { Card, Choices } from "./parts";

const SETS: DotSet[] = [...dotSets(seededRandom(11)), { id: "own", name: "Your own", across: ["", ""], up: ["", ""], real: 0, dots: [] }];
const COUNTS = [2, 3, 4, 5];
const MOST_DOTS = 90;

interface Work {
  centers: Dot[];
  /** Which center each dot belongs to, or null before it starts. */
  joined: number[] | null;
  rounds: number;
  done: boolean;
}
const NOTHING: Work = { centers: [], joined: null, rounds: 0, done: false };

export default function GroupsLab() {
  const [set, setSet] = useState(SETS[0]);
  const [dots, setDots] = useState<Dot[]>(SETS[0].dots);
  const [count, setCount] = useState(2);
  const [work, setWork] = useState<Work>(NOTHING);
  const [busy, setBusy] = useState(false);
  /** Average distance from a dot to its center, for each number of groups tried so far. */
  const [spread, setSpread] = useState<Record<number, number>>({});
  const { play, stop } = useAnimator();

  function clear() {
    stop();
    setBusy(false);
    setWork(NOTHING);
  }
  function pickSet(id: string) {
    const next = SETS.find((s) => s.id === id)!;
    clear();
    setSet(next);
    setDots(next.dots);
    setSpread({});
  }
  function addDot(e: MouseEvent<HTMLDivElement>) {
    if (dots.length >= MOST_DOTS) return;
    const box = e.currentTarget.getBoundingClientRect();
    clear();
    setSpread({});
    setDots([...dots, { x: (e.clientX - box.left) / box.width, y: 1 - (e.clientY - box.top) / box.height }]);
  }

  /** Ten dots around one spot, so "Your own" works without a mouse too. */
  function dropTen() {
    const middle = { x: 0.18 + Math.random() * 0.64, y: 0.2 + Math.random() * 0.6 };
    const near = (v: number) => Math.min(0.97, Math.max(0.03, v + (Math.random() + Math.random() - 1) * 0.16));
    clear();
    setSpread({});
    setDots([...dots, ...Array.from({ length: 10 }, () => ({ x: near(middle.x), y: near(middle.y) }))].slice(0, MOST_DOTS));
  }

  /** The best of a few random starts, because a bad start can get stuck. Real tools do this too. */
  function goodStart(): Dot[] {
    const runs = Array.from({ length: 8 }, () => {
      const start = startCenters(dots, count, Math.random);
      let centers = start;
      for (let i = 0; i < 40; i++) centers = moveCenters(dots, joinNearest(dots, centers), centers);
      return { start, miss: distance(dots, centers) };
    });
    return runs.reduce((a, b) => (b.miss < a.miss - 1e-9 ? b : a)).start;
  }

  function finished(w: Work) {
    setSpread((s) => ({ ...s, [count]: distance(dots, w.centers) }));
    if (set.id === "random") finishChallenge("groups", "none");
    if (set.real > 0 && count > set.real) finishChallenge("groups", "many");
    if (set.id === "songs" && count === set.real) finishChallenge("groups", "fit");
  }

  function find() {
    let centers = goodStart();
    let round = 0;
    let goal = centers;
    setBusy(true);
    const ROUND = 620;
    play((ms) => {
      // Each round: the dots pick their nearest center, then the centers slide to the middle.
      while (ms >= (round + 1) * ROUND) {
        round++;
        const next = moveCenters(dots, joinNearest(dots, goal), goal);
        if (settled(next, goal)) {
          const w = { centers: goal, joined: joinNearest(dots, goal), rounds: round, done: true };
          setWork(w);
          setBusy(false);
          finished(w);
          return true;
        }
        centers = goal;
        goal = next;
      }
      const t = Math.min(1, Math.max(0, ((ms % ROUND) - 180) / 380));
      const ease = 1 - (1 - t) ** 3;
      const between = goal.map((g, i) => ({ x: centers[i].x + (g.x - centers[i].x) * ease, y: centers[i].y + (g.y - centers[i].y) * ease }));
      setWork({ centers: between, joined: joinNearest(dots, centers), rounds: round, done: false });
      return false;
    });
  }

  function step() {
    if (work.joined === null) {
      const centers = startCenters(dots, count, Math.random);
      setWork({ centers, joined: joinNearest(dots, centers), rounds: 0, done: false });
      return;
    }
    const centers = moveCenters(dots, work.joined, work.centers);
    const done = settled(centers, work.centers);
    const w = { centers, joined: joinNearest(dots, centers), rounds: work.rounds + (done ? 0 : 1), done };
    setWork(w);
    if (done) finished(w);
  }

  const note = work.done
    ? set.id === "random"
      ? `It found ${count} groups in random dots. There was nothing to find, and it couldn't tell you that.`
      : set.real > 0 && count > set.real
        ? `${count} groups, just like you asked. To get there it had to cut a real group in pieces.`
        : set.real > 0 && count < set.real
          ? `${count} groups, just like you asked. Two different kinds of ${set.name.toLowerCase()} had to share one.`
          : set.real > 0
            ? `These groups fit. Look at where each one sits. What would you call them?`
            : `Done. Are those groups real, or did it just cut the dots up?`
    : work.joined
      ? "Every dot joins its nearest center. Then each center moves to the middle of its dots."
      : dots.length < 2
        ? "Click the empty box to add some dots."
        : "No labels, no answers. Just dots. Click the box if you want to add your own.";

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
      <div className="unit-panel flex flex-col gap-4 rounded-3xl p-4 sm:p-5">
        <div className="cursor-crosshair" onClick={addDot}>
          <DotPlot dots={dots} centers={work.centers} joined={work.joined} across={set.across} up={set.up} />
        </div>
        <div className="flex min-h-12 items-start justify-between gap-4">
          <p role="status" className="leading-snug">
            {note}
          </p>
          {set.id === "own" && (
            <button type="button" onClick={dropTen} disabled={dots.length >= MOST_DOTS} className="btn-secondary shrink-0 px-4 py-2 text-sm disabled:opacity-50">
              Drop 10 for me
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Choices label="Which dots" options={SETS.map((s) => ({ value: s.id, label: s.name.replace(" dots", "") }))} value={set.id} onChange={pickSet} />
        <Card>
          <p className="mb-2 font-semibold">How many groups should it find?</p>
          <Choices
            label="Number of groups"
            options={COUNTS.map((n) => ({ value: n, label: String(n) }))}
            value={count}
            onChange={(n) => {
              clear();
              setCount(n);
            }}
          />
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <button type="button" onClick={find} disabled={busy || dots.length < count} className="btn-primary col-span-2 px-6 py-3 text-lg">
              Find the groups
            </button>
            <button type="button" onClick={step} disabled={busy || work.done || dots.length < count} className="btn-secondary px-3 py-2.5 disabled:opacity-50">
              One step
            </button>
            <button type="button" onClick={() => (set.id === "own" ? pickSet("own") : clear())} disabled={!work.joined && set.id !== "own"} className="btn-secondary px-3 py-2.5 disabled:opacity-50">
              Start over
            </button>
          </div>
        </Card>
        <Card title="How far dots are from their center" className="flex-1">
          <ul className="space-y-2">
            {COUNTS.map((n) => {
              const far = spread[n];
              const most = Math.max(...Object.values(spread), 0.001);
              return (
                <li key={n} className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-3">
                  <span className={`text-sm ${n === count && far !== undefined ? "font-semibold" : "text-muted"}`}>{n} groups</span>
                  <span className="h-4 rounded-full bg-fill">
                    {far !== undefined && <span className="block h-full origin-left rounded-full bg-[var(--unit)]" style={{ width: `${(far / most) * 100}%`, opacity: n === count ? 1 : 0.5 }} />}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm leading-snug text-muted">Try all four. A big drop means the extra group helped. When the bars barely shrink any more, you probably have enough groups.</p>
        </Card>
      </div>
    </div>
  );
}

function distance(dots: readonly Dot[], centers: readonly Dot[]): number {
  const joined = joinNearest(dots, centers);
  return dots.reduce((sum, d, i) => sum + Math.hypot(d.x - centers[joined[i]].x, d.y - centers[joined[i]].y), 0) / Math.max(1, dots.length);
}
