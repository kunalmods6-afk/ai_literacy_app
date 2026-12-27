import { describe, expect, it } from "vitest";
import type { ModuleId } from "../modules/registry";
import { badgesFor, milestonesCrossed } from "./badges";
import { COURSE } from "./catalog";
import { courseOutline } from "./outline";
import { checkToSuggest, courseStats, hasStarted, nextLesson } from "./overview";
import { parseCourseProgress, type CourseProgress } from "./progress";
import { seededRandom } from "../lesson/shuffle";
import { moduleCheckId, moduleCheckRounds, passedCheck, pickPractice, practiceRounds } from "./review";

const outline = courseOutline();
const none = new Set<ModuleId>();
const allBasics = new Set<ModuleId>(["what-is-ai", "ai-in-real-world", "pros-vs-cons", "coding-vs-ai"]);

function allCourseDone(): CourseProgress {
  const p: CourseProgress = {};
  for (const m of COURSE) for (const l of m.lessons) p[l.id] = [3, 3];
  return p;
}

describe("course outline", () => {
  it("lists all 149 lessons in order, Module 1 first", () => {
    expect(outline.lessons).toHaveLength(149);
    expect(outline.lessons[0]).toMatchObject({ id: "1.1", href: "/modules/what-is-ai" });
    expect(outline.lessons[4]).toMatchObject({ id: "2.1", href: "/course/2/1" });
    expect(outline.lessons.at(-1)?.id).toBe("30.5");
  });

  it("has 30 modules and 6 units", () => {
    expect(outline.modules.map((m) => m.number)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
    expect(outline.units).toHaveLength(6);
  });

  it("stays small enough to send to the browser", () => {
    expect(JSON.stringify(outline).length).toBeLessThan(40_000);
  });
});

describe("nextLesson and hasStarted", () => {
  it("starts at Lesson 1.1 for a new student", () => {
    expect(nextLesson(outline, none, {})?.id).toBe("1.1");
    expect(hasStarted(none, {})).toBe(false);
  });

  it("moves into Module 2 after Module 1, skipping finished lessons", () => {
    expect(nextLesson(outline, allBasics, { "2.1": [1, 2] })?.id).toBe("2.2");
    expect(hasStarted(allBasics, {})).toBe(true);
  });

  it("does not count a module check as starting", () => {
    expect(hasStarted(none, { "2.q": [5, 10] })).toBe(false);
  });

  it("returns null when everything is done", () => {
    expect(nextLesson(outline, allBasics, allCourseDone())).toBeNull();
  });
});

describe("courseStats", () => {
  it("counts finished modules and units", () => {
    const p: CourseProgress = {};
    for (const m of COURSE.filter((x) => x.number <= 5)) for (const l of m.lessons) p[l.id] = [2, 4];
    const s = courseStats(outline, allBasics, p);
    expect(s.modulesDone).toEqual([1, 2, 3, 4, 5]);
    expect(s.unitsDone).toEqual([1]);
    expect(s.lessonsDone).toBe(4 + 20);
    expect(s.perfectLessons).toBe(0);
  });

  it("counts perfect lessons and passed checks separately", () => {
    const s = courseStats(outline, none, { "2.1": [4, 4], "2.q": [8, 10], "3.q": [7, 10] });
    expect(s.perfectLessons).toBe(1);
    expect(s.checksPassed).toBe(1);
    expect(s.lessonsDone).toBe(1);
  });
});

describe("module checks", () => {
  it("uses every learn-step question in the module, each labeled with its lesson", () => {
    for (const m of COURSE) {
      const rounds = moduleCheckRounds(m);
      expect(rounds.length).toBe(m.lessons.reduce((n, l) => n + l.steps.length, 0));
      expect(new Set(rounds.map((r) => r.id)).size).toBe(rounds.length);
      expect(rounds[0].setup).toContain(`Lesson ${m.number}.1`);
    }
  });

  it("saves under an id that the progress reader accepts", () => {
    expect(moduleCheckId(7)).toBe("7.q");
    expect(parseCourseProgress(JSON.stringify({ "7.q": [8, 10], "7.x": [1, 1] }))).toEqual({ "7.q": [8, 10] });
  });

  it("passes at 80%", () => {
    expect(passedCheck(8, 10)).toBe(true);
    expect(passedCheck(7, 10)).toBe(false);
    expect(passedCheck(0, 0)).toBe(false);
  });
});

describe("badges", () => {
  it("has unique ids and nothing earned for a new student", () => {
    const b = badgesFor(outline, courseStats(outline, none, {}), 0);
    expect(new Set(b.map((x) => x.id)).size).toBe(b.length);
    expect(b.filter((x) => x.earned)).toEqual([]);
  });

  it("earns everything when the whole course is done perfectly", () => {
    const p = allCourseDone();
    for (const m of COURSE) p[moduleCheckId(m.number)] = [10, 10];
    const b = badgesFor(outline, courseStats(outline, allBasics, p), 7);
    expect(b.filter((x) => !x.earned).map((x) => x.id)).toEqual([]);
  });

  it("caps progress at the goal", () => {
    const b = badgesFor(outline, courseStats(outline, none, {}), 30);
    expect(b.find((x) => x.id === "streak-3")).toMatchObject({ have: 3, goal: 3, earned: true });
  });
});

describe("unit practice", () => {
  const rounds = practiceRounds(COURSE.filter((m) => m.number >= 6 && m.number <= 10));

  it("tags every question with a real lesson id", () => {
    const ids = new Set(COURSE.flatMap((m) => m.lessons.map((l) => l.id)));
    for (const r of rounds) expect(ids.has(r.lessonId), r.id).toBe(true);
  });

  it("only uses finished lessons and never repeats a question", () => {
    const picked = pickPractice(rounds, new Set(["6.1", "7.2"]), 10, seededRandom(3));
    expect(picked.length).toBeGreaterThan(0);
    expect(picked.every((r) => r.lessonId === "6.1" || r.lessonId === "7.2")).toBe(true);
    expect(new Set(picked.map((r) => r.id)).size).toBe(picked.length);
  });

  it("gives nothing when no lessons are finished", () => {
    expect(pickPractice(rounds, new Set(), 10, seededRandom(1))).toEqual([]);
  });

  it("caps at the count", () => {
    const all = new Set(rounds.map((r) => r.lessonId));
    expect(pickPractice(rounds, all, 10, seededRandom(1))).toHaveLength(10);
  });
});

describe("milestonesCrossed", () => {
  it("reports badges reached by this lesson only", () => {
    expect(milestonesCrossed({ lessons: 0, perfect: 0 }, { lessons: 1, perfect: 1 }).map((m) => m.id)).toEqual(["first-lesson", "perfect-1"]);
    expect(milestonesCrossed({ lessons: 9, perfect: 3 }, { lessons: 10, perfect: 3 }).map((m) => m.id)).toEqual(["lessons-10"]);
    expect(milestonesCrossed({ lessons: 10, perfect: 3 }, { lessons: 10, perfect: 3 })).toEqual([]);
  });
});

describe("checkToSuggest", () => {
  it("suggests the first finished module without a passed check", () => {
    const p: CourseProgress = {};
    for (const m of COURSE.filter((x) => x.number <= 3)) for (const l of m.lessons) p[l.id] = [1, 1];
    p["2.q"] = [9, 10];
    expect(checkToSuggest(courseStats(outline, allBasics, p), p)).toBe(3);
    p["3.q"] = [8, 10];
    expect(checkToSuggest(courseStats(outline, allBasics, p), p)).toBeNull();
  });
});
