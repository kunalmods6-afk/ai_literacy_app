"use client";

// Unit practice: 10 mixed questions from lessons the student already finished in this unit.
// Mixing topics and coming back later (spaced, mixed practice) helps ideas stick.
// Practice is just for fun: nothing is saved.

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Score } from "@/core/course/grading";
import { pickPractice, type PracticeRound } from "@/core/course/review";
import { seededRandom } from "@/core/lesson/shuffle";
import IntroCard from "@/components/lesson/IntroCard";
import ScoreRing from "@/components/lesson/ScoreRing";
import { useShuffleSeed } from "@/components/lesson/useShuffleSeed";
import { useCourseProgress } from "@/services/progress/localCourseStore";
import { RoundsGame } from "./games";

const COUNT = 10;

export default function PracticeRunner({ unit, title, rounds }: { unit: number; title: string; rounds: PracticeRound[] }) {
  const { progress } = useCourseProgress();
  const seed = useShuffleSeed();
  const [attempt, setAttempt] = useState(0);
  const [score, setScore] = useState<Score | null>(null);
  const done = useMemo(() => new Set(Object.keys(progress)), [progress]);
  const picked = useMemo(() => pickPractice(rounds, done, COUNT, seededRandom(seed * 31 + attempt)), [rounds, done, seed, attempt]);

  const art = (unit - 1) * 5 + 1;
  const wrap = (children: React.ReactNode) => (
    <div data-page data-unit={unit} className="lesson-frame mx-auto space-y-6">
      {children}
    </div>
  );

  if (seed === 0) return <div className="h-96" aria-hidden />;

  if (picked.length === 0) {
    return wrap(
      <IntroCard art={art} title={`Practice: ${title}`}>
        <p className="text-lg">Practice mixes questions from lessons you&apos;ve already finished. Do one lesson in this unit and it opens up.</p>
        <Link href={`/course/${art}`} className="btn-primary inline-block px-8 py-3.5">
          Go to Module {art}
        </Link>
      </IntroCard>,
    );
  }

  if (score) {
    return wrap(
      <div className="space-y-6 text-center">
        <h1 className="text-3xl sm:text-4xl">Practice: {title}</h1>
        <ScoreRing correct={score.correct} total={score.total} />
        <p className="text-lg text-muted">
          {score.correct === score.total ? "Perfect! Those ideas really stuck." : "Every question you get wrong now is one you'll remember better later."}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={() => {
              setScore(null);
              setAttempt(attempt + 1);
            }}
            className="btn-primary rounded-2xl px-7 py-3.5 font-bold"
          >
            Practice again (new questions)
          </button>
          <Link href="/modules" className="btn-secondary rounded-2xl px-7 py-3.5 font-bold">
            Back to modules
          </Link>
        </div>
      </div>,
    );
  }

  return wrap(
    <>
      <h1 className="text-3xl sm:text-4xl">Practice: {title}</h1>
      <RoundsGame
        key={attempt}
        rounds={picked}
        prompt={`${picked.length} mixed questions from lessons you've finished in this unit. Practice only: nothing is saved.`}
        onDone={(s) => {
          setScore(s);
          window.scrollTo({ top: 0 });
        }}
      />
    </>,
  );
}
