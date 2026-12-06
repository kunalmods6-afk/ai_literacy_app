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

/** Optional example shown under the text. */
export type LessonVisual =
  | { kind: "compare"; items: { emoji: string; title: string; text: string }[] }
  | { kind: "chips"; items: { emoji: string; label: string; detail?: string }[] }
  | { kind: "guesses"; caption: string; items: { label: string; percent: number }[] };

export interface LessonStep {
  id: string;
  emoji: string;
  title: string;
  /** Paragraphs shown before the visual. Keep each one short. */
  body: string[];
  visual?: LessonVisual;
  /** Paragraphs shown after the visual (optional). */
  after?: string[];
  check: QuickCheck;
  /** Optional harder bonus question for fast finishers, shown after the main check. Not scored or saved. */
  challenge?: QuickCheck;
}
