"use client";

// The tour page: eight questions as cards, with a tick on the ones already answered and one button
// to the next. The pictures are drawn on the server and handed in.

import Link from "next/link";
import type { ReactNode } from "react";
import { TOUR, tourHref } from "@/core/course/tour";
import { useTourStatus } from "@/services/progress/useTourStatus";
import StopMark from "./StopMark";

/** Each card gets its own hue, so no two neighbors match. */
const HUES = [1, 2, 3, 4, 5, 6, 1, 2];
const roughly = (minutes: number) => Math.max(5, Math.round(minutes / 5) * 5);

export default function TourBoard({ pictures }: { pictures: ReactNode[] }) {
  const { done, count, next, minutesLeft } = useTourStatus();
  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h1 className="text-4xl sm:text-5xl">{next ? "AI in one hour" : "You answered all eight"}</h1>
          <p className="mt-3 max-w-xl text-lg text-muted">
            {next ? "Eight big questions. You answer each one by trying something." : "You know how AI learns, where it slips up and when to use it. The full course goes deeper."}
          </p>
        </div>
        <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-3 sm:w-auto">
          <p className="text-muted tabular-nums">{next ? `${count > 0 ? `${count} of ${TOUR.length} done, about` : "About"} ${roughly(minutesLeft)} min${count > 0 ? " left" : ""}` : null}</p>
          <Link href={next ? tourHref(next) : "/modules"} className="btn-primary w-full px-7 py-3.5 text-center text-lg sm:w-auto">
            {!next ? "See all the modules" : count > 0 ? "Keep going" : "Start the tour"}
          </Link>
        </div>
      </header>

      <ol className="grid gap-4 sm:grid-cols-2 min-[1180px]:grid-cols-4">
        {TOUR.map((s, i) => (
          <li key={s.id} data-unit={HUES[i]} className="flex">
            <Link href={tourHref(s)} className="card-link flex w-full flex-col overflow-hidden rounded-3xl bg-surface">
              <span className="unit-panel grid h-44 place-items-center px-3" aria-hidden>
                {pictures[i]}
              </span>
              <span className="flex flex-1 gap-3 p-4">
                <StopMark number={i + 1} done={done[i]} here={s === next} className="mt-px h-7 w-7 text-sm" />
                <span className="min-w-0">
                  <span className="block text-[1.0625rem] leading-snug font-semibold tracking-[-0.01em]">
                    {s.question}
                    {done[i] && <span className="sr-only"> (done)</span>}
                  </span>
                  <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                    {s.doing} · <span className="whitespace-nowrap">{s.minutes} min</span>
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
