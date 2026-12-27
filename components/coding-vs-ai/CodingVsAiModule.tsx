"use client";

import Link from "next/link";
import { useState } from "react";
import { ActivityHeader, DoneScreen, Takeaways } from "@/components/lesson/ActivityParts";
import LessonStepView from "@/components/lesson/LessonStepView";
import ModuleProgress from "@/components/lesson/ModuleProgress";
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
          <ActivityHeader
            title="Be the programmer"
            prompt="Write a rule that sorts these 8 animals into cats and dogs. The computer can only check what's in the picture."
            review={CODING_VS_AI_LESSON}
          />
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
        <DoneScreen
          correct={score.correct}
          total={score.total}
          title="Lesson 4 done"
          subtitle={`Your best rule sorted ${score.correct} of ${score.total} animals. No rule can get them all, and that's the lesson.`}
          actions={
            <>
              <Link href="/course/1" className="btn-primary px-6 py-3">
                Back to Module 1
              </Link>
              <button
                onClick={() => {
                  setRound(round + 1);
                  setStep("rules");
                }}
                className="btn-secondary px-6 py-3"
              >
                Write more rules
              </button>
            </>
          }
        >
          <Takeaways items={CODING_VS_AI_TAKEAWAYS} />
        </DoneScreen>
      )}
    </div>
  );
}
