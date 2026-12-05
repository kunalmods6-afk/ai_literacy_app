"use client";

import Link from "next/link";
import { useState } from "react";
import { WHAT_IS_AI_CARDS, type SortChoice } from "@/core/modules/what-is-ai/cards";
import { gradeCard, summarize, type CardFeedback } from "@/core/modules/what-is-ai/grading";
import { WHAT_IS_AI_LESSON, WHAT_IS_AI_TAKEAWAYS } from "@/core/modules/what-is-ai/lesson";
import { useProgress } from "@/services/progress/localProgressStore";
import LessonStepView from "@/components/lesson/LessonStepView";
import LessonReview from "@/components/lesson/LessonReview";
import ModuleProgress from "@/components/lesson/ModuleProgress";
import ScoreRing from "@/components/lesson/ScoreRing";

type Step = "learn" | "sort" | "done";
const LESSON_COUNT = WHAT_IS_AI_LESSON.length;
const PARTS = ["Learn", "Sort"] as const;

const TOTAL = WHAT_IS_AI_CARDS.length;

export default function WhatIsAiModule() {
  const [step, setStep] = useState<Step>("learn");
  const [lessonIndex, setLessonIndex] = useState(0);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<CardFeedback[]>([]);
  const { complete } = useProgress();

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
    complete("what-is-ai", correct, total);
    setStep("done");
  }

  function restart() {
    setIndex(0);
    setResults([]);
    setStep("sort");
  }

  if (step === "learn") {
    const lessonStep = WHAT_IS_AI_LESSON[lessonIndex];
    const isLast = lessonIndex === LESSON_COUNT - 1;
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <ModuleProgress parts={PARTS} current={0} detail={`${lessonIndex + 1} of ${LESSON_COUNT}`} />
        <LessonStepView
          key={lessonStep.id}
          step={lessonStep}
          isLast={isLast}
          lastLabel="Start the sorting game"
          onBack={lessonIndex > 0 ? () => setLessonIndex(lessonIndex - 1) : undefined}
          onNext={() => {
            window.scrollTo({ top: 0 });
            if (isLast) setStep("sort");
            else setLessonIndex(lessonIndex + 1);
          }}
        />
      </div>
    );
  }
  if (step === "done") return <Done results={results} onRestart={restart} />;

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <ModuleProgress parts={PARTS} current={1} />
      <div className="flex justify-end">
        <LessonReview steps={WHAT_IS_AI_LESSON} />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span className="text-primary">AI or not AI?</span>
          <span className="text-muted">
            {index + 1} / {TOTAL}
          </span>
        </div>
        <div className="flex gap-1.5" aria-hidden>
          {WHAT_IS_AI_CARDS.map((c, i) => {
            const r = results[i];
            const color = !r ? "bg-line" : r.correct ? "bg-success" : "bg-warn";
            return (
              <div
                key={c.id}
                className={`h-2.5 flex-1 rounded-full ${color} ${i === index ? "ring-2 ring-primary ring-offset-2 ring-offset-canvas" : ""}`}
              />
            );
          })}
        </div>
      </div>

      <div
        key={card.id}
        className="animate-pop rounded-3xl border-2 border-line bg-surface px-6 py-10 text-center shadow-[0_6px_0_var(--line)]"
      >
        <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-primary-soft text-6xl" aria-hidden>
          {card.emoji}
        </div>
        <h2 className="mt-5 text-2xl font-bold tracking-tight">{card.name}</h2>
        {!current && (
          <p className="mt-2 text-muted">Does it learn from examples, or follow the same rule every time?</p>
        )}
      </div>

      {!current ? (
        <div className="grid grid-cols-2 gap-4">
          <ChoiceButton
            onClick={() => answer("ai")}
            icon="🧠"
            label="AI"
            hint="Learns from examples"
          />
          <ChoiceButton
            onClick={() => answer("not-ai")}
            icon="⚙️"
            label="Not AI"
            hint="Same rule every time"
          />
        </div>
      ) : (
        <div
          role="status"
          className={`animate-pop rounded-3xl border-2 p-6 ${
            current.correct ? "border-success bg-success-soft" : "border-warn bg-warn-soft"
          }`}
        >
          <div className="flex items-start gap-3">
            <span className="text-3xl" aria-hidden>
              {current.correct ? "✅" : "🤔"}
            </span>
            <div>
              <p className={`text-lg font-bold ${current.correct ? "text-success" : "text-warn"}`}>
                {current.headline}
              </p>
              <p className="mt-1.5 text-ink">{current.explanation}</p>
            </div>
          </div>
          <button
            onClick={next}
            autoFocus
            className="btn-primary mt-5 w-full rounded-2xl py-3.5 text-lg font-bold"
          >
            {index + 1 < TOTAL ? "Next card" : "See my results"}
          </button>
        </div>
      )}
    </div>
  );
}

function ChoiceButton({
  onClick,
  icon,
  label,
  hint,
}: {
  onClick: () => void;
  icon: string;
  label: string;
  hint: string;
}) {
  return (
    <button onClick={onClick} className="btn-secondary rounded-3xl px-3 py-5 text-center">
      <span className="block text-3xl" aria-hidden>
        {icon}
      </span>
      <span className="mt-1 block text-xl font-bold">{label}</span>
      <span className="block text-sm text-muted">{hint}</span>
    </button>
  );
}

function Done({ results, onRestart }: { results: CardFeedback[]; onRestart: () => void }) {
  const summary = summarize(results);
  const missed = results.filter((r) => !r.correct);

  return (
    <div className="mx-auto max-w-xl space-y-7 text-center">
      <ScoreRing correct={summary.correct} total={summary.total} />

      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Lesson 1 complete! 🎉</h1>
        <p className="text-lg text-muted">{summary.message}</p>
      </div>

      <div className="rounded-3xl border-2 border-primary bg-primary-soft p-6 text-left">
        <p className="font-bold">What you learned</p>
        <ul className="mt-3 space-y-2">
          {WHAT_IS_AI_TAKEAWAYS.map((t) => (
            <li key={t} className="flex gap-2">
              <span aria-hidden>✓</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>

      {missed.length > 0 && (
        <div className="rounded-3xl border-2 border-line bg-surface p-6 text-left">
          <p className="font-bold">Cards to remember</p>
          <ul className="mt-3 space-y-3">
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
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button onClick={onRestart} className="btn-secondary rounded-2xl px-7 py-3.5 font-bold">
          Try again
        </button>
        <Link href="/modules" className="btn-primary rounded-2xl px-7 py-3.5 font-bold">
          Back to lessons
        </Link>
      </div>
    </div>
  );
}
