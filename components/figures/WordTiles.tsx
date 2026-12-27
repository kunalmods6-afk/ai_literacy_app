"use client";

// Sentences drawn as word tiles, with curved lines between the words that an AI links together.
// The lines need to know where each word landed, so this part measures itself in the browser.

import { useEffect, useRef, useState } from "react";
import type { Figure } from "@/core/figures/types";
import { nth } from "./parts";
import { Verdict } from "./screens";

type Rows = Extract<Figure, { kind: "words" }>["rows"];

export default function WordTiles({ rows }: { rows: Rows }) {
  return (
    <div className="space-y-6">
      {rows.map((r, i) => (
        <WordRow key={i} row={r} />
      ))}
    </div>
  );
}

function WordRow({ row }: { row: Rows[number] }) {
  const box = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<string[]>([]);
  const { arcs } = row;

  useEffect(() => {
    const el = box.current;
    if (!el || !arcs) return;
    const measure = new ResizeObserver(() => {
      const tiles = [...el.querySelectorAll<HTMLElement>("[data-tile]")];
      setLines(
        arcs.map(([a, b]) => {
          const [from, to] = [tiles[a], tiles[b]];
          const [x1, x2] = [from, to].map((t) => t.offsetLeft + t.offsetWidth / 2);
          if (Math.abs(from.offsetTop - to.offsetTop) < 4) {
            const y = from.offsetTop - 2;
            const lift = Math.min(30, 12 + Math.abs(x2 - x1) * 0.12);
            return `M${x1} ${y} C${x1} ${y - lift} ${x2} ${y - lift} ${x2} ${y}`;
          }
          // The sentence wrapped: join the bottom of the upper word to the top of the lower one.
          const [up, down, ux, dx] = from.offsetTop < to.offsetTop ? [from, to, x1, x2] : [to, from, x2, x1];
          const y1 = up.offsetTop + up.offsetHeight + 2;
          const y2 = down.offsetTop - 2;
          return `M${ux} ${y1} C${ux} ${(y1 + y2) / 2} ${dx} ${(y1 + y2) / 2} ${dx} ${y2}`;
        }),
      );
    });
    measure.observe(el);
    return () => measure.disconnect();
  }, [arcs]);

  return (
    <div>
      <div ref={box} className={`relative flex flex-wrap items-start gap-x-1.5 ${arcs ? "gap-y-7 pt-7" : "gap-y-2"}`}>
        {arcs && (
          <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none" stroke="var(--unit)" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
            {lines.map((d, i) => (
              <path key={i} d={d} pathLength={1} className="fig-draw" style={nth(i + 2)} />
            ))}
          </svg>
        )}
        {row.words.map((w, i) => {
          const linked = arcs?.some(([, to]) => to === i);
          return (
            <span key={i} data-tile className="fig-step flex flex-col items-center gap-1" style={nth(i / 2)}>
              <span className={`rounded-lg px-2.5 py-1.5 text-[0.9375rem] leading-tight font-medium ${row.focus?.includes(i) ? "unit-panel ring-2 ring-[var(--unit)]" : linked ? "unit-panel" : "bg-fill"}`}>{w}</span>
              {row.under && <span className="h-5 text-[0.8125rem] font-semibold tabular-nums">{row.under[i]}</span>}
            </span>
          );
        })}
      </div>
      {row.says && <Verdict mark={row.mark}>{row.says}</Verdict>}
    </div>
  );
}
