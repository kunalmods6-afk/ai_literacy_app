// Guards against "just pick the longest answer". Long, careful right answers next to short, silly
// wrong ones let students pass without thinking, so right and wrong answers must be similar lengths.

import { describe, expect, test } from "vitest";
import { REAL_WORLD_LESSON } from "../modules/ai-in-real-world/lesson";
import { CODING_VS_AI_LESSON } from "../modules/coding-vs-ai/lesson";
import { PROS_CONS_LESSON } from "../modules/pros-vs-cons/lesson";
import { WHAT_IS_AI_LESSON } from "../modules/what-is-ai/lesson";
import { AI_BASICS_QUIZ } from "../quiz/aiBasicsQuiz";
import { DAILY_CHALLENGES } from "../daily/challenges";
import { COURSE } from "./catalog";

interface Option {
  text: string;
  correct?: boolean;
  best?: boolean;
  feedback?: string;
  outcome?: string;
}
interface Question {
  question: string;
  right: number;
  longestWrong: number;
  why: string;
}

/** Finds every multiple-choice question inside some content. */
function questionsIn(value: unknown, found: Question[] = []): Question[] {
  if (typeof value !== "object" || value === null) return found;
  const v = value as { question?: unknown; options?: Option[]; choices?: Option[] };
  const options = v.options ?? v.choices;
  if (typeof v.question === "string" && Array.isArray(options) && options.every((o) => typeof o.text === "string")) {
    const right = options.filter((o) => o.correct || o.best);
    const wrong = options.filter((o) => !o.correct && !o.best);
    if (right.length === 1 && wrong.length > 0) {
      found.push({
        question: v.question,
        right: right[0].text.length,
        longestWrong: Math.max(...wrong.map((o) => o.text.length)),
        why: right[0].feedback ?? right[0].outcome ?? "",
      });
    }
  }
  Object.values(value).forEach((child) => questionsIn(child, found));
  return found;
}

describe.each([
  ["the course", COURSE],
  ["the daily challenges", DAILY_CHALLENGES],
  ["the first four lessons", [WHAT_IS_AI_LESSON, REAL_WORLD_LESSON, PROS_CONS_LESSON, CODING_VS_AI_LESSON]],
  ["the AI Basics quiz", AI_BASICS_QUIZ],
])("answer lengths in %s", (_, content) => {
  const questions = questionsIn(content);

  test("the right answer usually isn't the longest", () => {
    expect(questions.length).toBeGreaterThan(0);
    const longest = questions.filter((q) => q.right > q.longestWrong).length;
    expect(longest / questions.length).toBeLessThan(0.55);
  });

  test("no right answer sticks out as much longer", () => {
    const obvious = questions.filter((q) => q.right > q.longestWrong * 1.6 + 12).map((q) => q.question);
    expect(obvious).toEqual([]);
  });

  test("every right answer explains why, not just \"Right.\"", () => {
    const bare = questions.filter((q) => q.why.length < 15).map((q) => q.question);
    expect(bare).toEqual([]);
  });
});
