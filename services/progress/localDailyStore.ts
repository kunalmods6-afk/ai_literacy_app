// Saves the daily-challenge streak in the student's own browser (localStorage).
// Nothing leaves the device. If the team adds accounts later, swap this file for an account
// version with the same useDaily() hook, and the screens won't need to change.

"use client";

import { useCallback, useSyncExternalStore } from "react";
import { EMPTY_DAILY, chicagoDateKey, parseDailyState, recordDailyDone, type DailyState } from "@/core/daily/daily";
import { STORAGE_KEYS, announceSaved } from "./localSaved";

const STORAGE_KEY = STORAGE_KEYS.daily;

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedValue: DailyState = EMPTY_DAILY;

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function subscribeState(listener: () => void) {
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

function getState(): DailyState {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = parseDailyState(raw);
  }
  return cachedValue;
}

// Re-checks the date every minute, so an open page notices when midnight passes in Chicago.
function subscribeClock(listener: () => void) {
  const id = window.setInterval(listener, 60_000);
  return () => window.clearInterval(id);
}

export function useDaily() {
  const state = useSyncExternalStore(subscribeState, getState, () => EMPTY_DAILY);
  // null on the server (it can't know the student's "today"); the real date once in the browser.
  const today = useSyncExternalStore(subscribeClock, () => chicagoDateKey(new Date()), () => null);

  const markDone = useCallback(() => {
    const next = recordDailyDone(parseDailyState(readRaw()), chicagoDateKey(new Date()));
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage full or blocked: the streak just won't be remembered.
    }
    listeners.forEach((l) => l());
    announceSaved();
  }, []);

  return { state, today, markDone };
}
