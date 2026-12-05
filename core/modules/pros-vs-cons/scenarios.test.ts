import { describe, expect, it } from "vitest";
import { PROS_CONS_LESSON } from "./lesson";
import { SCENARIOS, gradeScenario, scenarioScore, type Scenario } from "./scenarios";

const xray = SCENARIOS.find((s) => s.id === "xray") as Scenario;

describe("gradeScenario", () => {
  it("marks the right decision and best reason as correct", () => {
    const r = gradeScenario(xray, "human", "help-doctor");
    expect(r).toMatchObject({ decisionCorrect: true, reasonCorrect: true, answer: "human" });
  });

  it("grades the decision and the reason separately", () => {
    const r = gradeScenario(xray, "yes", "help-doctor");
    expect(r.decisionCorrect).toBe(false);
    expect(r.reasonCorrect).toBe(true);
  });

  it("returns the best reason so the screen can show it after a wrong pick", () => {
    expect(gradeScenario(xray, "no", "never-hospital").bestReason.id).toBe("help-doctor");
  });

  it("throws on a reason that doesn't belong to the scenario (a content bug)", () => {
    expect(() => gradeScenario(xray, "human", "movie-night")).toThrow();
  });
});

describe("scenarioScore", () => {
  it("gives one point for the decision and one for the reason", () => {
    const results = [gradeScenario(xray, "human", "help-doctor"), gradeScenario(xray, "yes", "better")];
    expect(scenarioScore(results)).toEqual({ correct: 2, total: 4 });
  });

  it("handles no answers", () => {
    expect(scenarioScore([])).toEqual({ correct: 0, total: 0 });
  });
});

describe("scenario content", () => {
  it("has unique ids", () => {
    expect(new Set(SCENARIOS.map((s) => s.id)).size).toBe(SCENARIOS.length);
  });

  it.each(SCENARIOS.map((s) => [s.id, s] as const))("%s has exactly one best reason", (_id, s) => {
    expect(s.reasons.filter((r) => r.best)).toHaveLength(1);
  });

  it("uses every decision at least twice, so students can't just pick one answer every time", () => {
    for (const d of ["yes", "human", "no"]) {
      expect(SCENARIOS.filter((s) => s.answer === d).length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("Module 3 lesson content", () => {
  it.each(PROS_CONS_LESSON.map((s) => [s.id, s] as const))("%s has exactly one correct answer", (_id, step) => {
    expect(step.check.options.filter((o) => o.correct)).toHaveLength(1);
  });
});
