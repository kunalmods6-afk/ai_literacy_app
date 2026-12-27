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
    <div className="lesson-wide space-y-4">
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
                  className={`option flex w-full items-center gap-3 p-3 text-left ${
                    isMatched
                      ? "option--right"
                      : isSelected
                        ? "option--on"
                        : ""
                  }`}
                >
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-2xl ${
                      isMatched ? "bg-surface text-success" : "bg-fill"
                    }`}
                    aria-hidden
                  >
                    {isMatched ? "✓" : p.emoji}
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
                  className={`option flex w-full flex-col justify-center gap-0.5 px-4 py-2.5 text-left text-sm sm:text-base ${
                    isMatched
                      ? "option--right"
                      : ""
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
            className={`action-bar animate-pop ${
              feedback.kind === "good"
                ? "action-bar--right"
                : feedback.kind === "warn"
                  ? "action-bar--wrong"
                  : ""
            }`}
          >
            {feedback.text}
          </p>
        )}
      </div>

      {allDone && (
        <button onClick={finish} className="btn-primary mx-auto block w-full px-10 py-3.5 text-lg sm:w-auto">
          Next: design your own AI helper
        </button>
      )}
    </div>
  );
}
