import { describe, expect, it } from "vitest";
import { AI_BASICS_QUIZ } from "./aiBasicsQuiz";
import { parseQuizResults, recordQuizResult, summarizeQuiz } from "./quiz";
import { COURSE_MODULES, MODULES } from "../modules/registry";

describe("AI Basics quiz content", () => {
  const qs = AI_BASICS_QUIZ.questions;

  it("has unique question ids", () => {
    expect(new Set(qs.map((q) => q.id)).size).toBe(qs.length);
  });

  it("has 3 questions for every lesson in the module", () => {
    for (const lesson of COURSE_MODULES[0].lessons) {
      expect(qs.filter((q) => q.lessonId === lesson.id)).toHaveLength(3);
    }
  });

  it.each(qs.map((q) => [q.id, q] as const))(
    "%s has one correct answer, unique option ids, and feedback on every option",
    (_id, q) => {
      expect(q.options.filter((o) => o.correct)).toHaveLength(1);
      expect(new Set(q.options.map((o) => o.id)).size).toBe(q.options.length);
      for (const o of q.options) expect(o.feedback.length).toBeGreaterThan(0);
    },
  );

  it("spreads the right answers across 1st, 2nd and 3rd place, so guessing 'always A' fails", () => {
    const counts = [0, 0, 0];
    for (const q of qs) counts[q.options.findIndex((o) => o.correct)] += 1;
    for (const c of counts) expect(c).toBeGreaterThanOrEqual(3);
  });
});

describe("summarizeQuiz", () => {
  const allRight = Object.fromEntries(
    AI_BASICS_QUIZ.questions.map((q) => [q.id, q.options.find((o) => o.correct)!.id]),
  );

  it("scores a perfect quiz with nothing to review", () => {
    const s = summarizeQuiz(AI_BASICS_QUIZ, allRight);
    expect(s).toMatchObject({ correct: 12, total: 12, toReview: [] });
    expect(s.byLesson.map((r) => r.lessonId)).toEqual(MODULES.map((m) => m.id));
  });

  it("counts unanswered questions as wrong", () => {
    expect(summarizeQuiz(AI_BASICS_QUIZ, {}).correct).toBe(0);
  });

  it("suggests reviewing a lesson with fewer than 2 of 3 right", () => {
    const answers = { ...allRight, "music-app": "random", "which-is-ai": "timer" }; // 1 of 3 on Lesson 1
    const s = summarizeQuiz(AI_BASICS_QUIZ, answers);
    expect(s.correct).toBe(10);
    expect(s.toReview).toEqual(["what-is-ai"]);
  });

  it("doesn't suggest review for 2 of 3 right", () => {
    const s = summarizeQuiz(AI_BASICS_QUIZ, { ...allRight, traffic: "homework" });
    expect(s.toReview).toEqual([]);
  });
});

describe("saved quiz results", () => {
  const now = new Date("2026-12-05T12:00:00Z");

  it("keeps the best score", () => {
    let r = recordQuizResult({}, "ai-basics", 9, 12, now);
    r = recordQuizResult(r, "ai-basics", 7, 12, now);
    expect(r["ai-basics"]).toEqual({ bestScore: 9, total: 12, completedAt: now.toISOString() });
  });

  it("drops broken or unknown saved data", () => {
    expect(parseQuizResults(null)).toEqual({});
    expect(parseQuizResults("not json")).toEqual({});
    expect(parseQuizResults(JSON.stringify({ "made-up": { bestScore: 1, total: 1, completedAt: "x" } }))).toEqual({});
    expect(parseQuizResults(JSON.stringify({ "ai-basics": { bestScore: "lots" } }))).toEqual({});
  });

  it("reads back what it saved", () => {
    const saved = recordQuizResult({}, "ai-basics", 11, 12, now);
    expect(parseQuizResults(JSON.stringify(saved))).toEqual(saved);
  });
});
