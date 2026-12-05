"use client";

import Link from "next/link";
import { useState } from "react";
import LessonStepView from "@/components/lesson/LessonStepView";
import LessonReview from "@/components/lesson/LessonReview";
import ModuleProgress from "@/components/lesson/ModuleProgress";
import ScoreRing from "@/components/lesson/ScoreRing";
import { REAL_WORLD_LESSON, REAL_WORLD_TAKEAWAYS } from "@/core/modules/ai-in-real-world/lesson";
import { useProgress } from "@/services/progress/localProgressStore";
import HelperDesigner from "./HelperDesigner";
import MatchGame from "./MatchGame";

type Step = "learn" | "match" | "helper" | "done";
const PARTS = ["Learn", "Match", "Design"] as const;
const LESSON_COUNT = REAL_WORLD_LESSON.length;

export default function RealWorldModule() {
  const [step, setStep] = useState<Step>("learn");
  const [lessonIndex, setLessonIndex] = useState(0);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [stars, setStars] = useState(0);
  const { complete } = useProgress();

  function go(next: Step) {
    window.scrollTo({ top: 0 });
    setStep(next);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {step !== "done" && (
        <ModuleProgress
          parts={PARTS}
          current={step === "learn" ? 0 : step === "match" ? 1 : 2}
          detail={step === "learn" ? `${lessonIndex + 1} of ${LESSON_COUNT}` : undefined}
        />
      )}

      {(step === "match" || step === "helper") && (
        <div className="flex justify-end">
          <LessonReview steps={REAL_WORLD_LESSON} />
        </div>
      )}

      {step === "learn" && (
        <LessonStepView
          key={REAL_WORLD_LESSON[lessonIndex].id}
          step={REAL_WORLD_LESSON[lessonIndex]}
          isLast={lessonIndex === LESSON_COUNT - 1}
          lastLabel="Start the matching game"
          onBack={lessonIndex > 0 ? () => setLessonIndex(lessonIndex - 1) : undefined}
          onNext={() => {
            window.scrollTo({ top: 0 });
            if (lessonIndex === LESSON_COUNT - 1) setStep("match");
            else setLessonIndex(lessonIndex + 1);
          }}
        />
      )}

      {step === "match" && (
        <MatchGame
          onDone={(s) => {
            setScore(s);
            go("helper");
          }}
        />
      )}

      {step === "helper" && (
        <HelperDesigner
          onFinish={(s) => {
            setStars(s);
            complete("ai-in-real-world", score.correct, score.total);
            go("done");
          }}
        />
      )}

      {step === "done" && (
        <div className="space-y-7 text-center">
          <ScoreRing correct={score.correct} total={score.total} />
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight">Lesson 2 complete! 🎉</h1>
            <p className="text-lg text-muted">
              You matched {score.correct} of {score.total} companies on the first try, and your AI helper
              earned {stars} of 3 stars.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-primary bg-primary-soft p-6 text-left">
            <p className="font-bold">What you learned</p>
            <ul className="mt-3 space-y-2">
              {REAL_WORLD_TAKEAWAYS.map((t) => (
                <li key={t} className="flex gap-2">
                  <span aria-hidden>✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button onClick={() => go("match")} className="btn-secondary rounded-2xl px-7 py-3.5 font-bold">
              Play the matching game again
            </button>
            <Link href="/modules" className="btn-primary rounded-2xl px-7 py-3.5 font-bold">
              Back to lessons
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
