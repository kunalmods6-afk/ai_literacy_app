// Small pieces shared by the simulator drawings (StepPicture.tsx and SliderPicture.tsx).

import type { CSSProperties, ReactNode } from "react";
import { small } from "@/components/figures/Stage";

/** Things appear one after another (`.fig-step` in globals.css). */
export const nth = (i: number) => ({ "--i": i }) as CSSProperties;
export const easeOut = (t: number) => 1 - (1 - t) ** 3;

/** What the two directions mean, written under the drawing. */
export const Axes = ({ up, across }: { up: string; across: string }) => (
  <p className={`mt-2 flex justify-between text-muted ${small}`} aria-hidden>
    <span>↑ {up}</span>
    <span>{across} →</span>
  </p>
);

/** Three numbers in little boxes under the drawing. */
export const Counters = ({ items, className = "" }: { items: [label: ReactNode, value: ReactNode][]; className?: string }) => (
  <dl className={`mt-4 grid grid-cols-3 gap-2 text-center ${className}`}>
    {items.map(([label, value], i) => (
      <div key={i} className="rounded-xl bg-surface px-1 py-2">
        <dt className={`text-muted ${small}`}>{label}</dt>
        <dd className="text-xl font-semibold tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);
