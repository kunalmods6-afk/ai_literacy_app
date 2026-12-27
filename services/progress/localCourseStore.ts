// Saves course lesson progress (Modules 2-30) in the student's own browser.
// Same pattern as localProgressStore.ts; signed-in students also get it synced through localSaved.ts.

"use client";

import { useCallback, useSyncExternalStore } from "react";
import { parseCourseProgress, recordLesson, type CourseProgress } from "@/core/course/progress";
import { STORAGE_KEYS, announceSaved } from "./localSaved";

const STORAGE_KEY = STORAGE_KEYS.course;
const EMPTY: CourseProgress = {};

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function save(progress: CourseProgress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage full or blocked: progress just won't persist.
  }
  listeners.forEach((l) => l());
  announceSaved();
}

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedValue: CourseProgress = EMPTY;

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): CourseProgress {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = parseCourseProgress(raw);
  }
  return cachedValue;
}

export function useCourseProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const complete = useCallback((lessonId: string, score: number, total: number) => {
    save(recordLesson(parseCourseProgress(readRaw()), lessonId, score, total));
  }, []);
  return { progress, complete };
}
