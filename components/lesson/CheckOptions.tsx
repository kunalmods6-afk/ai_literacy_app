// Answer buttons and the "That's right! / Not quite." message, shared by lessons and quizzes.

"use client";

import { useMemo } from "react";
import { asSentence, withoutPraise } from "@/core/lesson/feedback";
import type { QuickCheck } from "@/core/lesson/types";
import type { CheckFeedback } from "@/core/lesson/grading";
import { shuffleAnswers } from "@/core/lesson/shuffle";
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
    () => shuffleAnswers(`${check.question}#${round}`, check.options, seed),
    [check.options, check.question, round, seed],
  );
  return (
    <div className="mt-4 grid gap-3">
      {options.map((o, i) => {
        const isPicked = o.id === pickedId;
        const showAsRight = result && o.correct;
        const showAsWrong = result && isPicked && !o.correct;
        const state = showAsRight ? "option--right" : showAsWrong ? "option--wrong" : result ? "option--rest" : "";
        return (
          <button
            key={o.id}
            onClick={() => onPick(o.id)}
            disabled={!!result}
            aria-pressed={isPicked}
            className={`option group flex items-start gap-4 px-4 py-4 text-left text-[1.0625rem] leading-snug ${state}`}
          >
            <span
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-sm font-semibold ${
                showAsRight
                  ? "bg-success text-canvas"
                  : showAsWrong
                    ? "bg-warn text-canvas"
                    : "bg-fill-strong text-ink"
              }`}
              aria-hidden
            >
              {showAsRight ? "✓" : showAsWrong ? "✕" : String.fromCharCode(65 + i)}
            </span>
            <span data-read>{o.text}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Why the answer is right, or what the best answer was. The headline already gives the praise. */
export function ResultText({ result }: { result: CheckFeedback }) {
  if (result.correct) return <p data-read>{withoutPraise(result.feedback)}</p>;
  return (
    <>
      <p data-read>{result.feedback}</p>
      <p data-read className="mt-1.5 text-muted">
        <strong className="text-ink">Best answer:</strong> {asSentence(result.correctOption.text)} {withoutPraise(result.correctOption.feedback)}
      </p>
    </>
  );
}

export function ResultMessage({ result }: { result: CheckFeedback }) {
  return (
    <div role="status" className="animate-pop mt-4">
      <p className={`text-lg font-semibold ${result.correct ? "text-success" : "text-warn"}`}>{result.correct ? "That's right!" : "Not quite."}</p>
      <div className="mt-1">
        <ResultText result={result} />
      </div>
    </div>
  );
}
