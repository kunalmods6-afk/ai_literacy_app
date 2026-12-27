"use client";

// The home page's hands-on demo: drag a line to split cats from dogs, or press a button and watch
// the computer learn where to put it. The math is in core/playground/boundary.ts.

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ANIMALS, START_LINE, catRegion, clip, countRight, guess, learn, type Line, type Pt } from "@/core/playground/boundary";

const W = 520;
const H = 360;
const at = (p: Pt) => `${(p.x * W).toFixed(1)},${(p.y * H).toFixed(1)}`;
const clamp = (v: number) => Math.min(0.96, Math.max(0.04, v));

type End = "a" | "b";

export default function Playground() {
  const [line, setLine] = useState<Line>(START_LINE);
  const [mode, setMode] = useState<"idle" | "dragged" | "learning" | "learned">("idle");
  const svg = useRef<SVGSVGElement>(null);
  const dragging = useRef<End | null>(null);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const right = countRight(line);
  const total = ANIMALS.length;
  const full = clip(line, 0, 1);

  function move(end: End, p: Pt) {
    cancelAnimationFrame(frame.current);
    setMode("dragged");
    setLine((l) => {
      const other = l[end === "a" ? "b" : "a"];
      const next = { x: clamp(p.x), y: clamp(p.y) };
      // Two handles on the same spot don't make a line.
      return Math.hypot(next.x - other.x, next.y - other.y) < 0.12 ? l : { ...l, [end]: next };
    });
  }

  function onMove(e: PointerEvent) {
    if (!dragging.current || !svg.current) return;
    const box = svg.current.getBoundingClientRect();
    move(dragging.current, { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height });
  }

  function onKey(end: End, e: KeyboardEvent) {
    const step: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const d = step[e.key];
    if (!d) return;
    e.preventDefault();
    move(end, { x: line[end].x + d[0] * 0.03, y: line[end].y + d[1] * 0.03 });
  }

  function train() {
    cancelAnimationFrame(frame.current);
    const history = learn(line);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLine(history[history.length - 1]);
      setMode("learned");
      return;
    }
    setMode("learning");
    const started = performance.now();
    const tick = (now: number) => {
      const i = Math.min(history.length - 1, Math.floor((now - started) / 28));
      setLine(history[i]);
      if (i < history.length - 1) frame.current = requestAnimationFrame(tick);
      else setMode("learned");
    };
    frame.current = requestAnimationFrame(tick);
  }

  const note = {
    idle: "Drag the line so cats and dogs end up on different sides.",
    dragged: right === total - 1 ? "That's the best any straight line can do. One dog is small with pointy ears." : "Move either end. Hollow dots are on the wrong side.",
    learning: "It checks its mistakes, nudges the line, and tries again.",
    learned: "It learned that from examples. Nobody told it a rule.",
  }[mode];

  return (
    <section aria-label="Try it: split cats from dogs" className="playground w-full min-w-0 rounded-3xl bg-surface p-4 text-ink sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <p className="flex items-center gap-4 text-sm font-medium">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--cat)]" aria-hidden /> Cats
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--dog)]" aria-hidden /> Dogs
          </span>
        </p>
        <p className="text-sm text-muted">
          <span className="font-semibold text-ink tabular-nums">{right}</span> of {total} right
        </p>
      </div>

      <div className="relative mt-4">
      <svg
        ref={svg}
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full touch-none rounded-2xl select-none"
        onPointerMove={onMove}
        onPointerUp={() => (dragging.current = null)}
        onPointerCancel={() => (dragging.current = null)}
      >
        <rect width={W} height={H} fill="var(--dog-soft)" />
        <polygon points={catRegion(line).map(at).join(" ")} fill="var(--cat-soft)" />
        {ANIMALS.map((p) => {
          const ok = guess(line, p) === p.kind;
          const color = p.kind === "cat" ? "var(--cat)" : "var(--dog)";
          return <circle key={p.id} cx={p.x * W} cy={p.y * H} r={8} fill={ok ? color : "var(--surface)"} stroke={color} strokeWidth={3} />;
        })}
        <line x1={full.a.x * W} y1={full.a.y * H} x2={full.b.x * W} y2={full.b.y * H} stroke="var(--ink)" strokeWidth="2.5" />
        {(["a", "b"] as const).map((end) => (
          <g
            key={end}
            role="slider"
            tabIndex={0}
            aria-label={end === "a" ? "One end of the line. Use the arrow keys to move it." : "Other end of the line. Use the arrow keys to move it."}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={right}
            aria-valuetext={`${right} of ${total} right`}
            className="handle cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              dragging.current = end;
              svg.current?.setPointerCapture(e.pointerId);
            }}
            onKeyDown={(e) => onKey(end, e)}
          >
            <circle cx={line[end].x * W} cy={line[end].y * H} r={26} fill="transparent" />
            <circle cx={line[end].x * W} cy={line[end].y * H} r={11} fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.5" />
          </g>
        ))}
      </svg>
        <span className="pointer-events-none absolute top-2 right-3 text-[0.8125rem] text-muted" aria-hidden>Pointy ears</span>
        <span className="pointer-events-none absolute right-3 bottom-2 text-[0.8125rem] text-muted" aria-hidden>Floppy ears</span>
      </div>
      <p className="mt-2 flex justify-between text-[0.8125rem] text-muted" aria-hidden>
        <span>Smaller</span>
        <span>Bigger</span>
      </p>

      <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-4">
        <p className="min-h-10 max-w-[17rem] text-sm leading-snug text-muted" aria-live="polite">
          {note}
        </p>
        <button type="button" onClick={mode === "learned" ? () => (setLine(START_LINE), setMode("idle")) : train} disabled={mode === "learning"} className="btn-secondary shrink-0 px-5 py-2.5 text-sm">
          {mode === "learned" ? "Start over" : mode === "learning" ? "Learning…" : "Let AI learn it"}
        </button>
      </div>
    </section>
  );
}
