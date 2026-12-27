// Module checks: an end-of-module review built from the quick-check questions inside the module's
// lessons. Answering them again later ("retrieval practice") helps the ideas stick, and no extra
// content has to be written. Saved in course progress under "<module>.q", e.g. "7.q".

import type { ChoiceRound, CourseLesson } from "./types";

export function moduleCheckId(moduleNumber: number): string {
  return `${moduleNumber}.q`;
}

/** A question that remembers which lesson it came from. */
export interface LessonRound extends ChoiceRound {
  lessonId: string;
}

/** Every learn-step question from these lessons, for a module check or unit practice. */
export function lessonRounds(lessons: readonly Pick<CourseLesson, "id" | "title" | "steps">[]): LessonRound[] {
  return lessons.flatMap((l) =>
    l.steps.map((s) => ({
      id: `${l.id}-${s.id}`,
      lessonId: l.id,
      emoji: s.emoji,
      setup: `From Lesson ${l.id}: ${l.title}`,
      check: s.check,
    })),
  );
}

/** A module check counts as passed at 80% or more. */
export function passedCheck(best: number, total: number): boolean {
  return total > 0 && best / total >= 0.8;
}

/** Under two thirds right means a lesson is worth another look. */
export function needsReview(correct: number, total: number): boolean {
  return correct * 3 < total * 2;
}

/** How each lesson went, in course order. `missed` lists the ids of the questions answered wrong. */
export function scoreByLesson(rounds: readonly LessonRound[], missed: readonly string[]): { lessonId: string; correct: number; total: number }[] {
  const rows = new Map<string, { lessonId: string; correct: number; total: number }>();
  for (const r of rounds) {
    const row = rows.get(r.lessonId) ?? { lessonId: r.lessonId, correct: 0, total: 0 };
    row.total += 1;
    if (!missed.includes(r.id)) row.correct += 1;
    rows.set(r.lessonId, row);
  }
  return [...rows.values()].sort((a, b) => a.lessonId.localeCompare(b.lessonId, "en", { numeric: true }));
}

/** Picks up to `count` questions from finished lessons, in a random order from the seed. */
export function pickPractice(rounds: readonly LessonRound[], doneLessonIds: ReadonlySet<string>, count: number, random: () => number): LessonRound[] {
  const pool = rounds.filter((r) => doneLessonIds.has(r.lessonId));
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}
