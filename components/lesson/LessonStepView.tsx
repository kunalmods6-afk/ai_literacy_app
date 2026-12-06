"use client";

import { useState } from "react";
import type { LessonStep, LessonVisual } from "@/core/lesson/types";
import { gradeCheck, type CheckFeedback } from "@/core/lesson/grading";

interface Props {
  step: LessonStep;
  isLast: boolean;
  /** Button text on the last step, e.g. "Start the sorting game". */
  lastLabel: string;
  onBack?: () => void;
  onNext: () => void;
}

export default function LessonStepView({ step, isLast, lastLabel, onBack, onNext }: Props) {
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [result, setResult] = useState<CheckFeedback | null>(null);

  function pick(optionId: string) {
    if (result) return;
    setPickedId(optionId);
    setResult(gradeCheck(step.check, optionId));
  }

  return (
    <div className="animate-pop space-y-6">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-2xl" aria-hidden>
          {step.emoji}
        </span>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{step.title}</h1>
      </div>

      <div className="space-y-3 text-lg leading-relaxed">
        {step.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {step.visual && <Visual visual={step.visual} />}

      {step.after && (
        <div className="space-y-3 text-lg leading-relaxed">
          {step.after.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      )}

      <section aria-labelledby={`${step.id}-q`} className="rounded-3xl border-2 border-line bg-surface p-5 sm:p-6">
        <p className="text-sm font-extrabold tracking-wider text-primary uppercase">Quick check</p>
        <h2 id={`${step.id}-q`} className="mt-1 text-xl font-bold">
          {step.check.question}
        </h2>

        <div className="mt-4 grid gap-3">
          {step.check.options.map((o) => {
            const isPicked = o.id === pickedId;
            const showAsRight = result && o.correct;
            const showAsWrong = result && isPicked && !o.correct;
            // Chunky answer buttons: a solid "edge" underneath, colored by the result.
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
                onClick={() => pick(o.id)}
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

        {result && (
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
        )}
      </section>

      <div className="flex gap-3">
        {onBack && (
          <button onClick={onBack} className="btn-secondary rounded-2xl px-6 py-3.5 font-bold">
            Back
          </button>
        )}
        <button
          onClick={onNext}
          disabled={!result}
          className={`${result ? "btn-success" : "btn-primary"} flex-1 rounded-2xl py-3.5 text-lg font-black disabled:cursor-not-allowed disabled:opacity-40`}
        >
          {!result ? "Answer to continue" : isLast ? lastLabel : "Continue"}
        </button>
      </div>
    </div>
  );
}

export function Visual({ visual }: { visual: LessonVisual }) {
  if (visual.kind === "compare") {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {visual.items.map((item, i) => (
          <div
            key={item.title}
            className={`rounded-3xl border-2 p-5 ${i === visual.items.length - 1 ? "border-primary bg-primary-soft" : "border-line bg-surface"}`}
          >
            <div className="text-3xl" aria-hidden>
              {item.emoji}
            </div>
            <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
            <p className="mt-1 text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    );
  }

  if (visual.kind === "chips") {
    return (
      <ul className="grid gap-3 sm:grid-cols-2">
        {visual.items.map((item) => (
          <li key={item.label} className="flex items-center gap-3 rounded-2xl border-2 border-line bg-surface px-4 py-3">
            <span className="text-2xl" aria-hidden>
              {item.emoji}
            </span>
            <span>
              <span className="block font-bold">{item.label}</span>
              {item.detail && <span className="block text-sm text-muted">{item.detail}</span>}
            </span>
          </li>
        ))}
      </ul>
    );
  }

  // guesses: a confidence bar chart
  return (
    <figure className="rounded-3xl border-2 border-line bg-surface p-5">
      <figcaption className="font-semibold">{visual.caption}</figcaption>
      <ul className="mt-4 space-y-3">
        {visual.items.map((item, i) => (
          <li key={item.label} className="grid grid-cols-[4rem_1fr_3rem] items-center gap-3">
            <span className="font-bold">{item.label}</span>
            <span className="h-4 rounded-full bg-line">
              <span
                className={`block h-4 rounded-full ${i === 0 ? "bg-primary" : "bg-muted"}`}
                style={{ width: `${item.percent}%` }}
              />
            </span>
            <span className="text-right font-semibold tabular-nums">{item.percent}%</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
