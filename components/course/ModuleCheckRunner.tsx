"use client";

// The end-of-module check: the module's quick-check questions again, in a shuffled order.
// 80% or more passes. The best score is saved under "<module>.q" with the rest of course progress.

import { useMemo, useState } from "react";
import type { Score } from "@/core/course/grading";
import type { CourseShape } from "@/core/course/overview";
import { moduleCheckId, passedCheck, scoreByLesson, type LessonRound } from "@/core/course/review";
import { seededRandom, shuffle } from "@/core/lesson/shuffle";
import IntroCard from "@/components/lesson/IntroCard";
import LessonFrame from "@/components/lesson/LessonFrame";
import LessonResults from "@/components/lesson/LessonResults";
import { DoneScreen } from "@/components/lesson/ActivityParts";
import { useShuffleSeed } from "@/components/lesson/useShuffleSeed";
import { useCourseProgress } from "@/services/progress/localCourseStore";
import { useFinish } from "@/services/progress/useFinish";
import NetworkGrowth from "./NetworkGrowth";
import NewBadges from "./NewBadges";
import { RoundsGame } from "./games";

interface Props {
  moduleNumber: number;
  moduleTitle: string;
  rounds: LessonRound[];
  /** This module's lessons, for the "Lesson by lesson" results. */
  lessons: { id: string; title: string; href: string }[];
  shape: CourseShape;
  next: { href: string; label: string } | null;
}

export default function ModuleCheckRunner({ moduleNumber, moduleTitle, rounds, lessons, shape, next }: Props) {
  const [phase, setPhase] = useState<"intro" | "do" | "done">("intro");
  const [attempt, setAttempt] = useState(0);
  const [score, setScore] = useState<Score | null>(null);
  const [missed, setMissed] = useState<string[]>([]);
  const seed = useShuffleSeed();
  const { progress } = useCourseProgress();
  const { newBadges, finishLesson } = useFinish(shape);
  const id = moduleCheckId(moduleNumber);
  const best = progress[id];
  const ordered = useMemo(() => shuffle(rounds, seededRandom(seed + attempt)), [rounds, seed, attempt]);

  function finish(s: Score, wrong: string[]) {
    setScore(s);
    setMissed(wrong);
    finishLesson(id, s.correct, s.total);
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
              : "Look back at the lessons you missed, then try again. Each try uses a new order."
          }
          next={next ?? { href: "/modules", label: "Back to modules" }}
          againFirst={!passed}
          again={{
            label: "Try again",
            onClick: () => {
              setAttempt(attempt + 1);
              setPhase("do");
            },
          }}
        >
          <NewBadges badges={newBadges} />
          <NetworkGrowth shape={shape} id={moduleCheckId(moduleNumber)} />
          <LessonResults rows={scoreByLesson(rounds, missed).map((r) => ({ ...lessons.find((l) => l.id === r.lessonId)!, ...r }))} />
        </DoneScreen>
      )}
    </LessonFrame>
  );
}
