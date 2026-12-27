// "Lesson by lesson" on the finish screen of a module check, a practice set or the AI Basics quiz:
// how the questions from each lesson went, with a link back to any lesson worth another look.

import Link from "next/link";
import { needsReview } from "@/core/course/review";
import { DoneCard } from "./ActivityParts";

export interface LessonResult {
  id: string;
  title: string;
  href: string;
  correct: number;
  total: number;
}

export default function LessonResults({ rows }: { rows: LessonResult[] }) {
  return (
    <DoneCard title="Lesson by lesson">
      <ul className="-my-3.5 divide-y divide-line">
        {rows.map((r) => (
          <li key={r.id} className="flex items-center justify-between gap-5 py-3.5">
            <div className="min-w-0">
              <p className="leading-snug font-medium">
                <span className="text-muted tabular-nums">{r.id}</span> {r.title}
              </p>
              {needsReview(r.correct, r.total) && (
                <Link href={r.href} className="mt-0.5 inline-block text-[0.9375rem] font-medium text-primary underline-offset-4 hover:underline">
                  Look back at this lesson ›
                </Link>
              )}
            </div>
            <span role="img" aria-label={`${r.correct} of ${r.total} right`} className="flex shrink-0 gap-1.5">
              {Array.from({ length: r.total }, (_, i) => (
                <span key={i} className={`h-3 w-3 rounded-full ${i < r.correct ? "bg-success" : "border-2 border-warn"}`} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </DoneCard>
  );
}
