"use client";

import Link from "next/link";
import { useState } from "react";
import LessonReview from "@/components/lesson/LessonReview";
import LessonStepView from "@/components/lesson/LessonStepView";
import ModuleProgress from "@/components/lesson/ModuleProgress";
import ScoreRing from "@/components/lesson/ScoreRing";
import { CODING_VS_AI_LESSON, CODING_VS_AI_TAKEAWAYS } from "@/core/modules/coding-vs-ai/lesson";
import { useProgress } from "@/services/progress/localProgressStore";
import RuleBuilder from "./RuleBuilder";

type Step = "learn" | "rules" | "done";
// "Train your own AI" (TensorFlow.js) becomes Part 3 once the team picks what students sort.
const PARTS = ["Learn", "Write rules"] as const;
const LESSON_COUNT = CODING_VS_AI_LESSON.length;

export default function CodingVsAiModule() {
  const [step, setStep] = useState<Step>("learn");
  const [lessonIndex, setLessonIndex] = useState(0);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [round, setRound] = useState(0);
  const { complete } = useProgress();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {step !== "done" && (
        <ModuleProgress
          parts={PARTS}
          current={step === "learn" ? 0 : 1}
          detail={step === "learn" ? `${lessonIndex + 1} of ${LESSON_COUNT}` : undefined}
        />
      )}

      {step === "learn" && (
        <LessonStepView
          key={CODING_VS_AI_LESSON[lessonIndex].id}
          step={CODING_VS_AI_LESSON[lessonIndex]}
          isLast={lessonIndex === LESSON_COUNT - 1}
          lastLabel="Start: Be the programmer"
          onBack={lessonIndex > 0 ? () => setLessonIndex(lessonIndex - 1) : undefined}
          onNext={() => {
            window.scrollTo({ top: 0 });
            if (lessonIndex === LESSON_COUNT - 1) setStep("rules");
            else setLessonIndex(lessonIndex + 1);
          }}
        />
      )}

      {step === "rules" && (
        <>
          <div className="flex justify-end">
            <LessonReview steps={CODING_VS_AI_LESSON} />
          </div>
          <RuleBuilder
            key={round}
            onDone={(s) => {
              setScore(s);
              complete("coding-vs-ai", s.correct, s.total);
              window.scrollTo({ top: 0 });
              setStep("done");
            }}
          />
        </>
      )}

      {step === "done" && (
        <div className="space-y-7 text-center">
          <ScoreRing correct={score.correct} total={score.total} />
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight">Lesson 4 complete! 🎉</h1>
            <p className="text-lg text-muted">
              Your best rule sorted {score.correct} of {score.total} animals. No rule can get them all, and that&apos;s
              the lesson.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-primary bg-primary-soft p-6 text-left">
            <p className="font-bold">What you learned</p>
            <ul className="mt-3 space-y-2">
              {CODING_VS_AI_TAKEAWAYS.map((t) => (
                <li key={t} className="flex gap-2">
                  <span aria-hidden>✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={() => {
                setRound(round + 1);
                setStep("rules");
              }}
              className="btn-secondary rounded-2xl px-7 py-3.5 font-bold"
            >
              Write more rules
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
