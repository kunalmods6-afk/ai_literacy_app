// Shared shapes for the short "learn + quick check" steps used in every module.
// Plain data types: no React, so a future mobile app can reuse them.

export interface CheckOption {
  id: string;
  text: string;
  correct: boolean;
  /** Shown after the student picks this option. Explain WHY, not just right/wrong. */
  feedback: string;
}

export interface QuickCheck {
  question: string;
  options: CheckOption[];
  /** Optional nudge for students who are stuck ("Need a hint?"). Points the way, never gives the answer. */
  hint?: string;
}

export interface LessonStep {
  id: string;
  emoji: string;
  title: string;
  /** Paragraphs shown before the picture (core/figures has one for every step). Keep each one short. */
  body: string[];
  /** Paragraphs shown after the picture (optional). */
  after?: string[];
  check: QuickCheck;
  /** Optional harder bonus question for fast finishers, shown after the main check. Not scored or saved. */
  challenge?: QuickCheck;
}
