"use client";

// The thin bar under the site menu while a student is on the one-hour tour: which question this is,
// all eight stops, and the way to the next one. It shows nothing on any other page.

import Link from "next/link";
import { TOUR, tourHref } from "@/core/course/tour";
import { useTourStatus } from "@/services/progress/useTourStatus";
import StopMark from "./StopMark";
import { useTour } from "./useTour";

export default function TourStrip() {
  const tour = useTour();
  const { done } = useTourStatus();
  if (!tour) return null;
  const { index, stop, next } = tour;
  // Lessons and games end with their own button to the next question. A lab has no ending, so the
  // way on lights up here once a challenge is done.
  const lit = stop.type === "lab" && done[index];
  return (
    <nav aria-label="AI in one hour" className="no-print border-b border-line bg-canvas">
      <div className="mx-auto grid h-13 max-w-[76rem] grid-cols-[1fr_auto] items-center gap-4 px-5 text-[0.9375rem] sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <p className="truncate text-muted">
          <Link href="/tour" className="hover:text-ink">
            AI in one hour
          </Link>
          <span aria-hidden> / </span>
          <span className="font-medium text-ink">{stop.question}</span>
        </p>
        <ol className="hidden gap-1.5 lg:flex">
          {TOUR.map((s, i) => (
            <li key={s.id}>
              <Link href={tourHref(s)} title={s.question} aria-label={`Question ${i + 1}: ${s.question}`} aria-current={i === index ? "step" : undefined} className="block rounded-full">
                <StopMark number={i + 1} done={done[i]} here={i === index} className="h-7 w-7 text-[0.8125rem]" />
              </Link>
            </li>
          ))}
        </ol>
        <Link href={next.href} className={`justify-self-end whitespace-nowrap ${lit ? "btn-primary px-4 py-1.5" : "font-medium text-primary underline-offset-4 hover:underline"}`}>
          {index === TOUR.length - 1 ? "Finish" : "Next"}
          <span className="hidden sm:inline">{index === TOUR.length - 1 ? " the tour" : " question"}</span>
          {!lit && <span aria-hidden> ›</span>}
        </Link>
      </div>
    </nav>
  );
}
