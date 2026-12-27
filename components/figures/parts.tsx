// Little pieces the lesson pictures share: the icon tile, the check and cross marks, arrows, and
// highlighted words.

import type { CSSProperties, ReactNode } from "react";
import type { IconName, Mark, Tint } from "@/core/figures/types";
import Icon from "./icons";

/** Things appear one after another, in the order you should read them (`.fig-step` in globals.css). */
export const nth = (i: number) => ({ "--i": i }) as CSSProperties;

export function Tile({ icon, size = "h-16 w-16", art = "h-9 w-9", tint, quiet = false }: { icon: IconName; size?: string; art?: string; tint?: Tint; quiet?: boolean }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-2xl ${size} ${quiet ? "bg-fill" : "unit-panel"}`}>
      <Icon name={icon} className={art} tint={tint} />
    </span>
  );
}

export function MarkIcon({ mark, className = "h-5 w-5" }: { mark: Mark; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`shrink-0 ${className} ${mark === "good" ? "text-success" : "text-warn"}`} aria-hidden>
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path d={mark === "good" ? "M5.8 10.4 L8.8 13.3 L14.3 7.2" : "M6.7 6.7 L13.3 13.3 M13.3 6.7 L6.7 13.3"} fill="none" stroke="var(--surface)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A plain arrow that fills the space it's given. */
export function Arrow({ className = "", down = false }: { className?: string; down?: boolean }) {
  return (
    <span className={`fig-line block ${down ? "w-3" : "h-3"} ${className}`} aria-hidden>
      <span className="relative block h-full w-full">
        <span className={`absolute rounded-full bg-current ${down ? "inset-y-0 left-1/2 w-0.5 -translate-x-1/2" : "inset-x-0 top-1/2 h-0.5 -translate-y-1/2"}`} />
        <svg viewBox="0 0 12 12" className={`absolute h-3 w-3 ${down ? "-bottom-px left-0 rotate-90" : "top-0 -right-px"}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 1.5 L10.5 6 L6 10.5" />
        </svg>
      </span>
    </span>
  );
}

/** Turns **words** into highlighted words. */
export function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) => (i % 2 ? <mark key={i} className="fig-mark">{part}</mark> : part))}
    </>
  );
}

/** Label with an optional quieter line under it. */
export function Words({ label, detail, className = "" }: { label: ReactNode; detail?: string; className?: string }) {
  return (
    <span className={`block ${className}`}>
      <span className="block text-[0.9375rem] leading-snug font-semibold text-balance">{label}</span>
      {detail && <span className="mt-0.5 block text-[0.8125rem] leading-snug text-balance text-muted">{detail}</span>}
    </span>
  );
}
