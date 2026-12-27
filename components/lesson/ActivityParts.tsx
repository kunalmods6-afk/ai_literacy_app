"use client";

// The building blocks every lesson screen shares, so they all look and behave the same:
// ActivityHeader (title and instructions), RoundHeader (which question you're on), Split (read on
// the left, answer on the right), Stage (the panel in the unit's color), ActionBar (feedback and
// the Continue button, always in view) and DoneScreen (score, what's next, what you learned).

import type { ReactNode } from "react";
import type { LessonStep } from "@/core/lesson/types";
import LessonReview from "./LessonReview";
import ScoreRing from "./ScoreRing";

export function ActivityHeader({ title, prompt, review }: { title: string; prompt?: string; review?: readonly LessonStep[] }) {
  return (
    <div className="flex items-start justify-between gap-4 sm:gap-8">
      <div className="min-w-0">
        <h1 className="text-3xl">{title}</h1>
        {prompt && <p className="mt-2 max-w-2xl text-muted">{prompt}</p>}
      </div>
      {review && <LessonReview steps={review} />}
    </div>
  );
}

/** One segment per round: green = right, orange = missed, blue = you are here. */
export function RoundHeader({ index, results }: { index: number; results: (boolean | undefined)[] }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex flex-1 gap-1.5" aria-hidden>
        {results.map((r, i) => (
          <span
            key={i}
            className={`h-2 flex-1 rounded-full ${r === undefined ? (i === index ? "bg-primary" : "bg-fill-strong") : r ? "bg-success" : "bg-warn"}`}
          />
        ))}
      </div>
      <p className="text-sm font-medium text-muted tabular-nums">
        {index + 1} of {results.length}
      </p>
    </div>
  );
}

/** Two columns on a laptop, stacked on a phone. Also tells LessonFrame to use the wider layout. */
export function Split({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`lesson-wide grid gap-6 lg:grid-cols-2 lg:gap-8 ${className}`}>{children}</div>;
}

/** The panel in the unit's color that holds the thing you're looking at or working on. */
export function Stage({ emoji, children, className = "" }: { emoji?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`unit-panel flex flex-col items-center justify-center gap-5 rounded-3xl px-6 py-8 text-center sm:px-8 lg:min-h-[min(27rem,48svh)] ${className}`}>
      {emoji && (
        <span className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-surface text-[2.5rem] leading-none sm:h-32 sm:w-32 sm:text-7xl" aria-hidden>
          {emoji}
        </span>
      )}
      {children}
    </div>
  );
}

/** Slides up after an answer: right or not, why, and the button to go on. Stays in view while you scroll. */
export function ActionBar({
  right,
  headline,
  children,
  button,
  onNext,
}: {
  right: boolean;
  headline?: string;
  children?: ReactNode;
  button: string;
  onNext: () => void;
}) {
  return (
    <div className={`action-bar animate-pop ${right ? "action-bar--right" : "action-bar--wrong"}`}>
      <span className={`hidden h-10 w-10 shrink-0 place-items-center rounded-full text-canvas sm:grid ${right ? "bg-success" : "bg-warn"}`} aria-hidden>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d={right ? "M5 12.5 L10 17.5 L19 7" : "M7 7 L17 17 M17 7 L7 17"} />
        </svg>
      </span>
      <div role="status" className="min-w-0 flex-1">
        <p className={`text-lg font-semibold ${right ? "text-success" : "text-warn"}`}>{headline ?? (right ? "That's right!" : "Not quite.")}</p>
        <div className="mt-0.5 leading-snug">{children}</div>
      </div>
      {/* autoFocus: answering disables the choices, so move keyboard focus here instead of losing it. */}
      <button autoFocus onClick={onNext} className="btn-primary w-full shrink-0 px-7 py-3 text-lg sm:w-auto">
        {button}
      </button>
    </div>
  );
}

/** End of a lesson: the score and where to go next on the left, what to remember on the right. */
export function DoneScreen({
  correct,
  total,
  title,
  subtitle,
  actions,
  children,
}: {
  correct: number;
  total: number;
  title: string;
  subtitle: ReactNode;
  actions: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Split className="items-start">
      <Stage className="animate-pop lg:sticky lg:top-24 lg:py-10">
        <ScoreRing correct={correct} total={total} />
        <div>
          <h1 className="text-3xl">{title}</h1>
          <p className="mx-auto mt-2 max-w-sm text-muted">{subtitle}</p>
        </div>
        <div className="flex w-full max-w-xs flex-col gap-2.5 text-center">{actions}</div>
      </Stage>
      <div className="space-y-4">{children}</div>
    </Split>
  );
}

export function DoneCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl bg-surface p-6 sm:p-7">
      <h2 className="text-lg">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function Takeaways({ items }: { items: readonly string[] }) {
  return (
    <DoneCard title="What you learned">
      <ul className="space-y-3">
        {items.map((t) => (
          <li key={t} className="flex gap-3">
            <span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success-soft text-success">
              <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5 L10 17.5 L19 7" />
              </svg>
            </span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </DoneCard>
  );
}
