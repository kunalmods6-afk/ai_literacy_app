import { describe, expect, it } from "vitest";
import { COMPANY_PAIRS, checkMatch, matchScore, shuffle } from "./matching";

describe("checkMatch", () => {
  it("accepts a company matched with its own use", () => {
    expect(checkMatch("netflix", "netflix").correct).toBe(true);
  });

  it("rejects a company matched with another company's use, and returns the real pair", () => {
    const result = checkMatch("netflix", "gmail");
    expect(result.correct).toBe(false);
    expect(result.pair.id).toBe("netflix");
  });

  it("throws on an unknown company (a content bug)", () => {
    expect(() => checkMatch("myspace", "netflix")).toThrow();
  });
});

describe("shuffle", () => {
  it("keeps every item and doesn't change the original", () => {
    const original = [1, 2, 3, 4, 5];
    const out = shuffle(original, () => 0.3);
    expect([...out].sort()).toEqual(original);
    expect(original).toEqual([1, 2, 3, 4, 5]);
  });

  it("gives the same order for the same random numbers", () => {
    expect(shuffle([1, 2, 3, 4], () => 0.7)).toEqual(shuffle([1, 2, 3, 4], () => 0.7));
  });
});

describe("matchScore", () => {
  it("counts first-try matches out of all pairs", () => {
    expect(matchScore(new Set(["netflix", "gmail"]))).toEqual({ correct: 2, total: COMPANY_PAIRS.length });
  });
});

describe("pair content", () => {
  it("has unique ids and unique uses", () => {
    expect(new Set(COMPANY_PAIRS.map((p) => p.id)).size).toBe(COMPANY_PAIRS.length);
    expect(new Set(COMPANY_PAIRS.map((p) => p.use)).size).toBe(COMPANY_PAIRS.length);
  });
});
