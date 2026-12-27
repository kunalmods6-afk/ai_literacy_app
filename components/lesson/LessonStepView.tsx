"use client";

import { useId, useState } from "react";
import type { LessonStep, LessonVisual, QuickCheck } from "@/core/lesson/types";
import { gradeCheck, type CheckFeedback } from "@/core/lesson/grading";
import { ActionBar, Split } from "@/components/lesson/ActivityParts";
import { CheckOptions, ResultMessage, ResultText } from "@/components/lesson/CheckOptions";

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
    <>
      <Split className="animate-pop lg:min-h-[calc(100svh-22rem)] lg:items-center lg:gap-14">
        <div className="space-y-5">
          <h1 className="text-3xl sm:text-[2.5rem]">{step.title}</h1>
          <div className="space-y-4 text-lg leading-[1.7] lg:text-[1.1875rem]">
            {step.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {step.visual && <Visual visual={step.visual} />}
          {step.after && (
            <div className="space-y-4 text-lg leading-[1.7] lg:text-[1.1875rem]">
              {step.after.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          )}
          {onBack && (
            <button onClick={onBack} className="text-sm font-medium text-muted hover:text-ink">
              ‹ Previous step
            </button>
          )}
        </div>

        <div className="space-y-4">
          <section aria-labelledby={`${step.id}-q`} className="unit-panel rounded-3xl p-5 sm:p-8">
            <h2 id={`${step.id}-q`} className="text-xl sm:text-[1.375rem]">
              {step.check.question}
            </h2>
            <CheckOptions check={step.check} pickedId={pickedId} result={result} onPick={pick} />
            {!result && step.check.hint && <Hint text={step.check.hint} />}
          </section>
          {result && step.challenge && <ChallengeCard check={step.challenge} />}
        </div>
      </Split>

      {result && (
        <ActionBar right={result.correct} button={isLast ? lastLabel : "Continue"} onNext={onNext}>
          <ResultText result={result} />
        </ActionBar>
      )}
    </>
  );
}

/** "Need a hint?" link that opens a nudge written ahead of time. Doesn't affect anything else. */
export function Hint({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  if (open) {
    return (
      <p role="status" className="animate-pop mt-4 rounded-2xl bg-surface px-4 py-3">
        {text}
      </p>
    );
  }
  return (
    <button
      onClick={() => setOpen(true)}
      className="mt-2 py-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
    >
      Need a hint?
    </button>
  );
}

/** Optional harder question for fast finishers. Not scored and not saved. */
function ChallengeCard({ check }: { check: QuickCheck }) {
  const headingId = useId();
  const [open, setOpen] = useState(false);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [result, setResult] = useState<CheckFeedback | null>(null);

  if (!open) {
    return (
      <div className="animate-pop flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-surface p-5">
        <div>
          <p className="text-sm font-medium text-primary">Bonus challenge</p>
          <p>Want a harder one? It&apos;s optional and doesn&apos;t change your score.</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-secondary rounded-2xl px-5 py-2.5 font-black">
          Try it
        </button>
      </div>
    );
  }

  return (
    <section aria-labelledby={headingId} className="animate-pop rounded-3xl bg-surface p-5 sm:p-6">
      <p className="text-sm font-medium text-primary">Bonus challenge</p>
      <h2 id={headingId} className="mt-1 text-xl font-bold">
        {check.question}
      </h2>
      {!result && check.hint && <Hint text={check.hint} />}
      <CheckOptions
        check={check}
        pickedId={pickedId}
        result={result}
        onPick={(id) => {
          if (result) return;
          setPickedId(id);
          setResult(gradeCheck(check, id));
        }}
      />
      {result && <ResultMessage result={result} />}
    </section>
  );
}

export function Visual({ visual }: { visual: LessonVisual }) {
  if (visual.kind === "compare") {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {visual.items.map((item, i) => (
          <div
            key={item.title}
            className={`rounded-3xl p-5 ${i === visual.items.length - 1 ? "unit-panel" : "bg-surface"}`}
          >
            <div className="text-3xl" aria-hidden>
              {item.emoji}
            </div>
            <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
            <p className="mt-1">{item.text}</p>
          </div>
        ))}
      </div>
    );
  }

  if (visual.kind === "chips") {
    return (
      <ul className="grid gap-3 sm:grid-cols-2">
        {visual.items.map((item) => (
          <li key={item.label} className="flex items-center gap-3 rounded-2xl bg-surface px-4 py-3">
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
    <figure className="rounded-3xl bg-surface p-5 sm:p-6">
      {visual.caption && <figcaption className="mb-4 font-semibold">{visual.caption}</figcaption>}
      <ul className="space-y-3">
        {visual.items.map((item, i) => (
          <li key={item.label} className="grid grid-cols-[6.5rem_1fr_2.75rem] items-center gap-3">
            <span className="text-[0.9375rem] leading-tight font-medium">{item.label}</span>
            <span className="h-5 overflow-hidden rounded-full bg-fill">
              <span
                className={`block h-5 rounded-full ${i === 0 ? "bg-[var(--unit,var(--primary))]" : "bg-[color-mix(in_srgb,var(--unit,var(--primary))_45%,var(--surface))]"}`}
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
