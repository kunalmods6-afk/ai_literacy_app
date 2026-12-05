import { describe, expect, it } from "vitest";
import { WHAT_IS_AI_LESSON } from "./lesson";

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
