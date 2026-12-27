// Saves progress in the student's own browser (localStorage).
// Nothing leaves the device. Swap this file for a Supabase version later;
// screens use the hook below, so they won't need to change.

"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { ModuleId } from "@/core/modules/registry";
import {
  parseProgress,
  recordCompletion,
  type ProgressMap,
  type ProgressStore,
} from "@/core/progress/progress";
import { STORAGE_KEYS, announceSaved } from "./localSaved";

const STORAGE_KEY = STORAGE_KEYS.progress;
const EMPTY: ProgressMap = {};

export const localProgressStore: ProgressStore = {
  load: () => parseProgress(readRaw()),
  save: (progress) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Storage can be full or blocked (e.g. some private browsing modes). Progress just won't persist.
    }
    notify();
    announceSaved();
  },
};

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// --- Lets React re-render when progress changes (in this tab or another tab). ---

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedValue: ProgressMap = EMPTY;

function notify() {
  listeners.forEach((l) => l());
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

function getSnapshot(): ProgressMap {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = parseProgress(raw);
  }
  return cachedValue;
}

function getServerSnapshot(): ProgressMap {
  return EMPTY;
}

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const complete = useCallback((moduleId: ModuleId, score: number, total: number) => {
    localProgressStore.save(recordCompletion(localProgressStore.load(), moduleId, score, total));
  }, []);
  return { progress, complete };
}
