// Every reading step's picture. Only server pages import this (components/lesson/LessonExtras.tsx), so
// the browser gets the finished drawings of the one lesson that's open, never all of them.

import type { Figure } from "./types";
import { UNIT_1 } from "./unit1";
import { UNIT_2 } from "./unit2";
import { UNIT_3 } from "./unit3";
import { UNIT_4 } from "./unit4";
import { UNIT_5 } from "./unit5";
import { UNIT_6 } from "./unit6";

export const FIGURES: Readonly<Record<string, Figure>> = { ...UNIT_1, ...UNIT_2, ...UNIT_3, ...UNIT_4, ...UNIT_5, ...UNIT_6 };

/** The picture for one reading step, such as figureFor("7.3", "kinds"). */
export function figureFor(lesson: string, step: string): Figure | undefined {
  return FIGURES[`${lesson}.${step}`];
}
