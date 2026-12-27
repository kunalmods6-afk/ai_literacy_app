import { describe, expect, it } from "vitest";
import { COURSE, UNITS, estimateMinutes, getLesson, nextLessonAfter, lessonCount } from "./catalog";
import { validateModule } from "./validate";

describe("course catalog", () => {
  it("lists modules 2-30 in order with no gaps", () => {
    COURSE.forEach((m, i) => expect(m.number).toBe(i + 2));
  });

  it("puts every module in exactly one unit", () => {
    const all = UNITS.flatMap((u) => u.modules);
    expect(new Set(all).size).toBe(all.length);
    expect(all).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
  });

  for (const m of COURSE) {
    it(`Module ${m.number} (${m.title}) has no content mistakes`, () => {
      expect(validateModule(m)).toEqual([]);
    });
  }

  it("has unique lesson ids across the whole course", () => {
    const ids = COURSE.flatMap((m) => m.lessons.map((l) => l.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("finds lessons and the next lesson", () => {
    expect(getLesson(2, 1)?.id).toBe("2.1");
    expect(getLesson(2, 99)).toBeUndefined();
    expect(nextLessonAfter(2, 1)?.lesson).toBe(2);
    const last = COURSE[COURSE.length - 1];
    expect(nextLessonAfter(last.number, last.lessons.length)).toBeNull();
    expect(lessonCount()).toBeGreaterThan(4);
  });

  it("keeps all course progress small enough for the account row", () => {
    const progress: Record<string, [number, number]> = {};
    for (const m of COURSE) for (const l of m.lessons) progress[l.id] = [99, 99];
    // The whole saved_data row must stay under 20,000 bytes; leave most of it for everything else.
    expect(JSON.stringify(progress).length).toBeLessThan(5000);
  });
});

describe("estimateMinutes", () => {
  it("gives every lesson 4 to 12 minutes", () => {
    for (const m of COURSE) for (const l of m.lessons) {
      const n = estimateMinutes(l);
      expect(n, l.id).toBeGreaterThanOrEqual(4);
      expect(n, l.id).toBeLessThanOrEqual(12);
    }
  });
});
