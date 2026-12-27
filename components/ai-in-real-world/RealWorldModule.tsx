"use client";

import { useState } from "react";
import LessonStepView from "@/components/lesson/LessonStepView";
import { ActivityHeader, DoneScreen, PickedUp, Takeaways } from "@/components/lesson/ActivityParts";
import ModuleProgress from "@/components/lesson/ModuleProgress";
import PlayCard from "@/components/lesson/PlayCard";
import NetworkGrowth from "@/components/course/NetworkGrowth";
import NewBadges from "@/components/course/NewBadges";
import type { CourseShape } from "@/core/course/overview";
import type { PlayCard as Card } from "@/core/course/playNext";
import { REAL_WORLD_LESSON, REAL_WORLD_TAKEAWAYS } from "@/core/modules/ai-in-real-world/lesson";
import { useLessonPlace } from "@/services/progress/localPlaceStore";
import { useFinish } from "@/services/progress/useFinish";
import HelperDesigner from "./HelperDesigner";
import MatchGame from "./MatchGame";

const PARTS = ["Learn", "Match", "Design"] as const;
const LESSON_COUNT = REAL_WORLD_LESSON.length;

export default function RealWorldModule({ shape, play }: { shape: CourseShape; play: Card | null }) {
  const place = useLessonPlace("1.2", LESSON_COUNT);
  const [activity, setActivity] = useState<"match" | "helper" | "done">("match");
  const step = place.at < LESSON_COUNT ? "learn" : activity;
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [stars, setStars] = useState(0);
  const { newBadges, finishLesson } = useFinish(shape);

  function go(next: typeof activity) {
    window.scrollTo({ top: 0 });
    setActivity(next);
  }

  return (
    <div className="space-y-6">
      {step !== "done" && (
        <ModuleProgress
          parts={PARTS}
          current={step === "learn" ? 0 : step === "match" ? 1 : 2}
          detail={step === "learn" ? `${place.at + 1} of ${LESSON_COUNT}` : undefined}
        />
      )}
      {step !== "done" && <PickedUp place={place} />}

      {step === "match" && <ActivityHeader title="Match the company to its AI" prompt="Tap a company, then tap how it uses AI." review={REAL_WORLD_LESSON} />}

      {step === "learn" && (
        <LessonStepView
          key={REAL_WORLD_LESSON[place.at].id}
          step={REAL_WORLD_LESSON[place.at]}
          isLast={place.at === LESSON_COUNT - 1}
          lastLabel="Start the matching game"
          onBack={place.at > 0 ? () => place.go(place.at - 1) : undefined}
          onNext={() => place.go(place.at + 1)}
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
            finishLesson("ai-in-real-world", score.correct, score.total);
            place.finish();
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
          next={{ href: "/modules/pros-vs-cons", label: "Next: Pros vs cons" }}
          again={{ label: "Play the matching game again", onClick: () => go("match") }}
        >
          <NewBadges badges={newBadges} />
          <NetworkGrowth shape={shape} id="1.2" />
          <Takeaways items={REAL_WORLD_TAKEAWAYS} />
          {play && <PlayCard card={play} />}
        </DoneScreen>
      )}
    </div>
  );
}
