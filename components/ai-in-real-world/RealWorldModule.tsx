"use client";

import Link from "next/link";
import { useState } from "react";
import LessonStepView from "@/components/lesson/LessonStepView";
import { ActivityHeader, DoneScreen, Takeaways } from "@/components/lesson/ActivityParts";
import ModuleProgress from "@/components/lesson/ModuleProgress";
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
    <div className="space-y-6">
      {step !== "done" && (
        <ModuleProgress
          parts={PARTS}
          current={step === "learn" ? 0 : step === "match" ? 1 : 2}
          detail={step === "learn" ? `${lessonIndex + 1} of ${LESSON_COUNT}` : undefined}
        />
      )}

      {step === "match" && <ActivityHeader title="Match the company to its AI" prompt="Tap a company, then tap how it uses AI." review={REAL_WORLD_LESSON} />}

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
        <DoneScreen
          correct={score.correct}
          total={score.total}
          title="Lesson 2 done"
          subtitle={`You matched ${score.correct} of ${score.total} companies on the first try, and your AI helper earned ${stars} of 3 stars.`}
          actions={
            <>
              <Link href="/modules/pros-vs-cons" className="btn-primary px-6 py-3">
                Next: Pros vs cons
              </Link>
              <button onClick={() => go("match")} className="btn-secondary px-6 py-3">
                Play the matching game again
              </button>
            </>
          }
        >
          <Takeaways items={REAL_WORLD_TAKEAWAYS} />
        </DoneScreen>
      )}
    </div>
  );
}
