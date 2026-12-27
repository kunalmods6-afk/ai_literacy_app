"use client";

// Simulators: things to play with before answering questions. Each one is a small, prepared
// model of an idea (a pixel grid, a slider, a step-by-step process, worlds grown from seeds, a
// next-word chain, a neuron, a tic-tac-toe opponent). Nothing here calls a real AI.

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import WorldMap from "@/components/figures/WorldMap";
import Listen from "@/components/lesson/Listen";
import type { ChainSim, NeuronSim, PixelSim, SliderSim, StepperSim, WorldSim } from "@/core/course/types";
import { neuronAgreement, neuronFires, neuronTotal, pixelNumbers } from "@/core/course/grading";
import { bestMove, emptyBoard, winner, winningLine, type Board } from "@/core/course/tictactoe";

const panel = "rounded-3xl bg-surface p-5 sm:p-8";

/** How likely each guess is. The top one is darkest. */
function Bars({ bars }: { bars: { label: string; percent: number }[] }) {
  return (
    <ul className="space-y-3 rounded-3xl bg-surface p-5 sm:p-6">
      {bars.map((b, i) => (
        <li key={b.label} className="grid grid-cols-[6.5rem_1fr_2.75rem] items-center gap-3">
          <span className="text-[0.9375rem] leading-tight font-medium">{b.label}</span>
          <span className="h-4 overflow-hidden rounded-full bg-fill" aria-hidden>
            <span className={`block h-full rounded-full transition-[width] duration-500 ${i === 0 ? "bg-[var(--unit)]" : "bg-[color-mix(in_srgb,var(--unit)_45%,var(--surface))]"}`} style={{ width: `${b.percent}%` }} />
          </span>
          <span className="text-right font-semibold tabular-nums">{b.percent}%</span>
        </li>
      ))}
    </ul>
  );
}

function Chips({ chips }: { chips: { emoji: string; label: string; detail?: string }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {chips.map((c) => (
        <li key={c.label} className="flex items-center gap-3 rounded-2xl bg-surface px-4 py-3">
          <span className="text-2xl" aria-hidden>
            {c.emoji}
          </span>
          <span>
            <span className="block font-semibold">{c.label}</span>
            {c.detail && <span className="block text-sm text-muted">{c.detail}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ---------- Pixel grid ----------

export function PixelSimView({ sim }: { sim: PixelSim }) {
  const blank = Array.from({ length: sim.size }, () => "0".repeat(sim.size));
  const [rows, setRows] = useState<string[]>(sim.presets[0]?.rows ?? blank);
  const numbers = pixelNumbers(rows);

  function toggle(r: number, c: number) {
    setRows(rows.map((row, i) => (i !== r ? row : row.slice(0, c) + (row[c] === "1" ? "0" : "1") + row.slice(c + 1))));
  }

  return (
    <div className={`${panel} space-y-4`}>
      <div className="flex flex-wrap justify-center gap-2">
        {sim.presets.map((p) => (
          <button key={p.name} onClick={() => setRows(p.rows)} className="btn-secondary rounded-xl px-3 py-1.5 text-sm font-bold">
            {p.name}
          </button>
        ))}
        <button onClick={() => setRows(blank)} className="btn-secondary rounded-xl px-3 py-1.5 text-sm font-bold">
          Clear
        </button>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-center text-sm font-medium text-muted">What you see (tap to draw)</p>
          <div className="grid aspect-square mx-auto w-full max-w-[21rem] gap-1 rounded-2xl bg-fill p-2" style={{ gridTemplateColumns: `repeat(${sim.size}, 1fr)` }}>
            {rows.map((row, r) =>
              [...row].map((cell, c) => (
                <button
                  key={`${r}-${c}`}
                  onClick={() => toggle(r, c)}
                  aria-label={`Row ${r + 1}, column ${c + 1}: ${cell === "1" ? "colored" : "empty"}`}
                  className={`rounded-md ${cell === "1" ? "bg-[var(--unit)]" : "bg-surface hover:bg-primary-soft"}`}
                />
              )),
            )}
          </div>
        </div>
        <div>
          <p className="mb-2 text-center text-sm font-medium text-muted">What the computer stores</p>
          <div className="mx-auto grid aspect-square w-full max-w-[21rem] content-around rounded-2xl bg-fill p-4 font-mono text-base tabular-nums sm:text-lg" role="img" aria-label="The grid as numbers">
            {numbers.map((row, r) => (
              <div key={r} className="flex justify-around">
                {row.map((n, c) => (
                  <span key={c} className={n ? "font-semibold text-[var(--unit)]" : "text-muted opacity-60"}>
                    {n}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Slider ----------

const SliderPicture = dynamic(() => import("./SliderPicture"), { loading: () => <div className="h-72" /> });

export function SliderSimView({ sim }: { sim: SliderSim }) {
  const [i, setI] = useState(0);
  return (
    <div className={`${panel} grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-10`} data-read-area>
      {/* Phones: picture, slider, caption, so all three stay in view. Laptops: the picture is on the right. */}
      <div className="contents lg:block">
        {/* Every caption takes up its space all the time, so the slider never moves. */}
        <div className="order-3 grid" aria-live="polite">
          {sim.states.map((st, n) => (
            <div key={n} className={`[grid-area:1/1] lg:self-end ${n === i ? "animate-pop" : "invisible"}`} aria-hidden={n !== i}>
              <div className="flex items-center justify-between gap-4">
                <p className="font-semibold text-primary">{st.value}</p>
                {n === i && <Listen to="result" />}
              </div>
              <h3 data-read={n === i || undefined} className="mt-1 text-2xl font-semibold">
                {st.title}
              </h3>
              <p data-read={n === i || undefined} className="mt-2 text-lg">
                {st.text}
              </p>
            </div>
          ))}
        </div>
        <label className="order-2 block lg:mt-8">
          <span className="font-semibold">{sim.label}</span>
          <input
            type="range"
            min={0}
            max={sim.states.length - 1}
            step={1}
            value={i}
            onChange={(e) => setI(Number(e.target.value))}
            className="range mt-2 w-full"
            aria-valuetext={sim.states[i].value}
          />
          {/* One mark for each place the slider stops. */}
          <span className="flex justify-between px-2.5" aria-hidden>
            {sim.states.map((_, n) => (
              <span key={n} className={`h-1 w-1 rounded-full ${n === i ? "bg-primary" : "bg-line-strong"}`} />
            ))}
          </span>
          <span className="mt-2 flex justify-between text-sm text-muted">
            <span>{sim.ends[0]}</span>
            <span>{sim.ends[1]}</span>
          </span>
        </label>
      </div>
      <div className="unit-panel order-1 min-w-0 rounded-3xl p-4 sm:p-5">
        <div className="mx-auto max-w-md">
          <SliderPicture name={sim.picture} step={i} />
        </div>
      </div>
    </div>
  );
}

// ---------- Stepper ----------

const loadPicture = () => import("./StepPicture");
const StepPicture = dynamic(loadPicture, { loading: () => <div className="h-72" /> });

/** Its "Next step" button turns into the way on to the questions, so there's always one thing to press. */
export function StepperSimView({ sim, onDone, doneLabel }: { sim: StepperSim; onDone: () => void; doneLabel: string }) {
  const [i, setI] = useState(0);
  const changed = useRef(0);
  const last = sim.frames.length - 1;
  const f = sim.frames[i];
  function go(to: number) {
    // Someone clicking fast shouldn't skip the last step.
    if (to > last && performance.now() - changed.current < 600) return;
    changed.current = performance.now();
    if (to > last) onDone();
    else setI(to);
  }
  return (
    <div className={`${panel} space-y-5`} data-read-area>
      <div className="flex items-center gap-4">
        <div className="flex flex-1 gap-1.5" aria-hidden>
          {sim.frames.map((_, n) => (
            <span key={n} className={`h-2 flex-1 rounded-full ${n <= i ? "bg-primary" : "bg-fill-strong"}`} />
          ))}
        </div>
        <p className="text-sm font-medium text-muted tabular-nums">
          {i + 1} of {sim.frames.length}
        </p>
        <Listen key={i} to="step" />
      </div>
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-10">
        {/* Phones: caption, picture, buttons. Laptops: the picture moves to the right of the other two. */}
        <div className="contents lg:block">
          {/* Every caption takes up its space all the time, so nothing below it moves. */}
          <div className="order-1 grid" aria-live="polite">
            {sim.frames.map((frame, n) => (
              <div key={n} className={`[grid-area:1/1] lg:self-end ${n === i ? "animate-pop" : "invisible"}`} aria-hidden={n !== i}>
                <h3 data-read={n === i || undefined} className="text-2xl font-semibold">
                  {frame.title}
                </h3>
                <p data-read={n === i || undefined} className="mt-2 text-lg">
                  {frame.text}
                </p>
              </div>
            ))}
          </div>
          <div className="order-3 lg:mt-8">
            <div className="flex gap-3">
              <button onClick={() => go(i - 1)} disabled={i === 0} className="btn-secondary px-6 py-3 disabled:opacity-40">
                Back
              </button>
              <button onClick={() => go(i + 1)} className="btn-primary flex-1 py-3">
                {i === last ? doneLabel : "Next step"}
              </button>
            </div>
            <button onClick={onDone} className={`mt-3 w-full py-1.5 text-sm font-medium text-muted hover:text-ink hover:underline ${i === last ? "invisible" : ""}`}>
              Skip to the questions
            </button>
          </div>
        </div>
        <div className="order-2 min-w-0">
          {sim.picture && (
            <div className="unit-panel rounded-3xl p-4 sm:p-5">
              <div className="mx-auto max-w-md">
                <StepPicture name={sim.picture} step={i} />
              </div>
            </div>
          )}
          {f.chips && <Chips chips={f.chips} />}
          {f.bars && <Bars bars={f.bars} />}
        </div>
      </div>
    </div>
  );
}

// ---------- Worlds from seeds ----------

const MAP = { width: 36, height: 24, island: true };

export function WorldSimView({ sim }: { sim: WorldSim }) {
  const [seeds, setSeeds] = useState(sim.seeds);
  const [seed, setSeed] = useState(sim.seeds[0]);
  const [seen, setSeen] = useState([sim.seeds[0]]);
  const [again, setAgain] = useState(false);

  function grow(next: number) {
    setSeed(next);
    setAgain(seen.includes(next));
    if (!seen.includes(next)) setSeen([...seen, next]);
    // The lesson's own seeds stay. Of the surprises, only the last two do.
    if (!seeds.includes(next)) setSeeds([...sim.seeds, ...[...seeds.slice(sim.seeds.length), next].slice(-2)]);
  }
  return (
    <div className={`${panel} grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-10`}>
      <WorldMap key={seed} seed={seed} {...MAP} className="animate-pop rounded-2xl" />
      <div>
        <p className="text-2xl font-semibold tabular-nums">Seed {seed}</p>
        <p className="mt-2 min-h-[4.5rem] text-lg" role="status">
          {again ? `You've been here before. Seed ${seed} grows exactly this world, every single time.` : "The rules built this world. The seed decided all the details."}
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {seeds.map((s) => (
            <button key={s} onClick={() => grow(s)} aria-pressed={s === seed} className={`option p-1.5 text-center text-sm font-semibold tabular-nums ${s === seed ? "option--on" : ""}`}>
              <WorldMap seed={s} {...MAP} className="rounded-lg" />
              <span className="mt-1 block">{s}</span>
            </button>
          ))}
          <button onClick={() => grow(1 + Math.floor(Math.random() * 9999))} className="option p-1.5 text-center text-sm font-semibold">
            <span className="grid aspect-[3/2] place-items-center rounded-lg bg-fill" aria-hidden>
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                <rect x="4" y="4" width="16" height="16" rx="4" />
                {[[8.5, 8.5], [15.5, 8.5], [12, 12], [8.5, 15.5], [15.5, 15.5]].map(([x, y]) => (
                  <circle key={`${x}${y}`} cx={x} cy={y} r="1.3" fill="currentColor" stroke="none" />
                ))}
              </svg>
            </span>
            <span className="mt-1 block">Surprise</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- Next-word chain ----------

export function ChainSimView({ sim }: { sim: ChainSim }) {
  const [path, setPath] = useState<{ text: string; percent: number; note?: string }[]>([]);
  const [node, setNode] = useState<string | null>(sim.first);
  const choices = node ? sim.nodes[node] : [];
  const lastNote = path[path.length - 1]?.note;

  return (
    <div className={`${panel} space-y-4`}>
      <p className="unit-panel rounded-2xl px-5 py-6 text-2xl leading-relaxed font-semibold sm:px-7 sm:text-3xl">
        {sim.start}{" "}
        {path.map((p, i) => (
          <span key={i} className={p.percent < 10 ? "text-warn" : "text-primary"}>
            {p.text}{" "}
          </span>
        ))}
        {node && <span className="caret text-muted">▍</span>}
      </p>
      {lastNote && <p className="animate-pop rounded-2xl bg-fill px-4 py-3 font-semibold">{lastNote}</p>}
      {node ? (
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted">Pick the next word. The bar shows how likely the model thinks each one is.</p>
          {choices.map((c) => (
            <button
              key={c.text}
              onClick={() => {
                setPath([...path, c]);
                setNode(c.next ?? null);
              }}
              className="option grid w-full grid-cols-[7rem_1fr_3rem] items-center gap-3 px-4 py-3 text-left font-medium"
            >
              <span>{c.text}</span>
              <span className="h-2.5 rounded-full bg-fill-strong">
                <span className="block h-2.5 rounded-full bg-[var(--unit)]" style={{ width: `${c.percent}%` }} />
              </span>
              <span className="text-right tabular-nums">{c.percent}%</span>
            </button>
          ))}
        </div>
      ) : (
        <p className="font-bold text-success">Sentence finished!</p>
      )}
      <button
        onClick={() => {
          setPath([]);
          setNode(sim.first);
        }}
        className="btn-secondary rounded-xl px-4 py-2 text-sm font-bold"
      >
        Start over
      </button>
    </div>
  );
}

// ---------- Neuron ----------

export function NeuronSimView({ sim, onSolved }: { sim: NeuronSim; onSolved?: (solved: boolean) => void }) {
  const [weights, setWeights] = useState<Record<string, number>>(sim.weights);
  const agree = neuronAgreement(sim, weights);

  function setWeight(id: string, value: number) {
    const w = { ...weights, [id]: value };
    setWeights(w);
    const s = neuronAgreement(sim, w);
    onSolved?.(s.correct === s.total);
  }

  return (
    <div className={`${panel} grid items-start gap-6 lg:grid-cols-2 lg:gap-10`}>
      <div className="min-w-0 space-y-4">
      <p className="text-xl font-semibold">{sim.question}</p>
      <div className="space-y-3">
        {sim.inputs.map((inp) => (
          <label key={inp.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-fill px-4 py-3">
            <span className="font-bold">
              <span aria-hidden>{inp.emoji} </span>
              {inp.label}
            </span>
            <span className="flex items-center gap-2">
              <input
                type="range"
                min={-2}
                max={2}
                step={1}
                value={weights[inp.id] ?? 0}
                onChange={(e) => setWeight(inp.id, Number(e.target.value))}
                className="range w-24 sm:w-36"
                aria-label={`Weight for ${inp.label}`}
              />
              <span className="w-8 text-right font-semibold tabular-nums">{(weights[inp.id] ?? 0) > 0 ? `+${weights[inp.id]}` : weights[inp.id] ?? 0}</span>
            </span>
          </label>
        ))}
      </div>
      <p className="text-sm text-muted">
        The neuron adds up the weights of the things that are true. If the total is {sim.threshold} or more, it says yes.
      </p>
      <p className={`text-lg font-semibold ${agree.correct === agree.total ? "text-success" : "text-primary"}`} role="status">
        {agree.correct === agree.total ? "Your neuron agrees with every example!" : `Agrees with ${agree.correct} of ${agree.total} examples. Keep adjusting.`}
      </p>
      </div>
      <ul className="grid gap-2.5">
        {sim.examples.map((e) => {
          const says = neuronFires(weights, sim.threshold, e.on);
          const ok = says === e.want;
          return (
            <li key={e.id} className={`rounded-2xl px-4 py-3 ${ok ? "bg-success-soft" : "bg-warn-soft"}`}>
              <span className="font-bold">{e.label}</span>
              <span className="block text-sm">
                Total {neuronTotal(weights, e.on)} → neuron says <strong>{says ? "yes" : "no"}</strong>, we want <strong>{e.want ? "yes" : "no"}</strong>{" "}
                {ok ? "✓" : "✕"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ---------- Tic-tac-toe ----------

export function TicTacToeView() {
  const [board, setBoard] = useState<Board>(emptyBoard());
  const [checked, setChecked] = useState<number | null>(null);
  const [record, setRecord] = useState({ you: 0, ai: 0, draw: 0 });
  const result = winner(board);
  const line = winningLine(board) ?? [];

  function play(i: number) {
    if (board[i] || result) return;
    const b = [...board];
    b[i] = "X";
    let w = winner(b);
    if (!w) {
      const choice = bestMove(b, "O");
      b[choice.move] = "O";
      setChecked(choice.boardsChecked);
      w = winner(b);
    }
    setBoard(b);
    if (w) setRecord((r) => ({ you: r.you + (w === "X" ? 1 : 0), ai: r.ai + (w === "O" ? 1 : 0), draw: r.draw + (w === "draw" ? 1 : 0) }));
  }

  return (
    <div className={`${panel} space-y-4`}>
      <p className="font-semibold">You are X and go first. The computer is O. Can you beat it?</p>
      <div className="mx-auto grid w-72 grid-cols-3 gap-2">
        {board.map((c, i) => (
          <button
            key={i}
            onClick={() => play(i)}
            aria-label={`Square ${i + 1}: ${c === "X" ? "yours" : c === "O" ? "computer's" : "empty"}`}
            className={`grid aspect-square place-items-center rounded-2xl border-2 text-4xl ${line.includes(i) ? "border-primary bg-primary-soft" : "border-transparent bg-fill hover:bg-fill-strong"}`}
          >
            {c && (
              <svg viewBox="0 0 24 24" className={`h-12 w-12 ${c === "X" ? "text-[var(--unit)]" : "text-ink"}`} aria-hidden>
                <path d={c === "X" ? "M4 4 L20 20 M20 4 L4 20" : "M12 4 A8 8 0 1 1 11.9 4 Z"} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
        ))}
      </div>
      <p className="text-center font-bold" role="status">
        {result === "X" ? "You won! That should be impossible. Wow." : result === "O" ? "The computer won." : result === "draw" ? "It's a draw." : "Your turn."}
      </p>
      {checked !== null && (
        <p className="text-center text-sm text-muted">
          Before its last move, the computer looked ahead at <strong className="text-ink">{checked.toLocaleString()}</strong> possible future boards.
        </p>
      )}
      <p className="text-center text-sm font-semibold">
        You {record.you} · Computer {record.ai} · Draws {record.draw}
      </p>
      {result && (
        <button
          onClick={() => {
            setBoard(emptyBoard());
            setChecked(null);
          }}
          className="btn-secondary mx-auto block rounded-xl px-5 py-2 font-bold"
        >
          Play again
        </button>
      )}
    </div>
  );
}
