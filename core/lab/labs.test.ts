import { describe, expect, test } from "vitest";
import { getLesson } from "../course/catalog";
import { LABS, parseLabProgress, recordChallenge } from "./labs";

describe("the labs", () => {
  test.each(LABS)("$title has 3 challenges and a real lesson", (lab) => {
    expect(new Set(lab.challenges.map((c) => c.id)).size).toBe(3);
    const [m, l] = lab.lesson.split(".").map(Number);
    expect(getLesson(m, l)).toBeDefined();
  });
  test("remembers finished challenges once each", () => {
    const once = recordChallenge({}, "draw", "tested");
    expect(once).toEqual({ draw: ["tested"] });
    expect(recordChallenge(once, "draw", "tested")).toBe(once);
  });
  test("ignores saved text that doesn't look right", () => {
    expect(parseLabProgress(null)).toEqual({});
    expect(parseLabProgress("nope")).toEqual({});
    expect(parseLabProgress('{"draw":["tested","hacked"],"other":["x"],"maze":5}')).toEqual({ draw: ["tested"] });
  });
});
