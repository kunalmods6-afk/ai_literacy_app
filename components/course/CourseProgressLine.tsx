"use client";

// "11 of 149 lessons" with a bar, at the top of /modules. When a finished module still has its check
// to pass, it links there.

import Link from "next/link";
import type { CourseOutline } from "@/core/course/overview";
import { useCourseOverview } from "@/services/progress/useCourseOverview";

export default function CourseProgressLine({ outline }: { outline: CourseOutline }) {
  const { stats, reviewModule } = useCourseOverview(outline);
  const { lessonsDone, lessonsTotal } = stats;
  return (
    <div className="w-full sm:w-64">
      <p>
        <span className="text-2xl font-semibold tabular-nums">{lessonsDone}</span> <span className="text-muted">of {lessonsTotal} lessons</span>
      </p>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-fill-strong" role="progressbar" aria-label="Course progress" aria-valuemin={0} aria-valuemax={lessonsTotal} aria-valuenow={lessonsDone}>
        {lessonsDone > 0 && <div className="gauge h-full min-w-2.5 rounded-full bg-primary" style={{ width: `${(lessonsDone / lessonsTotal) * 100}%` }} />}
      </div>
      {reviewModule && (
        <Link href={`/course/${reviewModule}/check`} className="mt-2 inline-block text-[0.9375rem] font-medium text-primary underline-offset-4 hover:underline">
          Module {reviewModule} check is ready ›
        </Link>
      )}
    </div>
  );
}
