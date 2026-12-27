"use client";

import { useId, useState } from "react";
import type { LessonStep, QuickCheck } from "@/core/lesson/types";
import { gradeCheck, type CheckFeedback } from "@/core/lesson/grading";
import { ActionBar, Split } from "@/components/lesson/ActivityParts";
import { CheckOptions, ResultMessage, ResultText } from "@/components/lesson/CheckOptions";
import Listen from "@/components/lesson/Listen";
import ReadingText from "@/components/lesson/ReadingText";
import { useStepPicture, useStepWords } from "@/components/lesson/StepExtras";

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
  const picture = useStepPicture(step.id);
  const words = useStepWords(step.id);

  function pick(optionId: string) {
    if (result) return;
    setPickedId(optionId);
    setResult(gradeCheck(step.check, optionId));
  }

  return (
    <>
      <Split className="animate-pop lg:min-h-[calc(100svh-22rem)] lg:items-center lg:gap-14">
        <div className="space-y-5" data-read-area>
          <div className="flex items-start justify-between gap-4">
            <h1 data-read className="text-3xl sm:text-[2.5rem]">
              {step.title}
            </h1>
            <Listen to="lesson" className="sm:mt-1" />
          </div>
          <ReadingText paragraphs={step.body} words={words} />
          {picture}
          {step.after && <ReadingText paragraphs={step.after} words={words} firstParagraph={step.body.length} />}
          {onBack && (
            <button onClick={onBack} className="text-sm font-medium text-muted hover:text-ink">
              ‹ Previous step
            </button>
          )}
        </div>

        <div className="space-y-4">
          <section aria-labelledby={`${step.id}-q`} data-read-area className="unit-panel rounded-3xl p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h2 id={`${step.id}-q`} data-read className="text-xl sm:mt-1 sm:text-[1.375rem]">
                {step.check.question}
              </h2>
              <Listen to="question" />
            </div>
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
      <p role="status" data-read className="animate-pop mt-4 rounded-2xl bg-surface px-4 py-3">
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
    <section aria-labelledby={headingId} data-read-area className="animate-pop rounded-3xl bg-surface p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-primary">Bonus challenge</p>
          <h2 id={headingId} data-read className="mt-1 text-xl font-bold">
            {check.question}
          </h2>
        </div>
        <Listen to="question" />
      </div>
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
