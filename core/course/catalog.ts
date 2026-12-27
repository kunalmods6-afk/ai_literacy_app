// The whole course: 6 units and 30 modules. Module 1 (AI Basics) is the original hand-built
// module in core/modules/; Modules 2-30 are content files in core/course/modules/.
// Plain data: no React, so a future mobile app can reuse it.

import type { Activity, CourseLesson, CourseModuleDef, CourseUnit } from "./types";
import { BONUS } from "./bonus";
import { MODULE_2 } from "./modules/m02";
import { MODULE_3 } from "./modules/m03";
import { MODULE_4 } from "./modules/m04";
import { MODULE_5 } from "./modules/m05";
import { MODULE_6 } from "./modules/m06";
import { MODULE_7 } from "./modules/m07";
import { MODULE_8 } from "./modules/m08";
import { MODULE_9 } from "./modules/m09";
import { MODULE_10 } from "./modules/m10";
import { MODULE_11 } from "./modules/m11";
import { MODULE_12 } from "./modules/m12";
import { MODULE_13 } from "./modules/m13";
import { MODULE_14 } from "./modules/m14";
import { MODULE_15 } from "./modules/m15";
import { MODULE_16 } from "./modules/m16";
import { MODULE_17 } from "./modules/m17";
import { MODULE_18 } from "./modules/m18";
import { MODULE_19 } from "./modules/m19";
import { MODULE_20 } from "./modules/m20";
import { MODULE_21 } from "./modules/m21";
import { MODULE_22 } from "./modules/m22";
import { MODULE_23 } from "./modules/m23";
import { MODULE_24 } from "./modules/m24";
import { MODULE_25 } from "./modules/m25";
import { MODULE_26 } from "./modules/m26";
import { MODULE_27 } from "./modules/m27";
import { MODULE_28 } from "./modules/m28";
import { MODULE_29 } from "./modules/m29";
import { MODULE_30 } from "./modules/m30";

export const UNITS: readonly CourseUnit[] = [
  { number: 1, title: "Foundations", question: "What is AI, how do I use it, and what's my part?", modules: [1, 2, 3, 4, 5] },
  { number: 2, title: "How Machines Learn", question: "How does a computer actually learn from data?", modules: [6, 7, 8, 9, 10] },
  { number: 3, title: "Inside the Machine", question: "What's going on inside neural networks, chatbots, image makers, planners, and robots?", modules: [11, 12, 13, 14, 15] },
  { number: 4, title: "AI and Society", question: "Who is helped, who is harmed, and who makes the rules?", modules: [16, 17, 18, 19, 20] },
  { number: 5, title: "AI All Around You", question: "How is AI changing school, health, games, science, and access?", modules: [21, 22, 23, 24, 25] },
  { number: 6, title: "Smart, Safe, and Ready", question: "How do I use AI well, stay safe, and build something good?", modules: [26, 27, 28, 29, 30] },
];

/** Adds the bonus challenge (core/course/bonus.ts) to the last learn step of its lesson. */
function withBonus(m: CourseModuleDef): CourseModuleDef {
  return {
    ...m,
    lessons: m.lessons.map((l) => {
      const bonus = BONUS[l.id];
      if (!bonus) return l;
      const steps = l.steps.map((st, i) => (i === l.steps.length - 1 ? { ...st, challenge: bonus } : st));
      return { ...l, steps };
    }),
  };
}

/** Modules 2-30, in order. */
export const COURSE: readonly CourseModuleDef[] = [MODULE_2, MODULE_3, MODULE_4, MODULE_5, MODULE_6, MODULE_7, MODULE_8, MODULE_9, MODULE_10, MODULE_11, MODULE_12, MODULE_13, MODULE_14, MODULE_15, MODULE_16, MODULE_17, MODULE_18, MODULE_19, MODULE_20, MODULE_21, MODULE_22, MODULE_23, MODULE_24, MODULE_25, MODULE_26, MODULE_27, MODULE_28, MODULE_29, MODULE_30].map(withBonus);

/** Module 1's card. Its lessons live at /modules/<id> and save progress the original way. */
export const MODULE_1_CARD = {
  number: 1,
  title: "AI Basics",
  icon: "🤖",
  summary: "What AI is, where you meet it, when to trust it, and how it learns.",
  lessonCount: 4,
} as const;

export function getModule(number: number): CourseModuleDef | undefined {
  return COURSE.find((m) => m.number === number);
}

export function getLesson(moduleNumber: number, lessonNumber: number): CourseLesson | undefined {
  return getModule(moduleNumber)?.lessons.find((l) => l.number === lessonNumber);
}

/** The lesson after this one (crossing into the next module), for the "Next lesson" button. */
export function nextLessonAfter(moduleNumber: number, lessonNumber: number): { module: number; lesson: number; title: string } | null {
  const m = getModule(moduleNumber);
  if (!m) return null;
  const inModule = m.lessons.find((l) => l.number === lessonNumber + 1);
  if (inModule) return { module: m.number, lesson: inModule.number, title: inModule.title };
  const nextModule = getModule(moduleNumber + 1);
  const first = nextModule?.lessons[0];
  return nextModule && first ? { module: nextModule.number, lesson: first.number, title: first.title } : null;
}

/** Light summary of a module for cards and paths (no lesson content), safe to send to the browser. */
export interface ModuleCard {
  number: number;
  title: string;
  icon: string;
  summary: string;
  question: string;
  lessons: { id: string; number: number; title: string; icon: string; summary: string; goals: string[]; minutes: number; kind: Activity["kind"] }[];
}

export function moduleCard(m: CourseModuleDef): ModuleCard {
  return {
    number: m.number,
    title: m.title,
    icon: m.icon,
    summary: m.summary,
    question: m.question,
    lessons: m.lessons.map((l) => ({ id: l.id, number: l.number, title: l.title, icon: l.icon, summary: l.summary, goals: l.goals, minutes: estimateMinutes(l), kind: l.activity.kind })),
  };
}

export function lessonCount(): number {
  return MODULE_1_CARD.lessonCount + COURSE.reduce((n, m) => n + m.lessons.length, 0);
}

/** How many things the student does in the activity (cards, pairs, rounds, choices...). */
function activitySize(l: CourseLesson): number {
  const a = l.activity;
  switch (a.kind) {
    case "sort":
      return a.items.length;
    case "match":
      return a.pairs.length;
    case "predict":
    case "spot":
      return a.rounds.length;
    case "scenario":
      return a.scenes.length;
    case "build":
      return a.slots.length;
    case "sim":
      return a.questions.length + 3; // playing with the simulator takes a few minutes too
  }
}

/** A rough "about N minutes" for a lesson: ~1.5 min per learn step, ~40 s per activity item. */
export function estimateMinutes(l: CourseLesson): number {
  const minutes = l.steps.length * 1.5 + activitySize(l) * 0.7;
  return Math.min(12, Math.max(4, Math.round(minutes)));
}
