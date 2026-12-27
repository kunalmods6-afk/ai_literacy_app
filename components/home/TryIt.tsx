"use client";

// The home page hero: four real cards from Lesson 1.1 ("AI or not AI?") that a visitor can answer
// right away, with the lesson's own grading and explanations. Nothing is saved; it's a taste.
// The cards are in a fixed order so the server and the browser draw the same thing.

import { useState } from "react";
import Link from "next/link";
import { WHAT_IS_AI_CARDS, type SortChoice } from "@/core/modules/what-is-ai/cards";
import ModuleArt from "@/components/art/ModuleArt";
import { gradeCard, type CardFeedback } from "@/core/modules/what-is-ai/grading";

const PICK = ["netflix", "calculator", "spam-filter", "light-switch"];
const CARDS = PICK.map((id) => WHAT_IS_AI_CARDS.find((c) => c.id === id)!).filter(Boolean);

export default function TryIt() {
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<CardFeedback[]>([]);

  const finished = at >= CARDS.length;
  const card = CARDS[Math.min(at, CARDS.length - 1)];
  const result = answers[at];
  const score = answers.filter((a) => a.correct).length;

  function choose(choice: SortChoice) {
    if (result) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[at] = gradeCard(card, choice);
      return next;
    });
  }

  function restart() {
    setAnswers([]);
    setAt(0);
  }

  return (
    <section aria-label="Try a question from Lesson 1" className="flex min-h-[25.5rem] min-w-0 flex-col lg:min-h-[27.75rem] rounded-3xl bg-surface p-5 text-ink sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <p className="font-bold">Is this AI?</p>
        <ol className="flex gap-1.5" aria-label={`Card ${Math.min(at + 1, CARDS.length)} of ${CARDS.length}`}>
          {CARDS.map((c, i) => {
            const a = answers[i];
            const tone = a ? (a.correct ? "bg-success" : "bg-warn") : i === at ? "bg-ink" : "bg-fill-strong";
            return <li key={c.id} className={`h-2 w-7 ${tone}`} aria-hidden />;
          })}
        </ol>
      </div>

      {finished ? (
        <div className="animate-pop mt-6 space-y-4" role="status">
          <p className="text-5xl font-extrabold tracking-[-0.03em] [font-stretch:112%]">
            {score} of {CARDS.length} right.
          </p>
          <p className="text-lg leading-relaxed">
            The question that decides it every time: does it <strong>learn from examples</strong>, or follow the same
            rule forever? Lesson 1 has eight more to sort, and they get trickier.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link href="/modules/what-is-ai" className="btn-primary px-6 py-3">
              Keep going in Lesson 1
            </Link>
            <button type="button" onClick={restart} className="text-sm font-bold text-primary hover:underline">
              Try again
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-1 flex-col">
          <p key={card.id} className="animate-pop text-[1.65rem] leading-[1.05] font-extrabold tracking-[-0.03em] [font-stretch:110%] sm:text-4xl">
            {card.name}
          </p>

          {/* Before answering, the two choices fill the card and say what each one means. */}
          <div className={`mt-5 grid grid-cols-2 gap-3 ${result ? "" : "flex-1"}`}>
            {(["ai", "not-ai"] as const).map((choice) => {
              const label = choice === "ai" ? "AI" : "Not AI";
              const picked = result?.choice === choice;
              const isAnswer = card.answer === choice;
              const tone = !result
                ? "option"
                : isAnswer
                  ? "option option--right text-success"
                  : picked
                    ? "option option--wrong text-warn"
                    : "option option--rest";
              return (
                <button
                  key={choice}
                  type="button"
                  onClick={() => choose(choice)}
                  disabled={!!result}
                  aria-pressed={picked}
                  className={`flex px-4 text-left font-bold ${result ? "items-center justify-center py-3" : "flex-col justify-between gap-4 py-4"} ${tone}`}
                >
                  {!result && <ModuleArt name={choice === "ai" ? 8 : 6} className="unit-art h-14 w-14 sm:h-16 sm:w-16" />}
                  <span>
                    <span className="block text-xl font-extrabold">
                      {result && isAnswer && <span aria-hidden>✓ </span>}
                      {label}
                    </span>
                    {!result && (
                      <span className="mt-0.5 block text-sm leading-snug font-medium text-muted">
                        {choice === "ai" ? "It learned from examples" : "It follows fixed rules"}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {result ? (
            <div className="animate-pop mt-4 space-y-2" role="status">
              <p className={`font-extrabold ${result.correct ? "text-success" : "text-warn"}`}>{result.headline}</p>
              <p className="leading-relaxed">{result.explanation}</p>
              <button type="button" onClick={() => setAt(at + 1)} className="btn-primary mt-2 w-full px-6 py-2.5 sm:w-auto">
                {at + 1 < CARDS.length ? "Next card" : "See how you did"}
              </button>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
