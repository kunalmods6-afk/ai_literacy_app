// End-of-module quizzes: the shapes, the grading, and the rules for saved quiz results.
// Plain TypeScript: no React, so a future app can reuse it. Where results are saved lives in services/.

import type { QuickCheck } from "../lesson/types";
import { MODULES, type ModuleId, type QuizId } from "../modules/registry";

/** A quiz question is a quick check that also says which lesson it tests. */
export interface QuizQuestion extends QuickCheck {
  id: string;
  /** The lesson this question checks, so the results can say what to review. */
  lessonId: ModuleId;
}

export interface Quiz {
  id: QuizId;
  title: string;
  questions: readonly QuizQuestion[];
}

export interface LessonScore {
  lessonId: ModuleId;
  correct: number;
  total: number;
}

export interface QuizSummary {
  correct: number;
  total: number;
  /** One row per lesson, in lesson order. */
  byLesson: LessonScore[];
  /** Lessons where the student got less than two thirds right. */
  toReview: ModuleId[];
}

/** Scores a finished quiz. `answers` maps question id to the option id the student picked. */
export function summarizeQuiz(quiz: Quiz, answers: Readonly<Record<string, string>>): QuizSummary {
  const rows = new Map<ModuleId, LessonScore>();
  let correct = 0;
  for (const q of quiz.questions) {
    const row = rows.get(q.lessonId) ?? { lessonId: q.lessonId, correct: 0, total: 0 };
    row.total += 1;
    const picked = q.options.find((o) => o.id === answers[q.id]);
    if (picked?.correct) {
      row.correct += 1;
      correct += 1;
    }
    rows.set(q.lessonId, row);
  }
  const order = MODULES.map((m) => m.id);
  const byLesson = [...rows.values()].sort((a, b) => order.indexOf(a.lessonId) - order.indexOf(b.lessonId));
  const toReview = byLesson.filter((r) => r.correct * 3 < r.total * 2).map((r) => r.lessonId);
  return { correct, total: quiz.questions.length, byLesson, toReview };
}

// --- Saved results ---

export interface QuizResult {
  bestScore: number;
  total: number;
  completedAt: string; // ISO date
}

export type QuizResultMap = Partial<Record<QuizId, QuizResult>>;

const QUIZ_IDS: readonly QuizId[] = ["ai-basics"];

/** Records a finished quiz, keeping the best score if it was taken before. */
export function recordQuizResult(
  results: QuizResultMap,
  quizId: QuizId,
  score: number,
  total: number,
  now: Date = new Date(),
): QuizResultMap {
  const previous = results[quizId];
  const bestScore = previous ? Math.max(previous.bestScore, score) : score;
  return { ...results, [quizId]: { bestScore, total, completedAt: now.toISOString() } };
}

/** Turns saved text back into quiz results. Anything that doesn't look right is dropped. */
export function parseQuizResults(raw: string | null): QuizResultMap {
  if (!raw) return {};
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return {};
  }
  if (typeof data !== "object" || data === null) return {};
  const result: QuizResultMap = {};
  for (const [key, value] of Object.entries(data)) {
    if (!QUIZ_IDS.includes(key as QuizId) || !isQuizResult(value)) continue;
    result[key as QuizId] = value;
  }
  return result;
}

function isQuizResult(value: unknown): value is QuizResult {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.bestScore === "number" && typeof v.total === "number" && typeof v.completedAt === "string";
}
