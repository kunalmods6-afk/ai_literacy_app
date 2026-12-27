"use client";

import { useState } from "react";
import { ActivityHeader, DoneScreen, PickedUp, Takeaways } from "@/components/lesson/ActivityParts";
import LessonStepView from "@/components/lesson/LessonStepView";
import ModuleProgress from "@/components/lesson/ModuleProgress";
import PlayCard from "@/components/lesson/PlayCard";
import NetworkGrowth from "@/components/course/NetworkGrowth";
import NewBadges from "@/components/course/NewBadges";
import type { CourseShape } from "@/core/course/overview";
import type { PlayCard as Card } from "@/core/course/playNext";
import { CODING_VS_AI_LESSON, CODING_VS_AI_TAKEAWAYS } from "@/core/modules/coding-vs-ai/lesson";
import { useLessonPlace } from "@/services/progress/localPlaceStore";
import { useFinish } from "@/services/progress/useFinish";
import RuleBuilder from "./RuleBuilder";

// "Train your own AI" (TensorFlow.js) becomes Part 3 once the team picks what students sort.
const PARTS = ["Learn", "Write rules"] as const;
const LESSON_COUNT = CODING_VS_AI_LESSON.length;

export default function CodingVsAiModule({ shape, play }: { shape: CourseShape; play: Card | null }) {
  const place = useLessonPlace("1.4", LESSON_COUNT);
  const [done, setDone] = useState(false);
  const step = done ? "done" : place.at < LESSON_COUNT ? "learn" : "rules";
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [round, setRound] = useState(0);
  const { newBadges, finishLesson } = useFinish(shape);

  return (
    <div className="space-y-6">
      {step === "learn" && (
        <ModuleProgress
          parts={PARTS}
          current={0}
          detail={`${place.at + 1} of ${LESSON_COUNT}`}
        />
      )}
      {!done && <PickedUp place={place} />}

      {step === "learn" && (
        <LessonStepView
          key={CODING_VS_AI_LESSON[place.at].id}
          step={CODING_VS_AI_LESSON[place.at]}
          isLast={place.at === LESSON_COUNT - 1}
          lastLabel="Start: Be the programmer"
          onBack={place.at > 0 ? () => place.go(place.at - 1) : undefined}
          onNext={() => place.go(place.at + 1)}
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
              finishLesson("coding-vs-ai", s.correct, s.total);
              place.finish();
              setDone(true);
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
          next={{ href: "/quiz/ai-basics", label: "Take the AI Basics quiz" }}
          again={{
            label: "Write more rules",
            onClick: () => {
              setRound(round + 1);
              setDone(false);
            },
          }}
        >
          <NewBadges badges={newBadges} />
          <NetworkGrowth shape={shape} id="1.4" />
          <Takeaways items={CODING_VS_AI_TAKEAWAYS} />
          {play && <PlayCard card={play} />}
        </DoneScreen>
      )}
    </div>
  );
}
