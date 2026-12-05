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
}
