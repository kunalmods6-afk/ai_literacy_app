// Small helpers that make lesson content files shorter to write and easier to read.
// They only build plain data. The content tests (catalog.test.ts) check the result.

import type { LessonStep, QuickCheck } from "../lesson/types";
import type { ChoiceRound, ScenarioActivity } from "./types";

type Answer = [text: string, feedback: string];

const IDS = "abcdefgh";

/** A quick check: the right answer first, then the wrong ones. Screens shuffle the order. */
export function check(question: string, hint: string, right: Answer, ...wrong: Answer[]): QuickCheck {
  const options = [right, ...wrong].map(([text, feedback], i) => ({
    id: IDS[i],
    text,
    feedback,
    correct: i === 0,
  }));
  return { question, hint, options };
}

/** One "learn + quick check" step. */
export function step(
  id: string,
  emoji: string,
  title: string,
  body: string[],
  quickCheck: QuickCheck,
  extra: { after?: string[]; challenge?: QuickCheck } = {},
): LessonStep {
  return { id, emoji, title, body, check: quickCheck, ...extra };
}

/** One multiple-choice round for PREDICT activities and the questions after a simulator. `picture` names a picture in core/figures. */
export function round(id: string, emoji: string, setup: string, quickCheck: QuickCheck, picture?: string): ChoiceRound {
  return { id, emoji, setup, check: quickCheck, ...(picture ? { picture } : {}) };
}

type Scene = ScenarioActivity["scenes"][number];

/** One scenario scene: the best choice first, then the others. Screens shuffle the order. */
export function scene(
  id: string,
  emoji: string,
  story: string,
  question: string,
  bestChoice: Answer,
  ...others: Answer[]
): Scene {
  return {
    id,
    emoji,
    story,
    question,
    choices: [bestChoice, ...others].map(([text, outcome], i) => ({ id: IDS[i], text, outcome, best: i === 0 })),
  };
}
