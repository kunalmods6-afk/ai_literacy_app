"use client";

import Link from "next/link";
import { useState } from "react";
import { ActivityHeader, DoneCard, DoneScreen, Takeaways } from "@/components/lesson/ActivityParts";
import LessonStepView from "@/components/lesson/LessonStepView";
import ModuleProgress from "@/components/lesson/ModuleProgress";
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
    <div className="space-y-6">
      {step === "learn" && (
        <ModuleProgress
          parts={PARTS}
          current={0}
          detail={`${lessonIndex + 1} of ${LESSON_COUNT}`}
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
          <ActivityHeader title="Should AI do this?" prompt="Make the call, then pick the best reason for it." review={PROS_CONS_LESSON} />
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
        <DoneScreen
          correct={score.correct}
          total={score.total}
          title="Lesson 3 done"
          subtitle="You earned a point for each good decision and each best reason."
          actions={
            <>
              <Link href="/modules/coding-vs-ai" className="btn-primary px-6 py-3">
                Next: Coding vs AI
              </Link>
              <button
                onClick={() => {
                  setRound(round + 1);
                  setStep("decide");
                }}
                className="btn-secondary px-6 py-3"
              >
                Try again
              </button>
            </>
          }
        >
          <Takeaways items={PROS_CONS_TAKEAWAYS} />
          {missed.length > 0 && (
            <DoneCard title="Scenarios to remember">
              <ul className="space-y-4">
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
            </DoneCard>
          )}
        </DoneScreen>
      )}
    </div>
  );
}
