import { describe, expect, it } from "vitest";
import { REAL_WORLD_LESSON } from "./lesson";

describe("Lesson 2 lesson content", () => {
  it.each(REAL_WORLD_LESSON.map((s) => [s.id, s] as const))(
    "step %s has exactly one correct answer and feedback on every option",
    (_id, step) => {
      expect(step.check.options.filter((o) => o.correct)).toHaveLength(1);
      for (const o of step.check.options) expect(o.feedback.length).toBeGreaterThan(0);
    },
  );
});
