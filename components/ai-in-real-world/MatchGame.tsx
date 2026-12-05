"use client";

import { useState } from "react";
import { COMPANY_PAIRS, checkMatch, matchScore, shuffle } from "@/core/modules/ai-in-real-world/matching";

interface Props {
  onDone: (score: { correct: number; total: number }) => void;
}

type Feedback = { kind: "good" | "warn" | "hint"; text: string } | null;

export default function MatchGame({ onDone }: Props) {
  // This component only appears after the student clicks through the lesson, so it's
  // never rendered on the server and shuffling here can't cause a mismatch.
  const [uses] = useState(() => shuffle(COMPANY_PAIRS));
  const [selected, setSelected] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [missed, setMissed] = useState<Set<string>>(new Set()); // companies with a wrong try
  const [feedback, setFeedback] = useState<Feedback>(null);

  const allDone = matched.size === COMPANY_PAIRS.length;

  function pickUse(useId: string) {
    if (!selected) {
      setFeedback({ kind: "hint", text: "Pick a company on the left first." });
      return;
    }
    const result = checkMatch(selected, useId);
    if (result.correct) {
      setMatched(new Set(matched).add(selected));
      setFeedback({ kind: "good", text: `${result.pair.company}: ${result.pair.explanation}` });
      setSelected(null);
    } else {
      setMissed(new Set(missed).add(selected));
      setFeedback({ kind: "warn", text: `That's not how ${result.pair.company} uses AI. Try another one.` });
    }
  }

  function finish() {
    const firstTry = new Set([...matched].filter((id) => !missed.has(id)));
    onDone(matchScore(firstTry));
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Match the company to its AI</h1>
        <p className="text-lg text-muted">Tap a company, then tap how it uses AI.</p>
      </div>

      <p className="text-sm font-semibold text-muted" aria-live="polite">
        {matched.size} of {COMPANY_PAIRS.length} matched
      </p>

      {/*
        Two equal columns. Each list is a "subgrid" that shares the same 6 rows (one per card), so every company card lines up with, and is the same height as, a use card.
      */}
      <div className="grid grid-cols-2 grid-rows-[auto_repeat(6,minmax(0,1fr))] gap-x-3 gap-y-2.5 sm:gap-x-5">
        <h2 id="companies-heading" className="text-sm font-semibold text-muted">
          Companies
        </h2>
        <h2 id="uses-heading" className="text-sm font-semibold text-muted">
          How it uses AI
        </h2>
        <ul className="col-start-1 row-span-6 row-start-2 grid grid-rows-subgrid gap-y-2.5" aria-labelledby="companies-heading">
          {COMPANY_PAIRS.map((p) => {
            const isMatched = matched.has(p.id);
            const isSelected = selected === p.id;
            return (
              <li key={p.id} className="flex">
                <button
                  onClick={() => {
                    setSelected(p.id);
                    setFeedback(null);
                  }}
                  disabled={isMatched}
                  aria-pressed={isSelected}
                  className={`flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition ${
                    isMatched
                      ? "border-success bg-success-soft"
                      : isSelected
                        ? "-translate-y-0.5 border-primary bg-primary-soft shadow-[0_4px_0_var(--primary-strong)]"
                        : "border-line bg-surface shadow-[0_4px_0_var(--line)] hover:border-primary"
                  }`}
                >
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-2xl ${
                      isMatched ? "bg-success/20" : "bg-primary-soft"
                    }`}
                    aria-hidden
                  >
                    {isMatched ? "✅" : p.emoji}
                  </span>
                  <span className={`font-bold sm:text-lg ${isMatched ? "text-success" : ""}`}>{p.company}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <ul className="col-start-2 row-span-6 row-start-2 grid grid-rows-subgrid gap-y-2.5" aria-labelledby="uses-heading">
          {uses.map((u) => {
            const isMatched = matched.has(u.id);
            return (
              <li key={u.id} className="flex">
                <button
                  onClick={() => pickUse(u.id)}
                  disabled={isMatched}
                  className={`flex w-full flex-col justify-center gap-1 rounded-2xl border-2 p-3 text-left text-sm font-medium transition sm:text-base ${
                    isMatched
                      ? "border-success bg-success-soft"
                      : selected
                        ? "border-dashed border-primary bg-surface hover:bg-primary-soft"
                        : "border-line bg-surface shadow-[0_4px_0_var(--line)] hover:border-primary"
                  }`}
                >
                  {isMatched && (
                    <span className="text-xs font-bold text-success sm:text-sm">
                      <span aria-hidden>{u.emoji} </span>
                      {u.company}
                    </span>
                  )}
                  <span>{u.use}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div aria-live="polite" className="sticky bottom-4 z-10">
        {feedback && (
          <p
            className={`animate-pop rounded-2xl border-2 p-4 shadow-lg ${
              feedback.kind === "good"
                ? "border-success bg-success-soft"
                : feedback.kind === "warn"
                  ? "border-warn bg-warn-soft"
                  : "border-line bg-surface"
            }`}
          >
            <span aria-hidden>{feedback.kind === "good" ? "✅ " : feedback.kind === "warn" ? "🤔 " : "👉 "}</span>
            {feedback.text}
          </p>
        )}
      </div>

      {allDone && (
        <button onClick={finish} className="btn-primary w-full rounded-2xl py-4 text-lg font-bold">
          Next: design your own AI helper
        </button>
      )}
    </div>
  );
}
