"use client";

import { useState } from "react";
import { WHAT_IS_AI_CARDS, type SortChoice } from "@/core/modules/what-is-ai/cards";
import { gradeCard, summarize, type CardFeedback } from "@/core/modules/what-is-ai/grading";
import { WHAT_IS_AI_LESSON, WHAT_IS_AI_TAKEAWAYS } from "@/core/modules/what-is-ai/lesson";
import { useLessonPlace } from "@/services/progress/localPlaceStore";
import { useFinish } from "@/services/progress/useFinish";
import ModuleArt from "@/components/art/ModuleArt";
import LessonStepView from "@/components/lesson/LessonStepView";
import { ActionBar, ActivityHeader, DoneCard, DoneScreen, PickedUp, RoundHeader, Split, Stage, Takeaways } from "@/components/lesson/ActivityParts";
import ModuleProgress from "@/components/lesson/ModuleProgress";
import PlayCard from "@/components/lesson/PlayCard";
import NetworkGrowth from "@/components/course/NetworkGrowth";
import NewBadges from "@/components/course/NewBadges";
import type { Badge } from "@/core/course/badges";
import type { CourseShape } from "@/core/course/overview";
import type { PlayCard as Card } from "@/core/course/playNext";

const LESSON_COUNT = WHAT_IS_AI_LESSON.length;
const PARTS = ["Learn", "Sort"] as const;

const TOTAL = WHAT_IS_AI_CARDS.length;

export default function WhatIsAiModule({ shape, play }: { shape: CourseShape; play: Card | null }) {
  const place = useLessonPlace("1.1", LESSON_COUNT);
  const [done, setDone] = useState(false);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<CardFeedback[]>([]);
  const { newBadges, finishLesson } = useFinish(shape);

  const card = WHAT_IS_AI_CARDS[index];
  const current = results[index]; // feedback for this card, if answered

  function answer(choice: SortChoice) {
    if (current) return;
    setResults([...results, gradeCard(card, choice)]);
  }

  function next() {
    if (index + 1 < TOTAL) {
      setIndex(index + 1);
      return;
    }
    const { correct, total } = summarize(results);
    finishLesson("what-is-ai", correct, total);
    place.finish();
    setDone(true);
  }

  function restart() {
    setIndex(0);
    setResults([]);
    setDone(false);
  }

  if (done) return <Done shape={shape} results={results} newBadges={newBadges} play={play} onRestart={restart} />;
  if (place.at < LESSON_COUNT) {
    const lessonStep = WHAT_IS_AI_LESSON[place.at];
    return (
      <div className="space-y-6">
        <ModuleProgress parts={PARTS} current={0} detail={`${place.at + 1} of ${LESSON_COUNT}`} />
        <PickedUp place={place} />
        <LessonStepView
          key={lessonStep.id}
          step={lessonStep}
          isLast={place.at === LESSON_COUNT - 1}
          lastLabel="Start the sorting game"
          onBack={place.at > 0 ? () => place.go(place.at - 1) : undefined}
          onNext={() => place.go(place.at + 1)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PickedUp place={place} />
      <ActivityHeader title="AI or not AI?" prompt="Does it learn from examples, or follow the same rule every time?" review={WHAT_IS_AI_LESSON} />
      <RoundHeader index={index} results={WHAT_IS_AI_CARDS.map((_, i) => results[i]?.correct)} />
      <Split>
        <Stage key={card.id} emoji={card.emoji} listen className="animate-pop">
          <h2 data-read className="text-3xl">
            {card.name}
          </h2>
        </Stage>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          {CHOICES.map((c) => {
            const state = !current ? "" : card.answer === c.id ? "option--right" : current.choice === c.id ? "option--wrong" : "option--rest";
            return (
              <button key={c.id} onClick={() => answer(c.id)} disabled={!!current} className={`option flex flex-col items-start gap-3 p-4 text-left sm:flex-row sm:items-center sm:gap-5 sm:p-6 ${state}`}>
                <ModuleArt name={c.art} className="h-12 w-12 sm:h-16 sm:w-16" />
                <span>
                  <span data-read className="block text-xl font-semibold sm:text-2xl">
                    {c.label}
                  </span>
                  <span data-read className="block text-sm text-muted sm:text-base">
                    {c.hint}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </Split>
      {current && (
        <ActionBar right={current.correct} headline={current.headline} button={index + 1 < TOTAL ? "Next card" : "See my results"} onNext={next}>
          {current.explanation}
        </ActionBar>
      )}
    </div>
  );
}

const CHOICES: { id: SortChoice; art: number; label: string; hint: string }[] = [
  { id: "ai", art: 8, label: "AI", hint: "Learns from examples" },
  { id: "not-ai", art: 6, label: "Not AI", hint: "Same rule every time" },
];

function Done({ shape, results, newBadges, play, onRestart }: { shape: CourseShape; results: CardFeedback[]; newBadges: Badge[]; play: Card | null; onRestart: () => void }) {
  const summary = summarize(results);
  const missed = results.filter((r) => !r.correct);

  return (
    <DoneScreen
      correct={summary.correct}
      total={summary.total}
      title="Lesson 1 done"
      subtitle={summary.message}
      next={{ href: "/modules/ai-in-real-world", label: "Next: AI in the real world" }}
      again={{ label: "Try again", onClick: onRestart }}
    >
      <NewBadges badges={newBadges} />
      <NetworkGrowth shape={shape} id="1.1" />
      <Takeaways items={WHAT_IS_AI_TAKEAWAYS} />
      {play && <PlayCard card={play} />}
      {missed.length > 0 && (
        <DoneCard title="Cards to remember">
          <ul className="space-y-4">
            {missed.map((r) => {
              const card = WHAT_IS_AI_CARDS.find((c) => c.id === r.cardId);
              return (
                <li key={r.cardId} className="flex gap-3">
                  <span className="text-2xl" aria-hidden>
                    {card?.emoji}
                  </span>
                  <span>
                    <strong>{card?.name}</strong>
                    <span className="block text-muted">{r.explanation}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </DoneCard>
      )}
    </DoneScreen>
  );
}
