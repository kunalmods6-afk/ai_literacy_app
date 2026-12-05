import { describe, expect, it } from "vitest";
import { WHAT_IS_AI_CARDS, type SortCard } from "./cards";
import { gradeCard, summarize } from "./grading";

const calculator = WHAT_IS_AI_CARDS.find((c) => c.id === "calculator") as SortCard;
const netflix = WHAT_IS_AI_CARDS.find((c) => c.id === "netflix") as SortCard;

describe("gradeCard", () => {
  it("marks a right answer as correct", () => {
    const result = gradeCard(calculator, "not-ai");
    expect(result.correct).toBe(true);
    expect(result.headline).toContain("Yes");
  });

  it("marks a wrong answer as incorrect and names the right answer", () => {
    const result = gradeCard(netflix, "not-ai");
    expect(result.correct).toBe(false);
    expect(result.headline).toContain("AI");
  });

  it("always includes the card's explanation", () => {
    expect(gradeCard(netflix, "ai").explanation).toBe(netflix.explanation);
    expect(gradeCard(netflix, "not-ai").explanation).toBe(netflix.explanation);
  });
});

describe("summarize", () => {
  it("counts correct answers", () => {
    const feedback = [gradeCard(calculator, "not-ai"), gradeCard(netflix, "not-ai")];
    expect(summarize(feedback)).toMatchObject({ correct: 1, total: 2 });
  });

  it("handles no answers without crashing", () => {
    expect(summarize([])).toMatchObject({ correct: 0, total: 0 });
  });

  it("gives a perfect-score message when everything is right", () => {
    const feedback = WHAT_IS_AI_CARDS.map((c) => gradeCard(c, c.answer));
    expect(summarize(feedback).message).toContain("Perfect");
  });
});

describe("card content", () => {
  it("has unique ids", () => {
    const ids = WHAT_IS_AI_CARDS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has a mix of AI and not-AI cards", () => {
    const aiCount = WHAT_IS_AI_CARDS.filter((c) => c.answer === "ai").length;
    expect(aiCount).toBeGreaterThan(0);
    expect(aiCount).toBeLessThan(WHAT_IS_AI_CARDS.length);
  });
});
