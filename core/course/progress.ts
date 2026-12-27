// Progress for course lessons (Modules 2-30).
//
// Saved compactly as { "2.1": [best, total] } because a signed-in student's saved data is stored
// in one database row that must stay under 20,000 bytes (supabase/migrations/0001_accounts.sql).
// 145 lessons in this format is about 2.5 KB.

import type { ProgressMap } from "../progress/progress";

export type CourseProgress = Record<string, [best: number, total: number]>;

// Lesson ids like "7.3", plus "7.q" for a module check.
const LESSON_ID = /^\d{1,2}\.(\d{1,2}|q)$/;

/** Compared as a percentage, because a lesson can gain or lose questions after someone finished it. */
const better = (a: readonly [number, number], b: readonly [number, number]) => a[0] * b[1] > b[0] * a[1];

/** Keeps the best result. A retake can never make it worse. */
export function recordLesson(progress: CourseProgress, lessonId: string, score: number, total: number): CourseProgress {
  const prev = progress[lessonId];
  return prev && better(prev, [score, total]) ? progress : { ...progress, [lessonId]: [score, total] };
}

export function isLessonDone(progress: CourseProgress, lessonId: string): boolean {
  return lessonId in progress;
}

/** Turns saved text back into progress, dropping anything that doesn't look right. */
export function parseCourseProgress(raw: string | null): CourseProgress {
  if (!raw) return {};
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return {};
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) return {};
  const out: CourseProgress = {};
  for (const [key, value] of Object.entries(data)) {
    if (!LESSON_ID.test(key) || !Array.isArray(value) || value.length !== 2) continue;
    const [best, total] = value;
    if (!Number.isInteger(best) || !Number.isInteger(total) || best < 0 || total < 0 || best > total) continue;
    out[key] = [best, total];
  }
  return out;
}

/** Combines two copies (this browser and the account), keeping the better score for each lesson. */
export function mergeCourseProgress(a: CourseProgress, b: CourseProgress): CourseProgress {
  const out: CourseProgress = { ...a };
  for (const [id, value] of Object.entries(b)) {
    const mine = out[id];
    if (!mine || better(value, mine)) out[id] = value;
  }
  return out;
}

/**
 * How many lessons are finished, and how many with every point. `basics` is Module 1's saved
 * progress. Module checks don't count.
 */
export function lessonCounts(basics: ProgressMap, progress: CourseProgress): { lessons: number; perfect: number } {
  const scores = [
    ...Object.values(basics).flatMap((p) => (p?.completed ? [[p.bestScore, p.total]] : [])),
    ...Object.entries(progress).flatMap(([id, score]) => (id.endsWith(".q") ? [] : [score])),
  ];
  return { lessons: scores.length, perfect: scores.filter(([best, total]) => total > 0 && best === total).length };
}
