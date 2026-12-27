// Saves quiz results in the student's own browser (localStorage), separate from lesson progress.
// Same pattern as localProgressStore.ts. Nothing leaves the device.
// It's a separate key so older versions of the site (which drop unknown progress keys) can't erase it.

"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { QuizId } from "@/core/modules/registry";
import { parseQuizResults, recordQuizResult, type QuizResultMap } from "@/core/quiz/quiz";
import { STORAGE_KEYS, announceSaved } from "./localSaved";

const STORAGE_KEY = STORAGE_KEYS.quiz;
const EMPTY: QuizResultMap = {};

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedValue: QuizResultMap = EMPTY;

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function save(results: QuizResultMap) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
  } catch {
    // Storage can be full or blocked. The score just won't be remembered.
  }
  listeners.forEach((l) => l());
  announceSaved();
}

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

function getSnapshot(): QuizResultMap {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = parseQuizResults(raw);
  }
  return cachedValue;
}

export function useQuizResults() {
  const results = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const record = useCallback((quizId: QuizId, score: number, total: number) => {
    save(recordQuizResult(parseQuizResults(readRaw()), quizId, score, total));
  }, []);
  return { results, record };
}
