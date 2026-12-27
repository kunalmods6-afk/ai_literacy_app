// The big picture of a student's progress across all 30 modules: how much is done, which lesson
// comes next, and which modules and units are finished. Used by the home page, the /modules page,
// badges and the certificate.
//
// These functions work on a small "outline" (ids and titles only, built by courseOutline() in
// outline.ts on the server) so browser code never has to download every lesson's content.

import type { ModuleId } from "../modules/registry";
import type { CourseProgress } from "./progress";
import { passedCheck } from "./review";

/** Module 1's lessons the student has finished (from the original progress store). */
export type BasicsDone = ReadonlySet<ModuleId>;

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

export interface CourseOutline {
  lessons: LessonRef[];
  modules: { number: number; title: string; icon: string; lessonIds: string[] }[];
  units: { number: number; title: string; modules: number[] }[];
}

export function isLessonRefDone(ref: LessonRef, basics: BasicsDone, progress: CourseProgress): boolean {
  if (ref.basicsId) return basics.has(ref.basicsId);
  return ref.id in progress;
}

/** The first lesson, in course order, that isn't finished yet. Null when everything is done. */
export function nextLesson(outline: CourseOutline, basics: BasicsDone, progress: CourseProgress): LessonRef | null {
  return outline.lessons.find((l) => !isLessonRefDone(l, basics, progress)) ?? null;
}

/** True when the student has finished at least one lesson. */
export function hasStarted(basics: BasicsDone, progress: CourseProgress): boolean {
  return basics.size > 0 || Object.keys(progress).some((k) => !k.endsWith(".q"));
}

export interface CourseStats {
  lessonsDone: number;
  lessonsTotal: number;
  modulesDone: number[];
  unitsDone: number[];
  /** Course lessons (Modules 2-30) finished with every point. */
  perfectLessons: number;
  /** Module checks passed (80% or more). */
  checksPassed: number;
}

export function courseStats(outline: CourseOutline, basics: BasicsDone, progress: CourseProgress): CourseStats {
  const doneIds = new Set(outline.lessons.filter((l) => isLessonRefDone(l, basics, progress)).map((l) => l.id));
  const modulesDone = outline.modules.filter((m) => m.lessonIds.every((id) => doneIds.has(id))).map((m) => m.number);
  const unitsDone = outline.units.filter((u) => u.modules.every((n) => modulesDone.includes(n))).map((u) => u.number);
  const entries = Object.entries(progress);
  const perfectLessons = entries.filter(([id, [best, total]]) => !id.endsWith(".q") && total > 0 && best === total).length;
  const checksPassed = entries.filter(([id, [best, total]]) => id.endsWith(".q") && passedCheck(best, total)).length;
  return { lessonsDone: doneIds.size, lessonsTotal: outline.lessons.length, modulesDone, unitsDone, perfectLessons, checksPassed };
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
