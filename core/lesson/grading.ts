// Grades a lesson quick-check question. Shared by every module.

import type { CheckOption, QuickCheck } from "./types";

export interface CheckFeedback {
  correct: boolean;
  /** Explanation for the option the student picked. */
  feedback: string;
  /** The right answer, so the screen can highlight it after a wrong pick. */
  correctOption: CheckOption;
}

/** Grades a lesson quick-check. Throws if the option id doesn't exist (a bug in the content). */
export function gradeCheck(check: QuickCheck, optionId: string): CheckFeedback {
  const picked = check.options.find((o) => o.id === optionId);
  const correctOption = check.options.find((o) => o.correct);
  if (!picked) throw new Error(`Unknown option "${optionId}" for "${check.question}"`);
  if (!correctOption) throw new Error(`No correct option for "${check.question}"`);
  return { correct: picked.correct, feedback: picked.feedback, correctOption };
}
