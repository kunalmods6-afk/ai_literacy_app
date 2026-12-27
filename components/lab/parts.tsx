"use client";

// Pieces all four labs share: the frame around a lab (title, things to try, what's really going
// on), a row of choices, and a slider with a name at each end.

import Link from "next/link";
import type { ReactNode } from "react";
import ModuleArt from "@/components/art/ModuleArt";
import type { Lab } from "@/core/lab/labs";
import { useLabProgress } from "@/services/progress/localLabStore";

export function LabFrame({ lab, lesson, next, children }: {
  lab: Lab;
  lesson: { href: string; label: string };
  next: { href: string; label: string };
  children: ReactNode;
}) {
  const done = useLabProgress()[lab.id] ?? [];
  return (
    <div data-unit={lab.unit} className="lab-frame flex flex-col gap-5">
      <header className="flex items-center gap-4">
        <span className="unit-panel grid h-14 w-14 shrink-0 place-items-center rounded-2xl">
          <ModuleArt name={lab.art} className="h-9 w-9" />
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl">{lab.title}</h1>
          <p className="mt-0.5 text-muted">
            <Link href="/lab" className="font-medium text-ink underline-offset-4 hover:underline">
              AI Lab
            </Link>
            <span aria-hidden> · </span>
            {lab.blurb}
          </p>
        </div>
      </header>

      {/* On a phone the machine comes first and the things to try come after it. */}
      <ul aria-label="Things to try" className="order-1 grid gap-2.5 md:order-none md:grid-cols-3">
        {lab.challenges.map((c) => {
          const ok = done.includes(c.id);
          return (
            <li key={c.id} className={`flex gap-3 rounded-2xl px-4 py-3 ring-1 ${ok ? "bg-success-soft ring-transparent" : "bg-surface ring-line"}`}>
              <span className={`mt-px grid h-6 w-6 shrink-0 place-items-center rounded-full ${ok ? "animate-pop bg-success text-canvas" : "ring-[1.5px] ring-line-strong ring-inset"}`} aria-hidden>
                {ok && (
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5 L10 17.5 L19 7" />
                  </svg>
                )}
              </span>
              <div>
                <p className="leading-snug font-semibold">
                  {c.title}
                  {ok && <span className="sr-only"> (done)</span>}
                </p>
                <p className="mt-0.5 text-sm leading-snug text-muted">{c.text}</p>
              </div>
            </li>
          );
        })}
      </ul>

      {children}

      <section aria-labelledby="explain" className="order-2 mt-6 rounded-3xl bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="explain" className="text-xl">
            What&apos;s really going on
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {[lesson, next].map((l) => (
              <Link key={l.href} href={l.href} className="btn-secondary px-5 py-2.5 text-sm">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <ol className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-3">
          {lab.explain.map((text) => (
            <li key={text} className="border-t border-line pt-4 leading-relaxed">
              {text}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

/** A row where one choice is picked. */
export function Choices<T extends string | number>({ label, options, value, onChange }: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex rounded-full bg-fill p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={`min-w-0 flex-1 rounded-full px-2.5 py-1.5 text-sm font-medium whitespace-nowrap ${
            o.value === value ? "bg-[var(--pill)] text-ink shadow-[0_1px_3px_rgb(20_22_30/0.18)]" : "text-muted hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function LabSlider({ label, reading, low, high, value, min, max, step, onChange }: {
  label: string;
  /** What the value means right now, in words ("20% of moves are random"). */
  reading: string;
  low: string;
  high: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex flex-wrap items-baseline justify-between gap-x-3">
        <span className="font-semibold">{label}</span>
        <span className="text-sm text-muted">{reading}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={reading}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-1.5 w-full"
      />
      <span className="flex justify-between text-[0.8125rem] text-muted" aria-hidden>
        <span>{low}</span>
        <span>{high}</span>
      </span>
    </label>
  );
}

export function Card({ title, aside, children, className = "" }: { title?: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl bg-surface p-5 ${className}`}>
      {title && (
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 className="text-base">{title}</h2>
          {aside && <p className="text-sm text-muted">{aside}</p>}
        </div>
      )}
      {children}
    </section>
  );
}
