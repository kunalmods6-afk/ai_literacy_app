"use client";

// The course certificate. Unlocks when every lesson is done. It has no name on it on purpose:
// the privacy rules keep student names out of pages like this. Students can print it and write
// their name on the paper if they want to.

import Link from "next/link";
import Seal from "./Seal";
import type { CourseOutline } from "@/core/course/overview";
import { useCourseOverview } from "@/services/progress/useCourseOverview";

export default function CertificateView({ outline }: { outline: CourseOutline }) {
  const o = useCourseOverview(outline);
  if (!o.ready) return <div className="h-96" aria-hidden />;

  const finished = o.next === null;
  if (!finished) {
    const left = o.stats.lessonsTotal - o.stats.lessonsDone;
    return (
      <div data-page data-unit={6} className="grid items-center gap-10 py-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h1 className="text-4xl sm:text-5xl">Your certificate is waiting</h1>
          <p className="mt-5 max-w-lg text-lg sm:text-xl">
            Finish all {o.stats.lessonsTotal} lessons to unlock it. {left} to go.
          </p>
          <div className="mt-7 h-2 max-w-lg overflow-hidden rounded-full bg-fill-strong" role="progressbar" aria-label="Course progress" aria-valuemin={0} aria-valuemax={o.stats.lessonsTotal} aria-valuenow={o.stats.lessonsDone}>
            <div className="gauge h-full min-w-2 rounded-full bg-primary" style={{ width: `${(o.stats.lessonsDone / o.stats.lessonsTotal) * 100}%` }} />
          </div>
          {o.next && (
            <Link href={o.next.href} className="btn-primary mt-8 inline-block px-8 py-3.5">
              Next: Lesson {o.next.id}
            </Link>
          )}
        </div>
        <div className="justify-self-center text-muted">
          <Seal dim size={220} />
        </div>
      </div>
    );
  }

  const date = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  return (
    <div className="space-y-10">
      {/* The certificate itself is printed paper, so it stays white in both themes. It's a landscape
          page, except on a phone, where it grows as tall as its words need. */}
      <div className="print-keep print-sideways mx-auto w-full max-w-4xl sm:aspect-[1.414] print:max-w-[61rem] overflow-hidden rounded-2xl border border-[#d9dade] bg-white text-[#17181c]">
        <div className="flex h-full flex-col text-center">
          <div className="flex h-1.5 shrink-0 sm:h-[2.2%]" aria-hidden>
            {["#3a66f0", "#12a085", "#a94bc4", "#ef6a3a", "#2b9ae8", "#f0ab18"].map((c) => (
              <span key={c} className="flex-1" style={{ background: c, printColorAdjust: "exact" }} />
            ))}
          </div>
          <div className="flex w-full flex-1 flex-col items-center justify-center gap-4 px-[8%] py-8 sm:gap-[2.2%] sm:py-0">
            <p className="text-[clamp(0.8125rem,1.6vw,0.95rem)] font-bold">Certificate of completion</p>
            <h1 className="text-[clamp(2.75rem,7vw,4.6rem)] !leading-none">AI Explorer</h1>
            <p className="mt-[1.5%] text-[clamp(1rem,2vw,1.25rem)]">This certifies that</p>
            <div className="w-[85%] sm:w-[60%]">
              <div className="h-[clamp(1.5rem,4vw,2.75rem)] border-b border-[#17181c]" aria-hidden />
              <p className="mt-1 text-[0.75rem] text-[#5d616b]">Write your name here</p>
            </div>
            <p className="mt-[1.5%] max-w-[34rem] text-[clamp(1rem,1.9vw,1.2rem)] leading-snug text-balance">
              completed all {o.stats.lessonsTotal} lessons in {outline.modules.length} modules of the Alzara AI course: how AI learns, how it
              works inside, how it affects people, and how to use it safely and well.
            </p>
            <div className="mt-[1%] flex w-full flex-wrap items-end justify-between gap-4 sm:flex-nowrap">
              <div className="w-[46%] text-left sm:w-[30%]">
                <p className="text-[clamp(0.875rem,1.8vw,1.1rem)]">{date}</p>
                <p className="border-t border-[#17181c] pt-1 text-[0.7rem] text-[#5d616b]">Date</p>
              </div>
              <div className="order-first flex w-full justify-center sm:order-none sm:w-[22%]">
                <Seal size={140} />
              </div>
              <div className="w-[46%] text-right sm:w-[30%]">
                <p className="text-[clamp(0.8125rem,1.45vw,0.95rem)] leading-tight">
                  {o.stats.perfectLessons} perfect lessons
                  <br />
                  {o.stats.checksPassed} checks passed
                  <br />
                  {o.badges.filter((b) => b.earned).length} badges
                </p>
                <p className="border-t border-[#17181c] pt-1 text-[0.7rem] text-[#5d616b]">Achievements</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="no-print flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button onClick={() => window.print()} className="btn-primary rounded-full px-8 py-3.5 font-semibold">
          Print it
        </button>
        <Link href="/badges" className="btn-secondary rounded-full px-8 py-3.5 text-center font-medium">
          See your badges
        </Link>
      </div>
    </div>
  );
}
