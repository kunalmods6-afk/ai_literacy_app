"use client";

import Link from "next/link";
import { useState } from "react";
import LessonReview from "@/components/lesson/LessonReview";
import LessonStepView from "@/components/lesson/LessonStepView";
import ModuleProgress from "@/components/lesson/ModuleProgress";
import ScoreRing from "@/components/lesson/ScoreRing";
import { PROS_CONS_LESSON, PROS_CONS_TAKEAWAYS } from "@/core/modules/pros-vs-cons/lesson";
import { SCENARIOS, scenarioScore, type ScenarioResult } from "@/core/modules/pros-vs-cons/scenarios";
import { useProgress } from "@/services/progress/localProgressStore";
import ScenarioGame from "./ScenarioGame";

type Step = "learn" | "decide" | "done";
// "Spot the fake" (real photo or AI-made?) is added as Part 3 once the team's images arrive.
const PARTS = ["Learn", "Decide"] as const;
const LESSON_COUNT = PROS_CONS_LESSON.length;

export default function ProsConsModule() {
  const [step, setStep] = useState<Step>("learn");
  const [lessonIndex, setLessonIndex] = useState(0);
  const [results, setResults] = useState<ScenarioResult[]>([]);
  const [round, setRound] = useState(0); // bumps on "try again" so the game starts fresh
  const { complete } = useProgress();

  const score = scenarioScore(results);
  const missed = results
    .map((r, i) => ({ r, s: SCENARIOS[i] }))
    .filter(({ r }) => !r.decisionCorrect);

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
          key={PROS_CONS_LESSON[lessonIndex].id}
          step={PROS_CONS_LESSON[lessonIndex]}
          isLast={lessonIndex === LESSON_COUNT - 1}
          lastLabel="Start: Should AI do this?"
          onBack={lessonIndex > 0 ? () => setLessonIndex(lessonIndex - 1) : undefined}
          onNext={() => {
            window.scrollTo({ top: 0 });
            if (lessonIndex === LESSON_COUNT - 1) setStep("decide");
            else setLessonIndex(lessonIndex + 1);
          }}
        />
      )}

      {step === "decide" && (
        <>
          <div className="flex justify-end">
            <LessonReview steps={PROS_CONS_LESSON} />
          </div>
          <ScenarioGame
            key={round}
            onDone={(r) => {
              setResults(r);
              const s = scenarioScore(r);
              complete("pros-vs-cons", s.correct, s.total);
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
            <h1 className="text-3xl font-extrabold tracking-tight">Lesson 3 complete! 🎉</h1>
            <p className="text-lg text-muted">
              You earned a point for each good decision and each best reason.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-primary bg-primary-soft p-6 text-left">
            <p className="font-bold">What you learned</p>
            <ul className="mt-3 space-y-2">
              {PROS_CONS_TAKEAWAYS.map((t) => (
                <li key={t} className="flex gap-2">
                  <span aria-hidden>✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {missed.length > 0 && (
            <div className="rounded-3xl border-2 border-line bg-surface p-6 text-left">
              <p className="font-bold">Scenarios to remember</p>
              <ul className="mt-3 space-y-3">
                {missed.map(({ r, s }) => (
                  <li key={s.id} className="flex gap-3">
                    <span className="text-2xl" aria-hidden>
                      {s.emoji}
                    </span>
                    <span>
                      <strong>Should AI {s.task}</strong>
                      <span className="block text-muted">{r.explanation}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={() => {
                setRound(round + 1);
                setStep("decide");
              }}
              className="btn-secondary rounded-2xl px-7 py-3.5 font-bold"
            >
              Try again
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
