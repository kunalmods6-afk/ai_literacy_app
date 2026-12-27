import { describe, expect, it } from "vitest";
import { ANIMALS, START_LINE, catRegion, clip, countRight, guess, learn } from "./boundary";

describe("home page classifier", () => {
  it("starts with room to improve", () => {
    expect(countRight(START_LINE)).toBeLessThan(ANIMALS.length - 3);
  });

  it("learns a much better line, but can't beat the chihuahua", () => {
    const last = learn(START_LINE).at(-1)!;
    expect(countRight(last)).toBe(ANIMALS.length - 1);
  });

  it("recovers even from a backwards line", () => {
    const backwards = { a: START_LINE.b, b: START_LINE.a };
    const last = learn(backwards).at(-1)!;
    expect(countRight(last)).toBeGreaterThanOrEqual(ANIMALS.length - 2);
  });

  it("keeps the same guesses when the line is clipped", () => {
    const clipped = clip(START_LINE, 0, 1);
    for (const p of ANIMALS) expect(guess(clipped, p)).toBe(guess(START_LINE, p));
  });

  it("shades the cat side", () => {
    const region = catRegion({ a: { x: 0.5, y: 1 }, b: { x: 0.5, y: 0 } });
    expect(Math.max(...region.map((p) => p.x))).toBeCloseTo(0.5);
    expect(Math.min(...region.map((p) => p.x))).toBe(0);
  });
});
