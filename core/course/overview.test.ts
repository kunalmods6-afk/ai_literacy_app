import { describe, expect, it } from "vitest";
import { MODULES } from "../modules/registry";
import { recordCompletion, type ProgressMap } from "../progress/progress";
import { BASICS_LESSONS } from "../modules/basics";
import { badgesFor, newlyEarned } from "./badges";
import { COURSE } from "./catalog";
import { courseOutline, courseShape } from "./outline";
import { checkToSuggest, courseStats, doneLessons, hasStarted, nextLesson } from "./overview";
import { lessonCounts, parseCourseProgress, recordLesson, type CourseProgress } from "./progress";
import { seededRandom } from "../lesson/shuffle";
import { lessonRounds, moduleCheckId, needsReview, passedCheck, pickPractice, scoreByLesson } from "./review";

const outline = courseOutline();
const none: ProgressMap = {};
/** Module 1 finished, with 3 of 4 points in every lesson. */
const allBasics = MODULES.reduce<ProgressMap>((p, m) => recordCompletion(p, m.id, 3, 4), {});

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
  });

  it("goes back to a lesson that was left halfway, unless it's finished now", () => {
    expect(nextLesson(outline, allBasics, {}, ["7.3", "2.4"])?.id).toBe("7.3");
    expect(nextLesson(outline, allBasics, { "7.3": [1, 2] }, ["7.3", "2.4"])?.id).toBe("2.4");
    expect(nextLesson(outline, allBasics, { "7.3": [1, 2] }, ["7.3"])?.id).toBe("2.1");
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

  it("counts a perfect Module 1 lesson like any other", () => {
    const first = recordCompletion(none, "what-is-ai", 8, 8);
    expect(courseStats(outline, first, {}).perfectLessons).toBe(1);
    expect(courseStats(outline, allBasics, {}).perfectLessons).toBe(0);
    expect(lessonCounts(first, { "2.1": [4, 4], "2.2": [1, 4], "2.q": [10, 10] })).toEqual({ lessons: 3, perfect: 2 });
  });
});

describe("module checks", () => {
  it("uses every learn-step question in the module, each labeled with its lesson", () => {
    for (const m of COURSE) {
      const rounds = lessonRounds(m.lessons);
      expect(rounds.length).toBe(m.lessons.reduce((n, l) => n + l.steps.length, 0));
      expect(new Set(rounds.map((r) => r.id)).size).toBe(rounds.length);
      expect(rounds[0].setup).toContain(`Lesson ${m.number}.1`);
    }
  });

  it("shows how each lesson went, in course order", () => {
    const rounds = lessonRounds(COURSE.find((m) => m.number === 7)!.lessons);
    const missed = [rounds[0].id, rounds.at(-1)!.id];
    const rows = scoreByLesson([...rounds].reverse(), missed);
    expect(rows.map((r) => r.lessonId)).toEqual(["7.1", "7.2", "7.3", "7.4", "7.5"]);
    expect(rows.reduce((n, r) => n + r.total, 0)).toBe(rounds.length);
    expect(rows.filter((r) => r.correct < r.total).map((r) => r.lessonId)).toEqual(["7.1", "7.5"]);
    expect(scoreByLesson(lessonRounds([...COURSE[8].lessons, ...COURSE[0].lessons]), []).map((r) => r.lessonId)[0]).toBe("2.1");
  });

  it("suggests another look below two thirds right", () => {
    expect([needsReview(1, 2), needsReview(1, 3), needsReview(0, 1)]).toEqual([true, true, true]);
    expect([needsReview(2, 3), needsReview(2, 2)]).toEqual([false, false]);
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

describe("new badges on finish screens", () => {
  const shape = courseShape();
  const badges = (basics: ProgressMap, course: CourseProgress, streak = 0) => badgesFor(shape, courseStats(shape, basics, course), streak);
  const ids = (a: ReturnType<typeof badges>, b: ReturnType<typeof badges>) => newlyEarned(a, b).map((x) => x.id);

  it("gives the same badges as the full outline, in about 2 KB", () => {
    const p = { ...allCourseDone(), "7.q": [10, 10] } as CourseProgress;
    expect(badges(allBasics, p, 3)).toEqual(badgesFor(outline, courseStats(outline, allBasics, p), 3));
    expect(JSON.stringify(shape).length).toBeLessThan(3000);
  });

  it("announces a first lesson, a perfect one, and nothing the second time", () => {
    const first = recordCompletion(none, "what-is-ai", 12, 12);
    expect(ids(badges(none, {}), badges(first, {}))).toEqual(["first-lesson", "perfect-1"]);
    expect(ids(badges(first, {}), badges(recordCompletion(first, "what-is-ai", 12, 12), {}))).toEqual([]);
  });

  it("announces a finished module, a passed check and a streak", () => {
    const m = COURSE[0];
    const almost = Object.fromEntries(m.lessons.slice(1).map((l) => [l.id, [1, 4]])) as CourseProgress;
    const whole = recordLesson(almost, m.lessons[0].id, 1, 4);
    expect(ids(badges(none, almost), badges(none, whole))).toEqual(["module-1"]);
    expect(ids(badges(none, whole), badges(none, recordLesson(whole, "2.q", 7, 10)))).toEqual([]);
    expect(ids(badges(none, whole), badges(none, recordLesson(whole, "2.q", 8, 10)))).toEqual(["check-1"]);
    expect(ids(badges(none, {}, 2), badges(none, {}, 3))).toEqual(["streak-3"]);
  });

  it("announces every badge exactly once on the way through the whole course", () => {
    const seen: string[] = [];
    let basics = none;
    let course: CourseProgress = {};
    const step = (b: ProgressMap, c: CourseProgress) => {
      seen.push(...ids(badges(basics, course), badges(b, c)));
      [basics, course] = [b, c];
    };
    for (const m of MODULES) step(recordCompletion(basics, m.id, 4, 4), course);
    for (const m of COURSE) for (const id of [...m.lessons.map((l) => l.id), moduleCheckId(m.number)]) step(basics, recordLesson(course, id, 10, 10));
    for (let day = 1; day <= 7; day++) seen.push(...ids(badges(basics, course, day - 1), badges(basics, course, day)));
    expect([...seen].sort()).toEqual(badges(basics, course, 7).map((b) => b.id).sort());
  });
});

describe("unit practice", () => {
  const rounds = lessonRounds(COURSE.filter((m) => m.number >= 6 && m.number <= 10).flatMap((m) => m.lessons));

  it("opens up for a student who has only done Module 1", () => {
    const unit1 = lessonRounds([...BASICS_LESSONS, ...COURSE.filter((m) => m.number <= 5).flatMap((m) => m.lessons)]);
    const picked = pickPractice(unit1, doneLessons(recordCompletion(none, "what-is-ai", 5, 12), {}), 10, seededRandom(2));
    expect(picked.length).toBe(BASICS_LESSONS[0].steps.length);
    expect(new Set(picked.map((r) => r.lessonId))).toEqual(new Set(["1.1"]));
  });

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
