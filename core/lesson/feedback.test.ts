import { describe, expect, it } from "vitest";
import { asSentence, withoutPraise } from "./feedback";

describe("withoutPraise", () => {
  it("drops a leading praise word", () => {
    expect(withoutPraise("Right. That's the only way to know.")).toBe("That's the only way to know.");
    expect(withoutPraise("Yes! it learned the pattern.")).toBe("It learned the pattern.");
    expect(withoutPraise("That's right, the test is hidden.")).toBe("The test is hidden.");
  });

  it("leaves other text alone", () => {
    expect(withoutPraise("Rightly or not, people trust it.")).toBe("Rightly or not, people trust it.");
    expect(withoutPraise("Good data matters.")).toBe("Good data matters.");
    expect(withoutPraise("Right.")).toBe("Right.");
  });
});

describe("asSentence", () => {
  it("adds a period only when one is missing", () => {
    expect(asSentence("A tiny square")).toBe("A tiny square.");
    expect(asSentence("No. Check first.")).toBe("No. Check first.");
    expect(asSentence('"Quiz me, please."')).toBe('"Quiz me, please."');
  });
});
