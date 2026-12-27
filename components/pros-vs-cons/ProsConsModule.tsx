"use client";

import { useState } from "react";
import { ActivityHeader, DoneCard, DoneScreen, PickedUp, Takeaways } from "@/components/lesson/ActivityParts";
import LessonStepView from "@/components/lesson/LessonStepView";
import ModuleProgress from "@/components/lesson/ModuleProgress";
import PlayCard from "@/components/lesson/PlayCard";
import NetworkGrowth from "@/components/course/NetworkGrowth";
import NewBadges from "@/components/course/NewBadges";
import type { CourseShape } from "@/core/course/overview";
import type { PlayCard as Card } from "@/core/course/playNext";
import { PROS_CONS_LESSON, PROS_CONS_TAKEAWAYS } from "@/core/modules/pros-vs-cons/lesson";
import { SCENARIOS, scenarioScore, type ScenarioResult } from "@/core/modules/pros-vs-cons/scenarios";
import { useLessonPlace } from "@/services/progress/localPlaceStore";
import { useFinish } from "@/services/progress/useFinish";
import ScenarioGame from "./ScenarioGame";

// "Spot the fake" (real photo or AI-made?) is added as Part 3 once the team's images arrive.
const PARTS = ["Learn", "Decide"] as const;
const LESSON_COUNT = PROS_CONS_LESSON.length;

export default function ProsConsModule({ shape, play }: { shape: CourseShape; play: Card | null }) {
  const place = useLessonPlace("1.3", LESSON_COUNT);
  const [done, setDone] = useState(false);
  const step = done ? "done" : place.at < LESSON_COUNT ? "learn" : "decide";
  const [results, setResults] = useState<ScenarioResult[]>([]);
  const [round, setRound] = useState(0); // bumps on "try again" so the game starts fresh
  const { newBadges, finishLesson } = useFinish(shape);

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
          detail={`${place.at + 1} of ${LESSON_COUNT}`}
        />
      )}
      {!done && <PickedUp place={place} />}

      {step === "learn" && (
        <LessonStepView
          key={PROS_CONS_LESSON[place.at].id}
          step={PROS_CONS_LESSON[place.at]}
          isLast={place.at === LESSON_COUNT - 1}
          lastLabel="Start: Should AI do this?"
          onBack={place.at > 0 ? () => place.go(place.at - 1) : undefined}
          onNext={() => place.go(place.at + 1)}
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
              finishLesson("pros-vs-cons", s.correct, s.total);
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
          title="Lesson 3 done"
          subtitle="You earned a point for each good decision and each best reason."
          next={{ href: "/modules/coding-vs-ai", label: "Next: Coding vs AI" }}
          again={{
            label: "Try again",
            onClick: () => {
              setRound(round + 1);
              setDone(false);
            },
          }}
        >
          <NewBadges badges={newBadges} />
          <NetworkGrowth shape={shape} id="1.3" />
          <Takeaways items={PROS_CONS_TAKEAWAYS} />
          {play && <PlayCard card={play} />}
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
