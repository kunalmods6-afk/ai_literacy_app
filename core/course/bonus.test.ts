import { describe, expect, it } from "vitest";
import { getLesson } from "./catalog";
import { BONUS } from "./bonus";

describe("bonus challenges", () => {
  it.each(Object.entries(BONUS))("%s is attached to a real lesson and has one right answer", (id, q) => {
    const [m, l] = id.split(".").map(Number);
    const lesson = getLesson(m, l);
    expect(lesson).toBeDefined();
    expect(lesson!.steps.at(-1)?.challenge).toBe(q);
    expect(q.options.filter((o) => o.correct)).toHaveLength(1);
    for (const o of q.options) expect(o.feedback.length).toBeGreaterThan(0);
  });

  it("has one bonus in every module", () => {
    const modules = new Set(Object.keys(BONUS).map((id) => id.split(".")[0]));
    expect(modules.size).toBe(29);
  });
});
