// When a student signs in, what's saved in this browser and what's saved in their account are
// combined, so nothing is lost either way. The rule everywhere: keep the better result.

import { parseProgress, type ProgressMap } from "../progress/progress";
import { parseQuizResults, type QuizResultMap } from "../quiz/quiz";
import { parseDailyState, type DailyState } from "../daily/daily";
import { mergeCourseProgress, parseCourseProgress, type CourseProgress } from "../course/progress";

/** Everything saved for one student. Stored as one row in the database. */
export interface SavedData {
  progress: ProgressMap;
  quiz: QuizResultMap;
  daily: DailyState;
  /** Modules 2-30 lesson scores, stored compactly (see core/course/progress.ts). */
  course: CourseProgress;
}

interface Scored {
  bestScore: number;
  completedAt: string;
}

function better<T extends Scored>(a: T | undefined, b: T | undefined): T | undefined {
  if (!a) return b;
  if (!b) return a;
  if (a.bestScore !== b.bestScore) return a.bestScore > b.bestScore ? a : b;
  return a.completedAt >= b.completedAt ? a : b;
}

function mergeMaps<K extends string, V extends Scored>(a: Partial<Record<K, V>>, b: Partial<Record<K, V>>) {
  const out: Partial<Record<K, V>> = {};
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)]) as Set<K>) {
    const kept = better<V>(a[key], b[key]);
    if (kept) out[key] = kept;
  }
  return out;
}

export function mergeProgress(a: ProgressMap, b: ProgressMap): ProgressMap {
  return mergeMaps(a, b);
}

export function mergeQuizResults(a: QuizResultMap, b: QuizResultMap): QuizResultMap {
  return mergeMaps(a, b);
}

/** Keeps the streak that was played most recently (the longer one on a tie), and the best ever. */
export function mergeDaily(a: DailyState, b: DailyState): DailyState {
  const best = Math.max(a.best, b.best);
  if (a.lastDoneDate === null) return { ...b, best };
  if (b.lastDoneDate === null) return { ...a, best };
  if (a.lastDoneDate !== b.lastDoneDate) return { ...(a.lastDoneDate > b.lastDoneDate ? a : b), best };
  return { ...(a.streak >= b.streak ? a : b), best };
}

export function mergeSaved(a: SavedData, b: SavedData): SavedData {
  return {
    progress: mergeProgress(a.progress, b.progress),
    quiz: mergeQuizResults(a.quiz, b.quiz),
    daily: mergeDaily(a.daily, b.daily),
    course: mergeCourseProgress(a.course, b.course),
  };
}

/** Reads saved data from the database defensively: anything broken becomes empty. */
export function parseSaved(value: unknown): SavedData {
  const v = (typeof value === "object" && value !== null ? value : {}) as Record<string, unknown>;
  const text = (x: unknown) => (x === undefined ? null : JSON.stringify(x));
  return {
    progress: parseProgress(text(v.progress)),
    quiz: parseQuizResults(text(v.quiz)),
    daily: parseDailyState(text(v.daily)),
    course: parseCourseProgress(text(v.course)),
  };
}
