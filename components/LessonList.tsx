"use client";

import Link from "next/link";
import type { CourseModule } from "@/core/modules/registry";
import { useProgress } from "@/services/progress/localProgressStore";

interface Props {
  module: CourseModule;
  /** Position of this module on the page (1, 2, ...). */
  number: number;
}

/** One module card: its title, a progress bar, and the lessons inside it. */
export default function LessonList({ module, number }: Props) {
  const { progress } = useProgress();
  const { lessons } = module;
  const doneCount = lessons.filter((l) => progress[l.id]?.completed).length;
  const nextLesson = lessons.find((l) => l.available && !progress[l.id]?.completed);

  return (
    <section
      aria-labelledby={`module-${number}-title`}
      className="space-y-6 rounded-3xl border-2 border-line bg-surface p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex gap-4">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-primary-soft text-4xl" aria-hidden>
            {module.icon}
          </div>
          <div>
            <p className="text-sm font-semibold text-primary">Module {number}</p>
            <h2 id={`module-${number}-title`} className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {module.title}
            </h2>
            <p className="mt-1 max-w-xl text-muted">{module.summary}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm font-semibold text-muted">
          <span>
            {doneCount} of {lessons.length} lessons done
          </span>
          <div
            className="h-2.5 w-32 rounded-full bg-line"
            role="progressbar"
            aria-label="Lessons completed"
            aria-valuemin={0}
            aria-valuemax={lessons.length}
            aria-valuenow={doneCount}
          >
            <div
              className="h-2.5 rounded-full bg-primary transition-all"
              style={{ width: `${(doneCount / lessons.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2">
        {lessons.map((l) => {
          const done = progress[l.id];
          const isNext = l.id === nextLesson?.id;
          const body = (
            <div className="flex gap-4">
              <div
                className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl ${
                  l.available ? "bg-primary-soft" : "bg-line/60 grayscale"
                }`}
                aria-hidden
              >
                {l.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-primary">Lesson {l.number}</span>
                  {done ? (
                    <span className="rounded-full bg-success-soft px-2 py-0.5 text-xs font-bold text-success">
                      ✓ Done, {done.bestScore}/{done.total}
                    </span>
                  ) : !l.available ? (
                    <span className="rounded-full bg-line/60 px-2 py-0.5 text-xs font-semibold text-muted">
                      Coming soon
                    </span>
                  ) : isNext ? (
                    <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent-strong">
                      Up next
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-1 text-xl font-bold tracking-tight">{l.title}</h3>
                <p className="mt-1 text-muted">{l.summary}</p>
                {l.available && <p className="mt-3 font-bold text-primary">{done ? "Play again" : "Start"}</p>}
              </div>
            </div>
          );

          return (
            <li key={l.id}>
              {l.available ? (
                <Link
                  href={`/modules/${l.id}`}
                  className={`block h-full rounded-3xl border-2 bg-canvas p-5 shadow-[0_4px_0_var(--line)] transition hover:-translate-y-0.5 hover:border-primary ${
                    isNext ? "border-primary" : "border-line"
                  }`}
                >
                  {body}
                </Link>
              ) : (
                <div className="h-full rounded-3xl border-2 border-dashed border-line p-5 opacity-75">{body}</div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
