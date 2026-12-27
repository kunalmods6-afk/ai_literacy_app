// Saves the best score for each game, in this browser only. Game scores are not copied to a
// student's account: that would add to what we collect, which needs a new parent notice first.
// They are wiped with everything else when a student signs out (see localSaved.ts).

"use client";

import { useCallback, useSyncExternalStore } from "react";
import { parseGameScores, recordGame, type GameScores } from "@/core/games/progress";
import { GAMES_KEY } from "./localSaved";

const EMPTY: GameScores = {};
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedValue: GameScores = EMPTY;

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(GAMES_KEY);
  } catch {
    return null;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === GAMES_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): GameScores {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = parseGameScores(raw);
  }
  return cachedValue;
}

export function useGameScores() {
  const scores = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const save = useCallback((id: string, score: number) => {
    try {
      window.localStorage.setItem(GAMES_KEY, JSON.stringify(recordGame(parseGameScores(readRaw()), id, score)));
    } catch {
      // Storage full or blocked: the score just won't be remembered.
    }
    listeners.forEach((l) => l());
  }, []);
  return { scores, save };
}
