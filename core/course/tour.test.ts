import { describe, expect, it } from "vitest";
import { getGame } from "../games/catalog";
import { getLab } from "../lab/labs";
import { MODULES } from "../modules/registry";
import { estimateMinutes, getLesson } from "./catalog";
import { courseOutline } from "./outline";
import { TOUR, isStopDone, stopAt, tourHref, tourStatus, type TourSaved } from "./tour";

const nothing: TourSaved = { lessonDone: () => false, games: {}, labs: {} };

describe("the one-hour tour", () => {
  it("links to real lessons, games and labs", () => {
    const lessons = courseOutline().lessons;
    for (const s of TOUR) {
      if (s.type === "lesson") expect(lessons.find((l) => l.id === s.id)?.href, s.id).toBe(s.href);
      else if (s.type === "game") expect(getGame(s.id) && `/games/${s.id}`, s.id).toBe(s.href);
      else expect(getLab(s.id) && `/lab/${s.id}`, s.id).toBe(s.href);
    }
  });

  it("really takes about an hour", () => {
    const total = TOUR.reduce((sum, s) => sum + s.minutes, 0);
    expect(total).toBeGreaterThanOrEqual(45);
    expect(total).toBeLessThanOrEqual(60);
    // Course lessons use the same estimate as everywhere else. (Module 1 has none.)
    for (const s of TOUR) {
      if (s.type !== "lesson" || s.id.startsWith("1.")) continue;
      const [m, l] = s.id.split(".").map(Number);
      expect(s.minutes, s.id).toBe(estimateMinutes(getLesson(m, l)!));
    }
    expect(MODULES[0].id).toBe("what-is-ai");
  });

  it("mixes lessons with things to play, and asks eight different questions", () => {
    expect(TOUR).toHaveLength(8);
    expect(new Set(TOUR.map((s) => s.question)).size).toBe(8);
    expect(TOUR.filter((s) => s.type !== "lesson").length).toBeGreaterThanOrEqual(3);
  });

  it("knows which stop a page is", () => {
    expect(stopAt("/course/2/2")).toBe(1);
    expect(stopAt("/course/2/3")).toBe(-1);
    expect(tourHref(TOUR[1])).toBe("/course/2/2?tour");
  });
});

describe("tour progress", () => {
  const stop = (id: string) => TOUR.find((s) => s.id === id)!;

  it("counts a finished lesson, a played game and a started lab", () => {
    expect(TOUR.some((s) => isStopDone(s, nothing))).toBe(false);
    expect(isStopDone(stop("2.2"), { ...nothing, lessonDone: (id) => id === "2.2" })).toBe(true);
    // Playing counts, even with a low score.
    expect(isStopDone(stop("history-buddy"), { ...nothing, games: { "history-buddy": 0 } })).toBe(true);
    expect(isStopDone(stop("draw"), { ...nothing, labs: { draw: [] } })).toBe(false);
    expect(isStopDone(stop("draw"), { ...nothing, labs: { draw: ["tested"] } })).toBe(true);
  });

  it("says what's next and how long is left", () => {
    const all = TOUR.reduce((sum, s) => sum + s.minutes, 0);
    expect(tourStatus(nothing)).toMatchObject({ count: 0, next: TOUR[0], minutesLeft: all });

    // Done out of order: next is still the first gap.
    const some = tourStatus({ ...nothing, lessonDone: (id) => id === "1.1" || id === "3.1" });
    expect(some).toMatchObject({ count: 2, next: TOUR[1], minutesLeft: all - TOUR[0].minutes - TOUR[3].minutes });

    const every = tourStatus({ lessonDone: () => true, games: { "history-buddy": 80, "viral-photos": 10, "help-or-cheat": 55 }, labs: { draw: ["tested"] } });
    expect(every).toMatchObject({ count: 8, next: null, minutesLeft: 0 });
  });
});
