"use client";

// Simulators: things to play with before answering questions. Each one is a small, prepared
// model of an idea (a pixel grid, a slider, a step-by-step process, a next-word chain, a neuron,
// a tic-tac-toe opponent). Nothing here calls a real AI.

import { useState } from "react";
import type { ChainSim, NeuronSim, PixelSim, SliderSim, StepperSim } from "@/core/course/types";
import { neuronAgreement, neuronFires, neuronTotal, pixelNumbers } from "@/core/course/grading";
import { bestMove, emptyBoard, winner, winningLine, type Board } from "@/core/course/tictactoe";
import { Visual } from "@/components/lesson/LessonStepView";

const panel = "rounded-3xl bg-surface p-5 sm:p-8";

function Bars({ bars }: { bars: { label: string; percent: number }[] }) {
  return <Visual visual={{ kind: "guesses", caption: "", items: bars }} />;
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

export function SliderSimView({ sim }: { sim: SliderSim }) {
  const [i, setI] = useState(0);
  const st = sim.states[i];
  return (
    <div className={`${panel} grid items-center gap-6 lg:grid-cols-2 lg:gap-10`}>
      <label className="block">
        <span className="text-lg font-semibold">{sim.label}</span>
        <input
          type="range"
          min={0}
          max={sim.states.length - 1}
          step={1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          className="range mt-6 w-full"
          aria-valuetext={st.value}
        />
        <span className="mt-3 flex justify-between text-sm text-muted">
          <span>{sim.ends[0]}</span>
          <span>{sim.ends[1]}</span>
        </span>
      </label>
      <div key={i} className="unit-panel animate-pop min-h-60 rounded-2xl p-6">
        <p className="font-bold text-primary">{st.value}</p>
        <p className="mt-1 text-xl font-semibold">
          <span aria-hidden>{st.emoji} </span>
          {st.title}
        </p>
        <p className="mt-1">{st.text}</p>
        {st.bars && (
          <div className="mt-4">
            <Bars bars={st.bars} />
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Stepper ----------

export function StepperSimView({ sim }: { sim: StepperSim }) {
  const [i, setI] = useState(0);
  const f = sim.frames[i];
  return (
    <div className={`${panel} space-y-4`}>
      <div className="flex items-center gap-4">
        <div className="flex flex-1 gap-1.5" aria-hidden>
          {sim.frames.map((_, n) => (
            <span key={n} className={`h-2 flex-1 rounded-full ${n <= i ? "bg-primary" : "bg-fill-strong"}`} />
          ))}
        </div>
        <p className="text-sm font-medium text-muted tabular-nums">
          {i + 1} of {sim.frames.length}
        </p>
      </div>
      <div key={i} className="animate-pop grid min-h-72 items-center gap-6 pt-2 lg:grid-cols-2 lg:gap-10">
        <div>
          <h3 className="text-2xl font-semibold">{f.title}</h3>
          <p className="mt-2 text-lg">{f.text}</p>
        </div>
        {f.grid && (
          <div className="unit-panel w-fit justify-self-center rounded-3xl p-5 text-3xl leading-tight" aria-hidden>
            {f.grid.map((row, r) => (
              <div key={r} className="flex gap-1">
                {row.split(" ").map((cell, c) => (
                  <span key={c} className="grid h-11 w-11 place-items-center sm:h-12 sm:w-12">
                    {cell}
                  </span>
                ))}
              </div>
            ))}
          </div>
        )}
        {f.chips && <Visual visual={{ kind: "chips", items: f.chips }} />}
        {f.bars && <Bars bars={f.bars} />}
      </div>
      <div className="flex gap-3">
        <button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} className="btn-secondary rounded-2xl px-5 py-2.5 font-bold disabled:opacity-40">
          Back
        </button>
        <button
          onClick={() => setI(Math.min(sim.frames.length - 1, i + 1))}
          disabled={i === sim.frames.length - 1}
          className="btn-secondary flex-1 py-2.5"
        >
          {i === sim.frames.length - 1 ? "That's every step" : "Next step"}
        </button>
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
