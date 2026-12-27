"use client";

// "Review the lesson" button for activity screens. Opens the module's lesson in a pop-up
// panel, so students can reread it without losing their progress in the activity.

import { useRef } from "react";
import type { LessonStep } from "@/core/lesson/types";
import { useStepPicture } from "./StepExtras";

function Picture({ step }: { step: string }) {
  return useStepPicture(step);
}

export default function LessonReview({ steps }: { steps: readonly LessonStep[] }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        onClick={() => dialog.current?.showModal()}
        className="btn-secondary shrink-0 rounded-xl px-4 py-2 text-sm font-bold"
      >
        Review<span className="hidden sm:inline"> the lesson</span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="lesson-review-title"
        className="m-auto max-h-[85vh] w-[min(42rem,92vw)] rounded-3xl bg-[var(--page)] p-0 text-ink [scrollbar-color:var(--line-strong)_transparent] [scrollbar-width:thin] backdrop:bg-black/40"
        // Clicking the dark area outside the panel closes it.
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="sticky top-0 flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-4 sm:px-6">
          <h2 id="lesson-review-title" className="text-lg font-extrabold whitespace-nowrap sm:text-xl">
            Lesson review
          </h2>
          <button
            onClick={() => dialog.current?.close()}
            className="btn-primary rounded-xl px-4 py-2 text-sm font-bold whitespace-nowrap"
          >
            Back to activity
          </button>
        </div>
        <div className="space-y-10 px-4 py-6 sm:px-6">
          {steps.map((step) => (
            <section key={step.id} className="space-y-4">
              <h3 className="flex items-center gap-2 text-2xl font-bold">
                {step.title}
              </h3>
              {step.body.map((p) => (
                <p key={p} className="text-lg leading-relaxed">
                  {p}
                </p>
              ))}
              <Picture step={step.id} />
              {step.after?.map((p) => (
                <p key={p} className="text-lg leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </dialog>
    </>
  );
}
