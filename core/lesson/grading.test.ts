import { describe, expect, it } from "vitest";
import { gradeCheck } from "./grading";
import type { QuickCheck } from "./types";

const sample: QuickCheck = {
  question: "Which is AI?",
  options: [
    { id: "a", text: "Toaster", correct: false, feedback: "No learning." },
    { id: "b", text: "Spam filter", correct: true, feedback: "Learns from emails." },
  ],
};

describe("gradeCheck", () => {
  it("marks the right option correct and returns its feedback", () => {
    expect(gradeCheck(sample, "b")).toMatchObject({ correct: true, feedback: "Learns from emails." });
  });

  it("marks a wrong option incorrect but still tells you the right one", () => {
    const result = gradeCheck(sample, "a");
    expect(result.correct).toBe(false);
    expect(result.feedback).toBe("No learning.");
    expect(result.correctOption.id).toBe("b");
  });

  it("throws on an option that doesn't exist (a content bug)", () => {
    expect(() => gradeCheck(sample, "zzz")).toThrow();
  });
});
