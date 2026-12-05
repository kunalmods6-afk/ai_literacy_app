"use client";

import Link from "next/link";
import { useState } from "react";
import { WHAT_IS_AI_CARDS, type SortChoice } from "@/core/modules/what-is-ai/cards";
import { gradeCard, summarize, type CardFeedback } from "@/core/modules/what-is-ai/grading";
import { useProgress } from "@/services/progress/localProgressStore";

type Step = "learn" | "sort" | "done";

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
    if (index + 1 < WHAT_IS_AI_CARDS.length) {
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
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-indigo-600">
          AI or not AI? · Card {index + 1} of {WHAT_IS_AI_CARDS.length}
        </p>
        <div className="mt-2 h-2 rounded-full bg-slate-200">
          <div
            className="h-2 rounded-full bg-indigo-500 transition-all"
            style={{ width: `${(results.length / WHAT_IS_AI_CARDS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-3xl border-2 border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="text-7xl" aria-hidden>
          {card.emoji}
        </div>
        <h2 className="mt-4 text-2xl font-bold">{card.name}</h2>
      </div>

      {!current ? (
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => answer("ai")}
            className="rounded-2xl bg-indigo-600 py-4 text-lg font-bold text-white hover:bg-indigo-700"
          >
            🤖 AI
          </button>
          <button
            onClick={() => answer("not-ai")}
            className="rounded-2xl bg-slate-700 py-4 text-lg font-bold text-white hover:bg-slate-800"
          >
            ⚙️ Not AI
          </button>
        </div>
      ) : (
        <div
          role="status"
          className={`rounded-2xl border-2 p-5 ${
            current.correct ? "border-green-300 bg-green-50" : "border-amber-300 bg-amber-50"
          }`}
        >
          <p className="text-lg font-bold">
            {current.correct ? "✅ " : "🤔 "}
            {current.headline}
          </p>
          <p className="mt-2 text-slate-700">{current.explanation}</p>
          <button
            onClick={next}
            autoFocus
            className="mt-4 rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700"
          >
            {index + 1 < WHAT_IS_AI_CARDS.length ? "Next card →" : "See my results"}
          </button>
        </div>
      )}
    </div>
  );
}

function Learn({ onStart }: { onStart: () => void }) {
  return (
    <div className="space-y-6">
      <p className="text-sm font-semibold text-indigo-600">Module 1</p>
      <h1 className="text-3xl font-bold">What is AI?</h1>

      <div className="space-y-4 rounded-2xl border-2 border-slate-200 bg-white p-6 text-lg">
        <p>
          <strong>AI</strong> (artificial intelligence) is a computer program that{" "}
          <strong>learns from examples</strong> instead of only following rules a person wrote.
        </p>
        <p>
          A normal program is like a recipe: do step 1, then step 2, the same way every time. AI is
          more like how you learned to recognize dogs. Nobody gave you a rulebook. You just saw lots
          of dogs.
        </p>
      </div>

      <div className="rounded-2xl bg-indigo-50 p-6">
        <p className="font-bold text-indigo-900">🔑 The big question to ask:</p>
        <p className="mt-1 text-lg text-indigo-900">
          &ldquo;Does it <strong>learn from examples</strong> to make a guess, or does it do the{" "}
          <strong>exact same thing every time</strong>?&rdquo;
        </p>
      </div>

      <button
        onClick={onStart}
        className="w-full rounded-2xl bg-indigo-600 py-4 text-lg font-bold text-white hover:bg-indigo-700"
      >
        Start sorting →
      </button>
    </div>
  );
}

function Done({ results, onRestart }: { results: CardFeedback[]; onRestart: () => void }) {
  const summary = summarize(results);
  const missed = results.filter((r) => !r.correct);

  return (
    <div className="space-y-6 text-center">
      <div className="text-6xl" aria-hidden>
        🎉
      </div>
      <h1 className="text-3xl font-bold">
        You got {summary.correct} out of {summary.total}!
      </h1>
      <p className="text-lg text-slate-600">{summary.message}</p>

      {missed.length > 0 && (
        <div className="rounded-2xl border-2 border-slate-200 bg-white p-5 text-left">
          <p className="font-bold">Cards to remember:</p>
          <ul className="mt-2 space-y-2">
            {missed.map((r) => {
              const card = WHAT_IS_AI_CARDS.find((c) => c.id === r.cardId);
              return (
                <li key={r.cardId}>
                  {card?.emoji} <strong>{card?.name}</strong>: {r.explanation}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          onClick={onRestart}
          className="rounded-xl border-2 border-indigo-600 px-6 py-3 font-bold text-indigo-700 hover:bg-indigo-50"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700"
        >
          Back to modules
        </Link>
      </div>
    </div>
  );
}
