"use client";

import Link from "next/link";
import { useState } from "react";
import { WHAT_IS_AI_CARDS, type SortChoice } from "@/core/modules/what-is-ai/cards";
import { gradeCard, summarize, type CardFeedback } from "@/core/modules/what-is-ai/grading";
import { useProgress } from "@/services/progress/localProgressStore";

type Step = "learn" | "sort" | "done";

const TOTAL = WHAT_IS_AI_CARDS.length;

export default function WhatIsAiModule() {
  const [step, setStep] = useState<Step>("learn");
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

  if (step === "learn") return <Learn onStart={() => setStep("sort")} />;
  if (step === "done") return <Done results={results} onRestart={restart} />;

  return (
    <div className="mx-auto max-w-xl space-y-6">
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
        {!current && <p className="mt-1 text-muted">Is this AI?</p>}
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
            {index + 1 < TOTAL ? "Next card →" : "See my results"}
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

function Learn({ onStart }: { onStart: () => void }) {
  return (
    <div className="mx-auto max-w-2xl space-y-7">
      <div className="space-y-2">
        <p className="font-semibold text-primary">Module 1 · Quick lesson</p>
        <h1 className="text-4xl font-extrabold tracking-tight">What is AI?</h1>
        <p className="text-lg text-muted">
          <strong className="text-ink">AI</strong> (artificial intelligence) is a computer program
          that <strong className="text-ink">learns from examples</strong> instead of only following
          rules a person wrote.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border-2 border-line bg-surface p-6">
          <div className="text-4xl" aria-hidden>
            📋
          </div>
          <h2 className="mt-3 text-xl font-bold">Normal program</h2>
          <p className="mt-1 text-muted">
            Follows a recipe a person wrote: step 1, step 2, step 3. Same thing every time.
          </p>
        </div>
        <div className="rounded-3xl border-2 border-primary bg-primary-soft p-6">
          <div className="text-4xl" aria-hidden>
            🧠
          </div>
          <h2 className="mt-3 text-xl font-bold">AI</h2>
          <p className="mt-1 text-muted">
            Studies lots of examples and finds the pattern, like how you learned what a dog looks
            like without a rulebook.
          </p>
        </div>
      </div>

      <div className="rounded-3xl bg-accent-soft p-6">
        <p className="font-bold text-accent-strong">🔑 The big question</p>
        <p className="mt-1 text-lg font-medium">
          Does it <strong>learn from examples</strong> to make a guess, or does it do the{" "}
          <strong>exact same thing every time</strong>?
        </p>
      </div>

      <button onClick={onStart} className="btn-primary w-full rounded-2xl py-4 text-lg font-bold">
        Start sorting →
      </button>
    </div>
  );
}

function Done({ results, onRestart }: { results: CardFeedback[]; onRestart: () => void }) {
  const summary = summarize(results);
  const missed = results.filter((r) => !r.correct);
  const pct = summary.total ? (summary.correct / summary.total) * 100 : 0;

  return (
    <div className="mx-auto max-w-xl space-y-7 text-center">
      <div
        className="animate-pop mx-auto grid h-40 w-40 place-items-center rounded-full"
        style={{ background: `conic-gradient(var(--primary) ${pct}%, var(--line) 0)` }}
        role="img"
        aria-label={`${summary.correct} out of ${summary.total} correct`}
      >
        <div className="grid h-32 w-32 place-items-center rounded-full bg-canvas">
          <span className="text-4xl font-extrabold">
            {summary.correct}
            <span className="text-xl text-muted">/{summary.total}</span>
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Module 1 complete! 🎉</h1>
        <p className="text-lg text-muted">{summary.message}</p>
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
        <Link href="/" className="btn-primary rounded-2xl px-7 py-3.5 font-bold">
          Back to modules
        </Link>
      </div>
    </div>
  );
}
