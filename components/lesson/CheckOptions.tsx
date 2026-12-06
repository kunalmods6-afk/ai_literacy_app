// Answer buttons and the "That's right! / Not quite." message, shared by lessons and quizzes.

"use client";

import { useMemo } from "react";
import type { QuickCheck } from "@/core/lesson/types";
import type { CheckFeedback } from "@/core/lesson/grading";
import { shuffleFor } from "@/core/lesson/shuffle";
import { useShuffleSeed } from "@/components/lesson/useShuffleSeed";

/**
 * Chunky answer buttons, shared by quick checks, bonus challenges, and quizzes.
 * Options are shown in a random order (new each visit) so the right answer isn't always in one spot.
 * Change `round` (like a quiz retake number) to get a fresh order without reloading.
 */
export function CheckOptions({
  check,
  pickedId,
  result,
  onPick,
  round = 0,
}: {
  check: QuickCheck;
  pickedId: string | null;
  result: CheckFeedback | null;
  onPick: (optionId: string) => void;
  round?: number;
}) {
  const seed = useShuffleSeed();
  const options = useMemo(
    () => shuffleFor(check.options, `${check.question}#${round}`, seed),
    [check.options, check.question, round, seed],
  );
  return (
    <div className="mt-4 grid gap-3">
      {options.map((o) => {
        const isPicked = o.id === pickedId;
        const showAsRight = result && o.correct;
        const showAsWrong = result && isPicked && !o.correct;
        // A solid "edge" underneath each button, colored by the result.
        const state = showAsRight
          ? "border-success bg-success-soft shadow-[0_4px_0_var(--success)]"
          : showAsWrong
            ? "border-warn bg-warn-soft shadow-[0_4px_0_var(--warn)]"
            : result
              ? "border-line opacity-60 shadow-[0_4px_0_var(--line)]"
              : "border-line bg-surface shadow-[0_4px_0_var(--line)] hover:border-primary hover:bg-primary-soft active:translate-y-1 active:shadow-none";
        return (
          <button
            key={o.id}
            onClick={() => onPick(o.id)}
            disabled={!!result}
            aria-pressed={isPicked}
            className={`flex items-start gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-lg font-bold transition ${state}`}
          >
            <span className="mt-0.5 w-5 shrink-0 text-center" aria-hidden>
              {showAsRight ? "✅" : showAsWrong ? "🤔" : "○"}
            </span>
            <span>{o.text}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ResultMessage({ result }: { result: CheckFeedback }) {
  return (
    <div role="status" className="animate-pop mt-4 space-y-2">
      <p className={`text-lg font-black ${result.correct ? "text-success" : "text-warn"}`}>
        {result.correct ? "That's right!" : "Not quite."}
      </p>
      <p>{result.feedback}</p>
      {!result.correct && (
        <p className="text-muted">
          <strong className="text-ink">Best answer:</strong> {result.correctOption.text}.{" "}
          {result.correctOption.feedback}
        </p>
      )}
    </div>
  );
}
