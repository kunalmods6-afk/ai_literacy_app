import { describe, expect, it } from "vitest";
import { hashString, seededRandom, shuffle, shuffleFor } from "./shuffle";
import type { QuickCheck } from "./types";
import { WHAT_IS_AI_LESSON } from "../modules/what-is-ai/lesson";
import { REAL_WORLD_LESSON } from "../modules/ai-in-real-world/lesson";
import { PROS_CONS_LESSON } from "../modules/pros-vs-cons/lesson";
import { CODING_VS_AI_LESSON } from "../modules/coding-vs-ai/lesson";
import { AI_BASICS_QUIZ } from "../quiz/aiBasicsQuiz";
import { SCENARIOS } from "../modules/pros-vs-cons/scenarios";

describe("shuffle", () => {
  it("keeps every item exactly once", () => {
    const out = shuffle([1, 2, 3, 4, 5], seededRandom(42));
    expect([...out].sort()).toEqual([1, 2, 3, 4, 5]);
  });

  it("doesn't change the original list", () => {
    const original = [1, 2, 3];
    shuffle(original, seededRandom(1));
    expect(original).toEqual([1, 2, 3]);
  });
});

describe("shuffleFor", () => {
  it("gives the same order for the same key and seed, so options don't jump", () => {
    expect(shuffleFor(["a", "b", "c", "d"], "q1", 7)).toEqual(shuffleFor(["a", "b", "c", "d"], "q1", 7));
  });

  it("gives different orders for different seeds (new visit or retake)", () => {
    const orders = new Set(Array.from({ length: 20 }, (_, s) => shuffleFor(["a", "b", "c"], "q1", s).join("")));
    expect(orders.size).toBeGreaterThan(1);
  });

  it("hashes text to a whole number", () => {
    expect(Number.isInteger(hashString("hello"))).toBe(true);
    expect(hashString("hello")).not.toBe(hashString("hellp"));
  });
});

// Every multiple-choice question in the site, as "key + is each option right?".
const checks: QuickCheck[] = [
  ...[WHAT_IS_AI_LESSON, REAL_WORLD_LESSON, PROS_CONS_LESSON, CODING_VS_AI_LESSON].flatMap((steps) =>
    steps.flatMap((s) => (s.challenge ? [s.check, s.challenge] : [s.check])),
  ),
  ...AI_BASICS_QUIZ.questions,
];
const all = [
  ...checks.map((c) => ({ key: c.question, right: c.options.map((o) => o.correct) })),
  ...SCENARIOS.map((s) => ({ key: s.id, right: s.reasons.map((r) => r.best) })),
];

describe("right answers move around", () => {
  it.each(all.map((q) => [q.key, q] as const))("%s: the right answer shows up in every position", (_k, q) => {
    const seen = new Set<number>();
    for (let seed = 0; seed < 200; seed++) {
      seen.add(shuffleFor(q.right, q.key, seed).indexOf(true));
    }
    expect(seen.size).toBe(q.right.length);
  });

  it("isn't stuck in one spot across a whole visit", () => {
    for (const seed of [1, 99, 12345]) {
      const spots = new Set(all.map((q) => shuffleFor(q.right, q.key, seed).indexOf(true)));
      expect(spots.size).toBeGreaterThan(1);
    }
  });
});
