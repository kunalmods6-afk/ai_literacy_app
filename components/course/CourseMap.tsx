"use client";

// The /modules page: pick a unit from the tabs, then a module from its list. It opens on the unit
// the student is working in. Progress comes from this browser.

import { useState } from "react";
import Link from "next/link";
import ModuleArt from "@/components/art/ModuleArt";
import { moduleCheckId, passedCheck } from "@/core/course/review";
import type { CourseUnit } from "@/core/course/types";
import { MODULES } from "@/core/modules/registry";
import { useCourseProgress } from "@/services/progress/localCourseStore";
import { useProgress } from "@/services/progress/localProgressStore";

interface Props {
  units: readonly CourseUnit[];
  module1: { number: number; title: string; icon: string; summary: string; lessonCount: number };
  /** Just what a card needs (no lesson content), to keep this page small. */
  modules: MapModule[];
}

export interface MapModule {
  number: number;
  title: string;
  icon: string;
  summary: string;
  lessons: { id: string }[];
}

export default function CourseMap({ units, module1, modules }: Props) {
  const { progress } = useCourseProgress();
  const { progress: basics } = useProgress();
  const basicsDone = MODULES.filter((m) => basics[m.id]?.completed).length;

  function cardFor(n: number) {
    if (n === 1) return { number: 1, title: module1.title, summary: module1.summary, done: basicsDone, total: module1.lessonCount, checked: false };
    const m = modules.find((x) => x.number === n);
    if (!m) return null;
    const check = progress[moduleCheckId(n)];
    return {
      number: n,
      title: m.title,
      summary: m.summary,
      done: m.lessons.filter((l) => progress[l.id]).length,
      total: m.lessons.length,
      checked: !!check && passedCheck(check[0], check[1]),
    };
  }

  const cards = units.map((u) => u.modules.map(cardFor).filter((c) => c !== null));
  // Until a tab is clicked, show the first unit with something left to do.
  const working = cards.findIndex((list) => list.some((c) => c.done < c.total));
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? Math.max(0, working);
  const u = units[at];

  return (
    <div data-unit={u.number}>
      <div role="group" aria-label="Units" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {units.map((x, i) => (
          <button
            key={x.number}
            type="button"
            aria-pressed={i === at}
            onClick={() => setPicked(i)}
            className={`shrink-0 rounded-full px-4 py-2 text-[0.9375rem] font-medium ${i === at ? "bg-ink text-canvas" : "bg-surface text-muted ring-1 ring-line hover:text-ink"}`}
          >
            {x.title}
          </button>
        ))}
      </div>

      <section aria-labelledby="unit-title" className="mt-8">
        <h2 id="unit-title" className="text-2xl">
          Unit {u.number}: {u.title}
        </h2>
        <p className="mt-1.5 max-w-xl text-muted">{u.question}</p>
        <ul className="mt-5 grid gap-3 lg:grid-cols-2">
          {cards[at].map((c) => (
            <li key={c.number} className="flex">
              <ModuleCardLink {...c} />
            </li>
          ))}
          <li className="flex">
            <Link href={`/practice/${u.number}`} className="group flex w-full items-center gap-5 rounded-3xl border border-dashed border-line-strong p-4 hover:border-primary sm:p-5">
              <span className="grid h-20 w-20 shrink-0 place-items-center sm:h-24 sm:w-24">
                <svg viewBox="0 0 24 24" className="h-9 w-9 text-muted group-hover:text-primary" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M4 7 H15 a4 4 0 0 1 4 4 M4 7 L7.5 3.5 M4 7 L7.5 10.5 M20 17 H9 a4 4 0 0 1 -4 -4 M20 17 L16.5 13.5 M20 17 L16.5 20.5" />
                </svg>
              </span>
              <span>
                <span className="block text-lg font-semibold tracking-[-0.01em]">Practice this unit</span>
                <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">Mixed questions from the lessons you&apos;ve finished.</span>
              </span>
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}

function ModuleCardLink({ number, title, summary, done, total, checked }: { number: number; title: string; summary: string; done: number; total: number; checked: boolean }) {
  return (
    <Link href={`/course/${number}`} className="card-link flex w-full items-center gap-5 rounded-3xl bg-surface p-4 sm:p-5">
      <span className="unit-panel grid h-20 w-20 shrink-0 place-items-center rounded-2xl sm:h-24 sm:w-24">
        <ModuleArt name={number} className="h-12 w-12 sm:h-14 sm:w-14" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg leading-snug font-semibold tracking-[-0.01em]">{title}</span>
        <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">{summary}</span>
        <span className="mt-3 flex items-center gap-2.5 text-sm text-muted">
          {done > 0 && (
            <span className="flex w-20 gap-0.5" aria-hidden>
              {Array.from({ length: total }, (_, i) => (
                <span key={i} className={`h-1.5 flex-1 rounded-full ${i < done ? "bg-primary" : "bg-fill-strong"}`} />
              ))}
            </span>
          )}
          {done === 0 ? `${total} lessons` : done === total ? (checked ? "Finished, check passed" : "Finished") : `${done} of ${total}`}
        </span>
      </span>
    </Link>
  );
}
