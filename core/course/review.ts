// Module checks: an end-of-module review built from the quick-check questions inside the module's
// lessons. Answering them again later ("retrieval practice") helps the ideas stick, and no extra
// content has to be written. Saved in course progress under "<module>.q", e.g. "7.q".

import type { ChoiceRound, CourseModuleDef } from "./types";

export function moduleCheckId(moduleNumber: number): string {
  return `${moduleNumber}.q`;
}

/** Every learn-step question from the module, labeled with the lesson it came from. */
export function moduleCheckRounds(m: CourseModuleDef): ChoiceRound[] {
  return m.lessons.flatMap((l) =>
    l.steps.map((s) => ({
      id: `${l.id}-${s.id}`,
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

/** A practice question tagged with the lesson it came from, so practice can use only finished lessons. */
export interface PracticeRound extends ChoiceRound {
  lessonId: string;
}

/** Every learn-step question from these modules, for unit practice. */
export function practiceRounds(modules: readonly CourseModuleDef[]): PracticeRound[] {
  return modules.flatMap((m) => moduleCheckRounds(m).map((r) => ({ ...r, lessonId: r.id.split("-")[0] })));
}

/** Picks up to `count` questions from finished lessons, in a random order from the seed. */
export function pickPractice(rounds: readonly PracticeRound[], doneLessonIds: ReadonlySet<string>, count: number, random: () => number): PracticeRound[] {
  const pool = rounds.filter((r) => doneLessonIds.has(r.lessonId));
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}
