"use client";

// The card at the top of /modules: the next lesson to do and overall progress.

import Link from "next/link";
import ModuleArt, { unitOfModule } from "@/components/art/ModuleArt";
import type { CourseOutline } from "@/core/course/overview";
import { useCourseOverview } from "@/services/progress/useCourseOverview";

export default function ContinueCard({ outline }: { outline: CourseOutline }) {
  const o = useCourseOverview(outline);
  if (!o.ready) return <div className="h-36 rounded-3xl bg-surface" aria-hidden />;

  const percent = Math.round((o.stats.lessonsDone / o.stats.lessonsTotal) * 100);
  const moduleTitle = o.next ? outline.modules.find((m) => m.number === o.next?.module)?.title : undefined;

  return (
    <section aria-label="Your progress" data-unit={o.next ? unitOfModule(o.next.module) : 6} className="flex flex-wrap items-center gap-x-6 gap-y-5 rounded-3xl bg-surface p-5 sm:p-6">
      <span className="unit-panel hidden h-24 w-24 shrink-0 place-items-center rounded-2xl sm:grid">
        <ModuleArt name={o.next ? o.next.module : "badges"} className="h-14 w-14" />
      </span>
      <div className="min-w-52 flex-1">
        <p className="text-sm text-muted">{o.next ? `Module ${o.next.module}: ${moduleTitle}` : `All ${o.stats.lessonsTotal} lessons done`}</p>
        <p className="mt-0.5 text-xl font-semibold tracking-[-0.015em]">{o.next ? o.next.title : "You finished the course"}</p>
        <div className="mt-3 flex items-center gap-3">
          <div
            className="h-1.5 max-w-xs flex-1 overflow-hidden rounded-full bg-fill-strong"
            role="progressbar"
            aria-label="Course progress"
            aria-valuemin={0}
            aria-valuemax={o.stats.lessonsTotal}
            aria-valuenow={o.stats.lessonsDone}
          >
            <div className="gauge h-full min-w-1.5 rounded-full bg-primary" style={{ width: `${percent}%` }} />
          </div>
          <span className="text-sm text-muted tabular-nums">
            {o.stats.lessonsDone} of {o.stats.lessonsTotal} lessons
          </span>
        </div>
        {o.reviewModule && (
          <Link href={`/course/${o.reviewModule}/check`} className="mt-2 inline-block text-sm font-medium text-primary hover:underline">
            Review with the Module {o.reviewModule} check
          </Link>
        )}
      </div>
      <Link href={o.next ? o.next.href : "/certificate"} className="btn-primary w-full px-7 py-3 text-center sm:w-auto">
        {!o.next ? "See your certificate" : o.started ? "Continue" : "Start here"}
      </Link>
    </section>
  );
}
