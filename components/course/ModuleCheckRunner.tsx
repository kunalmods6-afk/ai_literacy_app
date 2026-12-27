"use client";

// The end-of-module check: the module's quick-check questions again, in a shuffled order.
// 80% or more passes. The best score is saved under "<module>.q" with the rest of course progress.

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Score } from "@/core/course/grading";
import { moduleCheckId, passedCheck } from "@/core/course/review";
import type { ChoiceRound } from "@/core/course/types";
import { seededRandom, shuffle } from "@/core/lesson/shuffle";
import IntroCard from "@/components/lesson/IntroCard";
import LessonFrame from "@/components/lesson/LessonFrame";
import { DoneScreen } from "@/components/lesson/ActivityParts";
import { useShuffleSeed } from "@/components/lesson/useShuffleSeed";
import { useCourseProgress } from "@/services/progress/localCourseStore";
import { RoundsGame } from "./games";

interface Props {
  moduleNumber: number;
  moduleTitle: string;
  rounds: ChoiceRound[];
  next: { href: string; label: string } | null;
}

export default function ModuleCheckRunner({ moduleNumber, moduleTitle, rounds, next }: Props) {
  const [phase, setPhase] = useState<"intro" | "do" | "done">("intro");
  const [attempt, setAttempt] = useState(0);
  const [score, setScore] = useState<Score | null>(null);
  const seed = useShuffleSeed();
  const { progress, complete } = useCourseProgress();
  const id = moduleCheckId(moduleNumber);
  const best = progress[id];
  const ordered = useMemo(() => shuffle(rounds, seededRandom(seed + attempt)), [rounds, seed, attempt]);

  function finish(s: Score) {
    setScore(s);
    complete(id, s.correct, s.total);
    setPhase("done");
    window.scrollTo({ top: 0 });
  }

  const label = "Module check";

  if (phase === "intro") {
    return (
      <LessonFrame module={moduleNumber} moduleTitle={moduleTitle} label={label}>
        <IntroCard art={moduleNumber} title="What do you remember?">
          <p className="text-lg">
            {rounds.length} questions from this module&apos;s lessons, in a new order. Get 80% or more to pass. Remembering things again
            later is one of the best ways to make them stick.
          </p>
          {best && (
            <p className="font-bold text-accent-strong">
              Your best: {best[0]}/{best[1]}
              {passedCheck(best[0], best[1]) ? " (passed)" : ""}
            </p>
          )}
          <button onClick={() => setPhase("do")} className="btn-primary w-full rounded-2xl py-3.5 text-lg font-black sm:w-auto sm:px-10">
            Start the check
          </button>
        </IntroCard>
      </LessonFrame>
    );
  }

  if (phase === "do") {
    return (
      <LessonFrame module={moduleNumber} moduleTitle={moduleTitle} label={label}>
        <RoundsGame key={attempt} rounds={ordered} prompt="Answer from what you remember. You can look back at the lessons afterwards." onDone={finish} />
      </LessonFrame>
    );
  }

  const passed = score ? passedCheck(score.correct, score.total) : false;
  return (
    <LessonFrame module={moduleNumber} moduleTitle={moduleTitle} label={label}>
      {score && (
        <DoneScreen
          correct={score.correct}
          total={score.total}
          title={passed ? "Check passed!" : "Nice try! Almost there."}
          subtitle={
            passed
              ? `You remember the big ideas from ${moduleTitle}.`
              : "Look back at the lessons you weren't sure about, then try again. Each try uses a new order."
          }
          actions={
            <>
              <Link href={next ? next.href : "/modules"} className="btn-primary px-6 py-3">
                {next ? next.label : "Back to modules"}
              </Link>
              <button
                onClick={() => {
                  setAttempt(attempt + 1);
                  setPhase("do");
                }}
                className="btn-secondary px-6 py-3"
              >
                Try again
              </button>
            </>
          }
        />
      )}
    </LessonFrame>
  );
}
