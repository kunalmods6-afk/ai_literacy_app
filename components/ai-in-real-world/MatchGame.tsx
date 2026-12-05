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

      <div className="grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div>
          <h2 className="mb-2 text-sm font-semibold text-muted">Companies</h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-1">
            {COMPANY_PAIRS.map((p) => {
              const isMatched = matched.has(p.id);
              const isSelected = selected === p.id;
              return (
                <li key={p.id}>
                  <button
                    onClick={() => {
                      setSelected(p.id);
                      setFeedback(null);
                    }}
                    disabled={isMatched}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center gap-2 rounded-2xl border-2 px-3 py-3 text-left font-bold transition ${
                      isMatched
                        ? "border-success bg-success-soft text-success"
                        : isSelected
                          ? "border-primary bg-primary-soft"
                          : "border-line bg-surface hover:border-primary"
                    }`}
                  >
                    <span className="text-xl" aria-hidden>
                      {isMatched ? "✅" : p.emoji}
                    </span>
                    <span>{p.company}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h2 className="mb-2 text-sm font-semibold text-muted">How it uses AI</h2>
          <ul className="grid gap-2">
            {uses.map((u) => {
              const isMatched = matched.has(u.id);
              return (
                <li key={u.id}>
                  <button
                    onClick={() => pickUse(u.id)}
                    disabled={isMatched}
                    className={`w-full rounded-2xl border-2 px-4 py-3 text-left font-medium transition ${
                      isMatched
                        ? "border-success bg-success-soft opacity-70"
                        : "border-line bg-surface hover:border-primary"
                    }`}
                  >
                    {isMatched && (
                      <span className="mr-1 font-bold text-success">{u.company}:</span>
                    )}
                    {u.use}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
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
