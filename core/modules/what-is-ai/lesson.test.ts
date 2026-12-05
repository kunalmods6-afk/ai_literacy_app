import { describe, expect, it } from "vitest";
import { gradeCheck } from "./grading";
import { WHAT_IS_AI_LESSON, type QuickCheck } from "./lesson";

const sample: QuickCheck = {
  question: "Which is AI?",
  options: [
    { id: "a", text: "Toaster", correct: false, feedback: "No learning." },
    { id: "b", text: "Spam filter", correct: true, feedback: "Learns from emails." },
  ],
};

describe("gradeCheck", () => {
  it("marks the right option correct and returns its feedback", () => {
    expect(gradeCheck(sample, "b")).toMatchObject({ correct: true, feedback: "Learns from emails." });
  });

  it("marks a wrong option incorrect but still tells you the right one", () => {
    const result = gradeCheck(sample, "a");
    expect(result.correct).toBe(false);
    expect(result.feedback).toBe("No learning.");
    expect(result.correctOption.id).toBe("b");
  });

  it("throws on an option that doesn't exist (a content bug)", () => {
    expect(() => gradeCheck(sample, "zzz")).toThrow();
  });
});

describe("lesson content", () => {
  it("has unique step ids", () => {
    const ids = WHAT_IS_AI_LESSON.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(WHAT_IS_AI_LESSON.map((s) => [s.id, s] as const))(
    "step %s has exactly one correct answer, unique option ids, and feedback on every option",
    (_id, step) => {
      const opts = step.check.options;
      expect(opts.filter((o) => o.correct)).toHaveLength(1);
      expect(new Set(opts.map((o) => o.id)).size).toBe(opts.length);
      for (const o of opts) expect(o.feedback.length).toBeGreaterThan(0);
    },
  );

  it("guess percentages add up to 100", () => {
    for (const step of WHAT_IS_AI_LESSON) {
      if (step.visual?.kind !== "guesses") continue;
      const sum = step.visual.items.reduce((t, i) => t + i.percent, 0);
      expect(sum).toBe(100);
    }
  });
});
