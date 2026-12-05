import { describe, expect, it } from "vitest";
import { parseProgress, recordCompletion } from "./progress";

const date = new Date("2026-12-05T12:00:00Z");

describe("recordCompletion", () => {
  it("marks a module complete", () => {
    const p = recordCompletion({}, "what-is-ai", 8, 10, date);
    expect(p["what-is-ai"]).toEqual({
      completed: true,
      bestScore: 8,
      total: 10,
      completedAt: date.toISOString(),
    });
  });

  it("keeps the best score when a module is redone", () => {
    const first = recordCompletion({}, "what-is-ai", 9, 10, date);
    const second = recordCompletion(first, "what-is-ai", 5, 10, date);
    expect(second["what-is-ai"]?.bestScore).toBe(9);
  });

  it("does not change the original object", () => {
    const original = {};
    recordCompletion(original, "what-is-ai", 8, 10, date);
    expect(original).toEqual({});
  });
});

describe("parseProgress", () => {
  it("returns empty progress for nothing saved", () => {
    expect(parseProgress(null)).toEqual({});
  });

  it("returns empty progress for broken text", () => {
    expect(parseProgress("{not json")).toEqual({});
  });

  it("reads back what recordCompletion made", () => {
    const p = recordCompletion({}, "what-is-ai", 8, 10, date);
    expect(parseProgress(JSON.stringify(p))).toEqual(p);
  });

  it("drops unknown modules and badly shaped entries", () => {
    const raw = JSON.stringify({
      "made-up-module": { completed: true, bestScore: 1, total: 1, completedAt: "x" },
      "what-is-ai": { completed: "yes" },
    });
    expect(parseProgress(raw)).toEqual({});
  });
});
