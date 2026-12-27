// A drawing with real text on top, so labels stay readable when the drawing shrinks on a phone.

import type { ReactNode } from "react";

export const small = "text-[0.8125rem] leading-snug";
export const round = { strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export interface TagSpec {
  /** In the drawing's own units. */
  x: number;
  y: number;
  text: ReactNode;
  side?: "left" | "center" | "right";
  look?: "plain" | "strong" | "chip";
}

export default function Stage({ w, h, about, tags = [], children, className = "" }: { w: number; h: number; about: string; tags?: TagSpec[]; children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`} role="img" aria-label={about}>
      <svg viewBox={`0 0 ${w} ${h}`} className="module-art block w-full overflow-visible" aria-hidden>
        {children}
      </svg>
      {tags.map((t, i) => (
        <span
          key={i}
          className={`absolute whitespace-nowrap ${small} ${t.look === "chip" ? "rounded-lg bg-surface px-2 py-1 font-semibold shadow-elev" : t.look === "strong" ? "font-semibold" : "text-muted"}`}
          style={{ left: `${(t.x / w) * 100}%`, top: `${(t.y / h) * 100}%`, transform: `translate(${t.side === "left" ? "0" : t.side === "right" ? "-100%" : "-50%"}, -50%)` }}
        >
          {t.text}
        </span>
      ))}
    </div>
  );
}
