// The big picture of a student's progress across all 30 modules: how much is done, which lesson
// comes next, and which modules and units are finished. Used by the home page, the /modules page,
// badges and the certificate.
//
// These functions work on a small "outline" (ids and titles only, built by courseOutline() in
// outline.ts on the server) so browser code never has to download every lesson's content.

import { MODULES, type ModuleId } from "../modules/registry";
import type { ProgressMap } from "../progress/progress";
import { lessonCounts, type CourseProgress } from "./progress";
import { passedCheck } from "./review";

// In every function here, `basics` is Module 1's saved progress (it has its own, older store) and
// `progress` is the rest of the course.

export interface LessonRef {
  /** "1.2" for Module 1 lessons, otherwise the course lesson id like "7.3". */
  id: string;
  module: number;
  lesson: number;
  title: string;
  icon: string;
  href: string;
  /** Module 1 only: the original lesson id used by its progress store. */
  basicsId?: ModuleId;
}

/** Which lessons make up which modules and units. It's all the badges need, and small enough for every lesson page. */
export interface CourseShape {
  modules: { number: number; lessonIds: string[] }[];
  units: { number: number; title: string; modules: number[] }[];
}

export interface CourseOutline extends CourseShape {
  lessons: LessonRef[];
  modules: { number: number; title: string; icon: string; lessonIds: string[] }[];
}

/** Ids of the finished lessons, like "1.2" and "7.3". (Passed module checks, like "7.q", are in here too.) */
export function doneLessons(basics: ProgressMap, progress: CourseProgress): Set<string> {
  return new Set([...MODULES.filter((m) => basics[m.id]?.completed).map((m) => `1.${m.number}`), ...Object.keys(progress)]);
}

/**
 * What to work on next: the lesson they stopped in the middle of (`open` lists those, latest first),
 * or else the first one in course order that isn't finished. Null when everything is done.
 */
export function nextLesson(outline: CourseOutline, basics: ProgressMap, progress: CourseProgress, open: readonly string[] = []): LessonRef | null {
  const done = doneLessons(basics, progress);
  const left = outline.lessons.filter((l) => !done.has(l.id));
  const halfway = open.map((id) => left.find((l) => l.id === id)).find(Boolean);
  return halfway ?? left[0] ?? null;
}

/** True when the student has finished at least one lesson. */
export function hasStarted(basics: ProgressMap, progress: CourseProgress): boolean {
  return lessonCounts(basics, progress).lessons > 0;
}

export interface CourseStats {
  lessonsDone: number;
  lessonsTotal: number;
  modulesDone: number[];
  unitsDone: number[];
  /** Lessons finished with every point. */
  perfectLessons: number;
  /** Module checks passed (80% or more). */
  checksPassed: number;
}

export function courseStats(course: CourseShape, basics: ProgressMap, progress: CourseProgress): CourseStats {
  const done = doneLessons(basics, progress);
  const lessons = course.modules.flatMap((m) => m.lessonIds);
  const modulesDone = course.modules.filter((m) => m.lessonIds.every((id) => done.has(id))).map((m) => m.number);
  const unitsDone = course.units.filter((u) => u.modules.every((n) => modulesDone.includes(n))).map((u) => u.number);
  const perfectLessons = lessonCounts(basics, progress).perfect;
  const checksPassed = Object.entries(progress).filter(([id, [best, total]]) => id.endsWith(".q") && passedCheck(best, total)).length;
  return { lessonsDone: lessons.filter((id) => done.has(id)).length, lessonsTotal: lessons.length, modulesDone, unitsDone, perfectLessons, checksPassed };
}

/** The first finished module (2-30) whose module check isn't passed yet, to suggest a review. */
export function checkToSuggest(stats: CourseStats, progress: CourseProgress): number | null {
  const n = stats.modulesDone.find((m) => {
    if (m === 1) return false;
    const c = progress[`${m}.q`];
    return !c || !passedCheck(c[0], c[1]);
  });
  return n ?? null;
}
