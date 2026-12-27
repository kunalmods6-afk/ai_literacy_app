// Badges: worked out from progress the site already saves (lessons, module checks, daily streak).
// Nothing new is stored, so badges need no change to the privacy notice.

import type { CourseOutline, CourseStats } from "./overview";

export interface Badge {
  id: string;
  emoji: string;
  title: string;
  /** How to earn it, shown on locked badges too. */
  how: string;
  earned: boolean;
  /** Progress toward the goal, for a little "3 / 10" under locked badges. */
  have: number;
  goal: number;
}

function badge(id: string, emoji: string, title: string, how: string, have: number, goal: number): Badge {
  return { id, emoji, title, how, have: Math.min(have, goal), goal, earned: have >= goal };
}

/** Badges for finishing a number of lessons. Shared with the "New badge!" note on the lesson finish screen. */
export const LESSON_MILESTONES = [
  { id: "first-lesson", emoji: "👣", title: "First Step", how: "Finish any lesson.", goal: 1 },
  { id: "lessons-10", emoji: "🔟", title: "Getting Going", how: "Finish 10 lessons.", goal: 10 },
  { id: "lessons-50", emoji: "🚀", title: "Halfway Hero", how: "Finish 50 lessons.", goal: 50 },
  { id: "lessons-100", emoji: "💯", title: "Century", how: "Finish 100 lessons.", goal: 100 },
] as const;

/** Badges for perfect lessons (every point). */
export const PERFECT_MILESTONES = [
  { id: "perfect-1", emoji: "🎯", title: "Bullseye", how: "Get every point in a lesson.", goal: 1 },
  { id: "perfect-25", emoji: "🏹", title: "Sharpshooter", how: "Get every point in 25 lessons.", goal: 25 },
] as const;

export interface Milestone {
  id: string;
  emoji: string;
  title: string;
}

/** Count-based badges newly reached between two moments (for the lesson finish screen). */
export function milestonesCrossed(before: { lessons: number; perfect: number }, after: { lessons: number; perfect: number }): Milestone[] {
  const crossed = (list: readonly { id: string; emoji: string; title: string; goal: number }[], b: number, a: number) =>
    list.filter((m) => b < m.goal && a >= m.goal).map(({ id, emoji, title }) => ({ id, emoji, title }));
  return [...crossed(LESSON_MILESTONES, before.lessons, after.lessons), ...crossed(PERFECT_MILESTONES, before.perfect, after.perfect)];
}

const UNIT_EMOJI = ["🌱", "📈", "🔧", "🌍", "🧭", "🛡️"];

export function badgesFor(outline: CourseOutline, stats: CourseStats, bestDailyStreak: number): Badge[] {
  const total = stats.lessonsTotal;
  const moduleCount = outline.modules.length;
  const checkCount = outline.modules.filter((m) => m.number !== 1).length;
  return [
    ...LESSON_MILESTONES.map((m) => badge(m.id, m.emoji, m.title, m.how, stats.lessonsDone, m.goal)),
    badge("lessons-all", "🏆", "AI Explorer", `Finish all ${total} lessons.`, stats.lessonsDone, total),
    badge("module-1", "🧩", "Module Master", "Finish every lesson in a module.", stats.modulesDone.length, 1),
    badge("modules-10", "🗂️", "Ten Modules", "Finish 10 whole modules.", stats.modulesDone.length, 10),
    badge("modules-all", "🌟", "Every Module", `Finish all ${moduleCount} modules.`, stats.modulesDone.length, moduleCount),
    ...outline.units.map((u, i) =>
      badge(`unit-${u.number}`, UNIT_EMOJI[i] ?? "🎖️", `Unit ${u.number}: ${u.title}`, `Finish every module in Unit ${u.number}.`, stats.unitsDone.includes(u.number) ? 1 : 0, 1),
    ),
    ...PERFECT_MILESTONES.map((m) => badge(m.id, m.emoji, m.title, m.how, stats.perfectLessons, m.goal)),
    badge("check-1", "🏅", "Memory Check", "Pass a module check (80% or more).", stats.checksPassed, 1),
    badge("check-10", "🧠", "Sticky Brain", "Pass 10 module checks.", stats.checksPassed, 10),
    badge("check-all", "👑", "Remember Everything", `Pass all ${checkCount} module checks.`, stats.checksPassed, checkCount),
    badge("streak-3", "🔥", "On Fire", "Do the daily challenge 3 days in a row.", bestDailyStreak, 3),
    badge("streak-7", "📅", "Week Streak", "Do the daily challenge 7 days in a row.", bestDailyStreak, 7),
    badge("capstone", "🎓", "AI for Good", "Finish the capstone module (Module 30).", stats.modulesDone.includes(30) ? 1 : 0, 1),
  ];
}
