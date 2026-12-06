import { describe, expect, it } from "vitest";
import { BLOOM_LEVELS, CURRICULUM, highestBloom } from "./goals";
import { MODULES, type ModuleId } from "../modules/registry";
import type { LessonStep } from "../lesson/types";
import { WHAT_IS_AI_LESSON } from "../modules/what-is-ai/lesson";
import { REAL_WORLD_LESSON } from "../modules/ai-in-real-world/lesson";
import { PROS_CONS_LESSON } from "../modules/pros-vs-cons/lesson";
import { CODING_VS_AI_LESSON } from "../modules/coding-vs-ai/lesson";

const LESSONS: Record<ModuleId, readonly LessonStep[]> = {
  "what-is-ai": WHAT_IS_AI_LESSON,
  "ai-in-real-world": REAL_WORLD_LESSON,
  "pros-vs-cons": PROS_CONS_LESSON,
  "coding-vs-ai": CODING_VS_AI_LESSON,
};

describe("curriculum goals", () => {
  it("covers every lesson", () => {
    expect(Object.keys(CURRICULUM).sort()).toEqual(MODULES.map((m) => m.id).sort());
  });

  it.each(MODULES.map((m) => m.id))("%s: every goal has evidence that really exists", (id) => {
    const steps = LESSONS[id];
    for (const goal of CURRICULUM[id].goals) {
      expect(goal.evidence.length).toBeGreaterThan(0);
      for (const e of goal.evidence) {
        if (e.kind === "activity") continue;
        const step = steps.find((s) => s.id === e.stepId);
        expect(step, `${id}: no step "${e.stepId}"`).toBeDefined();
        if (e.kind === "challenge") expect(step?.challenge, `${id}: "${e.stepId}" has no challenge`).toBeDefined();
      }
    }
  });

  it.each(MODULES.map((m) => m.id))("%s: reaches at least the 'apply' level of Bloom's", (id) => {
    expect(BLOOM_LEVELS.indexOf(highestBloom(id))).toBeGreaterThanOrEqual(BLOOM_LEVELS.indexOf("apply"));
  });

  it("marks every standard as needing verification", () => {
    for (const c of Object.values(CURRICULUM)) for (const s of c.standards) expect(s.verify).toBe(true);
  });
});

describe("hints and challenges", () => {
  const all = Object.entries(LESSONS).flatMap(([id, steps]) => steps.map((s) => [id, s.id, s] as const));

  it.each(all)("%s / %s has a hint", (_id, _step, step) => {
    expect(step.check.hint?.length).toBeGreaterThan(0);
  });

  it.each(all.filter(([, , s]) => s.challenge))("%s / %s challenge is well-formed", (_id, _step, step) => {
    const c = step.challenge!;
    expect(c.options.filter((o) => o.correct)).toHaveLength(1);
    expect(new Set(c.options.map((o) => o.id)).size).toBe(c.options.length);
    for (const o of c.options) expect(o.feedback.length).toBeGreaterThan(0);
  });

  it("gives every lesson one bonus challenge", () => {
    for (const steps of Object.values(LESSONS)) expect(steps.filter((s) => s.challenge)).toHaveLength(1);
  });
});
