// One place that knows every localStorage key the site saves to. Used to copy everything to and
// from a student's account, and to wipe this browser when a student signs out (so the next kid
// on a shared school computer doesn't see their progress).

"use client";

import { parseProgress } from "@/core/progress/progress";
import { parseQuizResults } from "@/core/quiz/quiz";
import { parseDailyState } from "@/core/daily/daily";
import { parseCourseProgress } from "@/core/course/progress";
import type { SavedData } from "@/core/accounts/merge";

export const STORAGE_KEYS = {
  progress: "ai-literacy-progress-v1",
  quiz: "ai-literacy-quiz-v1",
  daily: "ai-literacy-daily-v1",
  course: "ai-literacy-course-v1",
} as const;

/** Game scores stay in this browser and are never uploaded (see localGameStore.ts). */
export const GAMES_KEY = "ai-literacy-games-v1";
/** Finished lab challenges (localLabStore.ts). This browser only. */
export const LAB_KEY = "ai-literacy-lab-v1";
/** The step a student was on in half-finished lessons (localPlaceStore.ts). This browser only. */
export const PLACES_KEY = "ai-literacy-places-v1";

/** Fired after any local save, so the account sync knows to upload. */
export const SAVED_EVENT = "ai-literacy-saved";

export function announceSaved() {
  window.dispatchEvent(new Event(SAVED_EVENT));
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function readLocalSaved(): SavedData {
  return {
    progress: parseProgress(read(STORAGE_KEYS.progress)),
    quiz: parseQuizResults(read(STORAGE_KEYS.quiz)),
    daily: parseDailyState(read(STORAGE_KEYS.daily)),
    course: parseCourseProgress(read(STORAGE_KEYS.course)),
  };
}

// The stores re-read when they get a "storage" event for their key, so this updates every screen.
function changed(key: string) {
  window.dispatchEvent(new StorageEvent("storage", { key }));
}

export function writeLocalSaved(data: SavedData) {
  for (const [name, key] of Object.entries(STORAGE_KEYS) as [keyof SavedData, string][]) {
    try {
      window.localStorage.setItem(key, JSON.stringify(data[name]));
    } catch {
      // Storage blocked: the account still has it.
    }
    changed(key);
  }
}

export function clearLocalSaved() {
  for (const key of [...Object.values(STORAGE_KEYS), GAMES_KEY, LAB_KEY, PLACES_KEY]) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // nothing to clear
    }
    changed(key);
  }
}
