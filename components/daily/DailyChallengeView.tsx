"use client";

import Link from "next/link";
import { useState } from "react";
import { gradeCheck, type CheckFeedback } from "@/core/lesson/grading";
import { DAILY_CHALLENGES } from "@/core/daily/challenges";
import { challengeForDay, currentStreak, isDoneToday } from "@/core/daily/daily";
import type { CourseShape } from "@/core/course/overview";
import { useDaily } from "@/services/progress/localDailyStore";
import { useFinish } from "@/services/progress/useFinish";
import NewBadges from "@/components/course/NewBadges";
import PageBanner from "@/components/PageBanner";
import { CheckOptions, ResultMessage } from "@/components/lesson/CheckOptions";
import Listen from "@/components/lesson/Listen";

/** The daily challenge page: one question with a hint, feedback, and the streak. */
export default function DailyChallengeView({ links, shape }: { links: Record<string, { href: string; label: string }>; shape: CourseShape }) {
  const { state, today } = useDaily();
  const { newBadges, finishDaily } = useFinish(shape);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [result, setResult] = useState<CheckFeedback | null>(null);
  const [hintOpen, setHintOpen] = useState(false);

  if (today === null) return <div className="mx-auto h-96 max-w-2xl" aria-hidden />;

  const challenge = challengeForDay(today, DAILY_CHALLENGES);
  const alreadyDone = isDoneToday(state, today) && !result;
  const streak = currentStreak(state, today);

  function pick(id: string) {
    if (result) return;
    setPickedId(id);
    setResult(gradeCheck(challenge, id));
    // Answering counts for the streak, right or wrong: showing up is what matters.
    finishDaily();
  }

  return (
    <div data-page data-unit={4}>
      <PageBanner
        unit={4}
        art="daily"
        title={challenge.title}
        above={new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        lead={streak > 0 ? `You're on a ${streak}-day streak.` : "One question a day. Answer today's to start a streak."}
      />
      <div className="mx-auto mt-10 max-w-[44rem] space-y-6">
      {alreadyDone && (
        <p role="status" className="rounded-2xl bg-success-soft px-4 py-3 font-bold text-success">
          You already did today&apos;s challenge. You can try it again for fun; your streak is safe.
        </p>
      )}

      <section aria-labelledby="daily-q" data-read-area className="rounded-3xl bg-surface p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="daily-q" data-read className="text-2xl">
            {challenge.question}
          </h2>
          <Listen to="question" />
        </div>
        <CheckOptions check={challenge} pickedId={pickedId} result={result} onPick={pick} />
        {!result && challenge.hint && (
          hintOpen ? (
            <p role="status" className="animate-pop mt-3 rounded-2xl bg-primary-soft px-4 py-3 font-semibold">
              {challenge.hint}
            </p>
          ) : (
            <button
              onClick={() => setHintOpen(true)}
              className="mt-2 py-2 text-sm font-extrabold text-primary underline-offset-4 hover:underline"
            >
              Need a hint?
            </button>
          )
        )}
        {result && <ResultMessage result={result} />}
      </section>

      {result && (
        <div className="animate-pop space-y-4 text-center">
          <p className="font-display text-2xl">
            {currentStreak(state, today)}-day streak! Come back tomorrow to keep it going.
          </p>
          <NewBadges badges={newBadges} />
          {links[challenge.id] && (
            <p className="font-bold">
              Want to know more?{" "}
              <Link href={links[challenge.id].href} className="text-primary underline-offset-4 hover:underline">
                {links[challenge.id].label} ›
              </Link>
            </p>
          )}
          <Link href="/" className="btn-success inline-block rounded-2xl px-8 py-3.5 font-black">
            Back home
          </Link>
        </div>
      )}
      </div>
    </div>
  );
}
