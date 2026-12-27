"use client";

import Link from "next/link";
import { DAILY_CHALLENGES } from "@/core/daily/challenges";
import { challengeForDay, currentStreak, isDoneToday } from "@/core/daily/daily";
import { useDaily } from "@/services/progress/localDailyStore";

/**
 * The slim "Daily challenge" bar on the home page: icon, today's teaser, streak, and a button.
 * Gold only after today's challenge is done (the theme's rule: gold = finished).
 */
export default function DailyChallengeBar() {
  const { state, today } = useDaily();

  // Before the browser knows today's date, hold the space so the page doesn't jump.
  if (today === null) {
    return <div className="h-[88px] rounded-2xl border border-line bg-surface/60 sm:h-[80px]" aria-hidden />;
  }

  const challenge = challengeForDay(today, DAILY_CHALLENGES);
  const done = isDoneToday(state, today);
  const streak = currentStreak(state, today);

  return (
    <section
      aria-label="Daily challenge"
      className="animate-pop flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-line bg-surface px-4 py-4 sm:flex-nowrap sm:px-6"
    >
      <div
        className={`path-node grid h-12 w-12 shrink-0 place-items-center ${
          done ? "path-node--done" : "path-node--next"
        }`}
        aria-hidden
      >
        {done ? "✓" : today.slice(8, 10).replace(/^0/, "")}
      </div>

      <div className="min-w-0 flex-1">
        <p className="eyebrow">Daily challenge</p>
        <p className="truncate font-semibold sm:text-lg">
          {done ? "Done for today. Nice work!" : challenge.title}
        </p>
      </div>

      <p
        className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
          streak > 0 ? "bg-accent-soft text-accent-strong" : "bg-primary-soft text-primary"
        }`}
      >
        {streak > 0 ? (
          <>
            <span aria-hidden>✦ </span>
            {streak}-day streak
          </>
        ) : (
          "Start a streak today!"
        )}
      </p>

      {done ? (
        <Link href="/daily" className="btn-secondary w-full shrink-0 rounded-full px-5 py-2.5 text-center text-sm font-medium sm:w-auto">
          See it again
        </Link>
      ) : (
        <Link href="/daily" className="btn-secondary w-full shrink-0 rounded-full px-6 py-2.5 text-center text-sm font-medium sm:w-auto">
          Play
        </Link>
      )}
    </section>
  );
}
