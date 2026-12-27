// Badges: worked out from progress the site already saves (lessons, module checks, daily streak).
// Nothing new is stored, so badges need no change to the privacy notice.

import type { CourseShape, CourseStats } from "./overview";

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

/** The badges earned between two moments, for the "New badge" card on finish screens. */
export function newlyEarned(before: readonly Badge[], after: readonly Badge[]): Badge[] {
  const had = new Set(before.filter((b) => b.earned).map((b) => b.id));
  return after.filter((b) => b.earned && !had.has(b.id));
}

const UNIT_EMOJI = ["🌱", "📈", "🔧", "🌍", "🧭", "🛡️"];

export function badgesFor(course: CourseShape, stats: CourseStats, bestDailyStreak: number): Badge[] {
  const total = stats.lessonsTotal;
  const moduleCount = course.modules.length;
  const checkCount = course.modules.filter((m) => m.number !== 1).length;
  return [
    badge("first-lesson", "👣", "First Step", "Finish any lesson.", stats.lessonsDone, 1),
    badge("lessons-10", "🔟", "Getting Going", "Finish 10 lessons.", stats.lessonsDone, 10),
    badge("lessons-50", "🚀", "Half Century", "Finish 50 lessons.", stats.lessonsDone, 50),
    badge("lessons-100", "💯", "Century", "Finish 100 lessons.", stats.lessonsDone, 100),
    badge("lessons-all", "🏆", "AI Explorer", `Finish all ${total} lessons.`, stats.lessonsDone, total),
    badge("module-1", "🧩", "Module Master", "Finish every lesson in a module.", stats.modulesDone.length, 1),
    badge("modules-10", "🗂️", "Ten Modules", "Finish 10 whole modules.", stats.modulesDone.length, 10),
    badge("modules-all", "🌟", "Every Module", `Finish all ${moduleCount} modules.`, stats.modulesDone.length, moduleCount),
    ...course.units.map((u, i) =>
      badge(`unit-${u.number}`, UNIT_EMOJI[i] ?? "🎖️", `Unit ${u.number}: ${u.title}`, `Finish every module in Unit ${u.number}.`, stats.unitsDone.includes(u.number) ? 1 : 0, 1),
    ),
    badge("perfect-1", "🎯", "Bullseye", "Get every point in a lesson.", stats.perfectLessons, 1),
    badge("perfect-25", "🏹", "Sharpshooter", "Get every point in 25 lessons.", stats.perfectLessons, 25),
    badge("check-1", "🏅", "Memory Check", "Pass a module check (80% or more).", stats.checksPassed, 1),
    badge("check-10", "🧠", "Sticky Brain", "Pass 10 module checks.", stats.checksPassed, 10),
    badge("check-all", "👑", "Remember Everything", `Pass all ${checkCount} module checks.`, stats.checksPassed, checkCount),
    badge("streak-3", "🔥", "On Fire", "Do the daily challenge 3 days in a row.", bestDailyStreak, 3),
    badge("streak-7", "📅", "Week Streak", "Do the daily challenge 7 days in a row.", bestDailyStreak, 7),
    badge("capstone", "🎓", "AI for Good", "Finish the capstone module (Module 30).", stats.modulesDone.includes(30) ? 1 : 0, 1),
  ];
}
