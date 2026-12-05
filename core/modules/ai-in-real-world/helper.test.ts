import { describe, expect, it } from "vitest";
import { DATA_OPTIONS, JOBS, PROBLEMS, evaluateHelper } from "./helper";

describe("evaluateHelper", () => {
  it("gives 3 stars to a sensible design", () => {
    const review = evaluateHelper({
      problemId: "lunch",
      jobId: "predict",
      dataIds: ["line-times"],
      riskIds: ["wrong"],
    });
    expect(review.stars).toBe(3);
    expect(review.job.kind).toBe("good");
    expect(review.data.every((n) => n.kind === "good")).toBe(true);
  });

  it("warns about private data the helper doesn't need, and takes away the data star", () => {
    const review = evaluateHelper({
      problemId: "lunch",
      jobId: "predict",
      dataIds: ["line-times", "location"],
      riskIds: ["wrong"],
    });
    expect(review.data.some((n) => n.kind === "warning" && n.text.includes("privacy"))).toBe(true);
    expect(review.stars).toBe(2);
  });

  it("warns about private data even when it's useful, but keeps the data star", () => {
    const review = evaluateHelper({
      problemId: "studying",
      jobId: "create",
      dataIds: ["class-notes", "grades"],
      riskIds: ["over-rely"],
    });
    expect(review.data.some((n) => n.kind === "warning")).toBe(true);
    expect(review.stars).toBe(3);
  });

  it("gives a tip when none of the data helps", () => {
    const review = evaluateHelper({ problemId: "lost", jobId: "recognize", dataIds: ["line-times"], riskIds: ["wrong"] });
    expect(review.data.some((n) => n.text.includes("None of this data"))).toBe(true);
    expect(review.stars).toBe(2);
  });

  it("treats 'nothing could go wrong' as a warning and no risk star", () => {
    const review = evaluateHelper({ problemId: "lunch", jobId: "predict", dataIds: ["line-times"], riskIds: ["nothing"] });
    expect(review.risks[0].kind).toBe("warning");
    expect(review.stars).toBe(2);
  });

  it("gives a tip for a job that doesn't fit", () => {
    const review = evaluateHelper({ problemId: "lost", jobId: "create", dataIds: ["item-photos"], riskIds: ["wrong"] });
    expect(review.job.kind).toBe("tip");
    expect(review.stars).toBe(2);
  });
});

describe("helper content", () => {
  it("gives feedback for every job on every problem, with at least one good fit", () => {
    for (const p of PROBLEMS) {
      for (const j of JOBS) expect(p.jobs[j.id].text.length).toBeGreaterThan(0);
      expect(Object.values(p.jobs).some((j) => j.good)).toBe(true);
    }
  });

  it("has at least one useful, non-private data option for every problem", () => {
    for (const p of PROBLEMS) {
      expect(DATA_OPTIONS.some((d) => !d.private && d.usefulFor.includes(p.id))).toBe(true);
    }
  });
});
