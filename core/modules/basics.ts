// The first four lessons with all their reading steps, in order. For server code and tests only:
// importing this in a screen would send all four lessons' text to the browser.

import type { LessonStep } from "../lesson/types";
import { REAL_WORLD_LESSON } from "./ai-in-real-world/lesson";
import { CODING_VS_AI_LESSON } from "./coding-vs-ai/lesson";
import { PROS_CONS_LESSON } from "./pros-vs-cons/lesson";
import { MODULES, type ModuleId } from "./registry";
import { WHAT_IS_AI_LESSON } from "./what-is-ai/lesson";

const STEPS: Record<ModuleId, readonly LessonStep[]> = {
  "what-is-ai": WHAT_IS_AI_LESSON,
  "ai-in-real-world": REAL_WORLD_LESSON,
  "pros-vs-cons": PROS_CONS_LESSON,
  "coding-vs-ai": CODING_VS_AI_LESSON,
};

export const BASICS_LESSONS = MODULES.map((m) => ({ id: `1.${m.number}`, title: m.title, steps: [...STEPS[m.id]] }));
