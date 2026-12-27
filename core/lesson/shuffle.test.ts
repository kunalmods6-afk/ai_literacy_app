import { describe, expect, it } from "vitest";
import { COURSE } from "../course/catalog";
import { hashString, seededRandom, shuffle, shuffleAnswers, shuffleFor } from "./shuffle";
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

// Each course activity made of questions, as its rounds of { question, answers }.
const activities = COURSE.flatMap((m) => m.lessons).flatMap((l) => {
  const a = l.activity;
  const rounds =
    a.kind === "predict" || a.kind === "sim"
      ? (a.kind === "sim" ? a.questions : a.rounds).map((r) => ({ q: r.check.question, answers: r.check.options.map((o) => ({ text: o.text, right: o.correct })) }))
      : a.kind === "scenario"
        ? a.scenes.map((s) => ({ q: s.question, answers: s.choices.map((c) => ({ text: c.text, right: c.best })) }))
        : [];
  return rounds.length > 2 ? [{ id: l.id, rounds }] : [];
});

describe("shuffleAnswers", () => {
  const yesNo = [{ text: "Yes" }, { text: "No" }];

  it("keeps the same answers in the same order from round to round", () => {
    for (let seed = 0; seed < 20; seed++) expect(shuffleAnswers("Flag it?", yesNo, seed)).toEqual(shuffleAnswers("Flag it?", [...yesNo].reverse(), seed));
  });

  it("covers plenty of activities", () => expect(activities.length).toBeGreaterThan(60));

  // Before Dec 27 the order came from the question alone, and in 10.5 the right answer was in the
  // same spot every single round. Some repeats are just luck (3 rounds of 2 answers: 1 visit in 4).
  it.each(activities.map((a) => [a.id, a.rounds] as const))("%s: always picking the same spot isn't a way to win", (_id, rounds) => {
    const visits = 400;
    let same = 0;
    for (let seed = 1; seed <= visits; seed++) {
      const spots = rounds.map((r) => shuffleAnswers(r.q, r.answers, seed * 7919).findIndex((a) => a.right));
      if (new Set(spots).size === 1) same++;
    }
    expect(same / visits).toBeLessThan(0.33);
  });
});
