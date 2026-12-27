"use client";

// Everything about showing drawings: the pad you draw on, the small copies in a pile, and the
// 16 by 16 squares the AI sees.

import { useEffect, useRef, type PointerEvent } from "react";
import { GRID, tidy, type Doodle, type Point, type Stroke } from "@/core/lab/doodle";

/** A smooth line through the points, in a 100 by 100 box. */
function linePath(stroke: Stroke): string {
  const p = stroke.map(({ x, y }) => [x * 100, y * 100]);
  const at = (q: number[]) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
  if (p.length === 1) return `M${at(p[0])}h0.01`;
  const curves = p.slice(1, -1).map((q, i) => `Q${at(q)} ${at([(q[0] + p[i + 2][0]) / 2, (q[1] + p[i + 2][1]) / 2])}`);
  return `M${at(p[0])}${curves.join("")}L${at(p[p.length - 1])}`;
}

export function DoodleLines({ doodle, width = 3 }: { doodle: Doodle; width?: number }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
      {doodle.map((s, i) => (s.length ? <path key={i} d={linePath(s)} /> : null))}
    </g>
  );
}

export function MiniDoodle({ doodle, className = "" }: { doodle: Doodle; className?: string }) {
  return (
    <svg viewBox="-3 -3 106 106" className={className} aria-hidden>
      <DoodleLines doodle={doodle} width={5} />
    </svg>
  );
}

/** Press and drag to draw, with a mouse, a finger or a pen. */
export function DrawPad({ doodle, onChange, label, hint }: { doodle: Doodle; onChange: (d: Doodle) => void; label: string; hint: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const live = useRef<{ pointer: number; doodle: Doodle } | null>(null);

  function pointOf(e: { clientX: number; clientY: number }): Point {
    const box = svg.current!.getBoundingClientRect();
    const keep = (v: number) => Math.min(1, Math.max(0, v));
    return { x: keep((e.clientX - box.left) / box.width), y: keep((e.clientY - box.top) / box.height) };
  }
  function down(e: PointerEvent<SVGSVGElement>) {
    if (live.current || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    live.current = { pointer: e.pointerId, doodle: [...doodle, [pointOf(e)]] };
    onChange(live.current.doodle);
  }
  function move(e: PointerEvent<SVGSVGElement>) {
    if (live.current?.pointer !== e.pointerId) return;
    // The browser may bundle several small moves into one event. Using all of them keeps curves smooth.
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [];
    const points = (events.length ? events : [e.nativeEvent]).map(pointOf);
    const lines = live.current.doodle;
    live.current.doodle = [...lines.slice(0, -1), tidy([...lines[lines.length - 1], ...points])];
    onChange(live.current.doodle);
  }
  function up(e: PointerEvent<SVGSVGElement>) {
    if (live.current?.pointer === e.pointerId) live.current = null;
  }

  return (
    <div className="relative">
      <svg
        ref={svg}
        viewBox="0 0 100 100"
        role="img"
        aria-label={label}
        className="block aspect-square w-full cursor-crosshair touch-none rounded-3xl bg-surface select-none"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <DoodleLines doodle={doodle} width={2.6} />
      </svg>
      {doodle.length === 0 && (
        <p className="pointer-events-none absolute inset-0 grid place-items-center px-8 text-center text-lg text-muted">{hint}</p>
      )}
    </div>
  );
}

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.trim().slice(i, i + 2), 16));

/**
 * A 16 by 16 picture of numbers. Bigger numbers are darker. Numbers below zero use the second
 * color. `stamp` changes when the numbers were changed in place, so it knows to redraw.
 */
export function NumberGrid({ values, from = 0, positive, negative = positive, stamp, className = "" }: {
  values: Float32Array;
  from?: number;
  positive: `--${string}`;
  negative?: `--${string}`;
  stamp?: number;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const c = el?.getContext("2d");
    if (!el || !c) return;
    const css = getComputedStyle(el);
    const [plus, minus] = [positive, negative].map((name) => channels(css.getPropertyValue(name)));
    const picture = c.createImageData(GRID, GRID);
    let top = 0.1;
    for (let i = 0; i < GRID * GRID; i++) top = Math.max(top, Math.abs(values[from + i]));
    for (let i = 0; i < GRID * GRID; i++) {
      const v = values[from + i] / top;
      picture.data.set([...(v < 0 ? minus : plus), 255 * Math.abs(v) ** 1.35], i * 4);
    }
    c.putImageData(picture, 0, 0);
  }, [values, from, positive, negative, stamp]);
  return <canvas ref={canvas} width={GRID} height={GRID} className={`block aspect-square bg-surface [image-rendering:pixelated] ${className}`} aria-hidden />;
}
