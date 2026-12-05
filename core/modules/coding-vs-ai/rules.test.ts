import { describe, expect, it } from "vitest";
import { CODING_VS_AI_LESSON } from "./lesson";
import { ANIMALS, allPossibleRules, applyRule, describeRule, runRule, type Animal } from "./rules";

const sphynx = ANIMALS.find((a) => a.id === "sphynx") as Animal;
const husky = ANIMALS.find((a) => a.id === "husky") as Animal;

describe("applyRule", () => {
  it("gives the 'then' label when every feature matches", () => {
    expect(applyRule({ features: ["pointy-ears"], then: "cat" }, husky)).toBe("cat");
  });

  it("gives the other label when any feature doesn't match", () => {
    expect(applyRule({ features: ["pointy-ears", "fluffy"], then: "cat" }, sphynx)).toBe("dog");
  });

  it("refuses an empty rule", () => {
    expect(() => applyRule({ features: [], then: "cat" }, husky)).toThrow();
  });
});

describe("runRule", () => {
  it("counts correct sorts", () => {
    const run = runRule({ features: ["pointy-ears"], then: "cat" });
    expect(run.total).toBe(ANIMALS.length);
    expect(run.correct).toBe(run.results.filter((r) => r.correct).length);
  });
});

describe("describeRule", () => {
  it("writes the rule like code", () => {
    expect(describeRule({ features: ["small", "fluffy"], then: "cat" })).toBe(
      "IF it is small AND is fluffy → CAT, otherwise → DOG",
    );
  });
});

describe("the lesson this activity teaches", () => {
  it("every possible rule gets at least one animal wrong", () => {
    for (const rule of allPossibleRules()) {
      expect(runRule(rule).correct, describeRule(rule)).toBeLessThan(ANIMALS.length);
    }
  });

  it("covers all 1- and 2-feature rules for both labels", () => {
    // 4 single features + 6 pairs = 10 combos, each with "cat" or "dog" = 20 rules
    expect(allPossibleRules()).toHaveLength(20);
  });

  it("has the same number of cats and dogs, so guessing one label scores only half", () => {
    expect(ANIMALS.filter((a) => a.label === "cat")).toHaveLength(ANIMALS.length / 2);
  });
});

describe("Lesson 4 lesson content", () => {
  it.each(CODING_VS_AI_LESSON.map((s) => [s.id, s] as const))("%s has exactly one correct answer", (_id, step) => {
    expect(step.check.options.filter((o) => o.correct)).toHaveLength(1);
  });
});
