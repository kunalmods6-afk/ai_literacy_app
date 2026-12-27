// The daily challenge: which day it is (in Chicago), which challenge to show, and streak rules.
// Plain TypeScript: no React. Where streaks are saved lives in services/ (the browser today,
// a student account later), so this logic won't need to change.
//
// The day flips at midnight Chicago time, all year (CST in winter, CDT in summer).

import type { QuickCheck } from "../lesson/types";
import { seededRandom, shuffle } from "../lesson/shuffle";

export const DAILY_TIME_ZONE = "America/Chicago";

export interface DailyChallenge extends QuickCheck {
  id: string;
  emoji: string;
  /** Short teaser shown in the home page bar. */
  title: string;
}

/** Today's date in Chicago as "YYYY-MM-DD". Handles daylight saving automatically. */
export function chicagoDateKey(now: Date): string {
  // en-CA formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: DAILY_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Whole days between 1970-01-01 and a "YYYY-MM-DD" date. */
export function dayNumber(dateKey: string): number {
  return Math.round(Date.parse(`${dateKey}T00:00:00Z`) / 86_400_000);
}

/**
 * Picks the challenge for a day. Goes through the whole list in a shuffled order before any repeats.
 * With one challenge (the plan until launch) it's simply that one every day.
 */
export function challengeForDay(dateKey: string, pool: readonly DailyChallenge[]): DailyChallenge {
  if (pool.length === 0) throw new Error("No daily challenges");
  const day = dayNumber(dateKey);
  const cycle = Math.floor(day / pool.length);
  const order = shuffle(pool, seededRandom(cycle));
  return order[day % pool.length];
}

// --- Streaks ---

export interface DailyState {
  /** Last day a challenge was done, "YYYY-MM-DD" in Chicago time. */
  lastDoneDate: string | null;
  /** Days in a row, counting lastDoneDate. */
  streak: number;
  best: number;
}

export const EMPTY_DAILY: DailyState = { lastDoneDate: null, streak: 0, best: 0 };

/** Records today's challenge as done. Doing it twice in one day changes nothing. */
export function recordDailyDone(state: DailyState, today: string): DailyState {
  if (state.lastDoneDate === today) return state;
  const continued = state.lastDoneDate !== null && dayNumber(today) - dayNumber(state.lastDoneDate) === 1;
  const streak = continued ? state.streak + 1 : 1;
  return { lastDoneDate: today, streak, best: Math.max(state.best, streak) };
}

/** The streak to show today: still alive if the last challenge was today or yesterday, else 0. */
export function currentStreak(state: DailyState, today: string): number {
  if (state.lastDoneDate === null) return 0;
  const gap = dayNumber(today) - dayNumber(state.lastDoneDate);
  return gap === 0 || gap === 1 ? state.streak : 0;
}

export function isDoneToday(state: DailyState, today: string): boolean {
  return state.lastDoneDate === today;
}

/** Turns saved text back into a streak. Anything broken becomes an empty streak. */
export function parseDailyState(raw: string | null): DailyState {
  if (!raw) return EMPTY_DAILY;
  try {
    const v = JSON.parse(raw) as Record<string, unknown>;
    const dateOk = v.lastDoneDate === null || (typeof v.lastDoneDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.lastDoneDate));
    const numsOk = Number.isInteger(v.streak) && Number.isInteger(v.best) && (v.streak as number) >= 0;
    if (!dateOk || !numsOk) return EMPTY_DAILY;
    return { lastDoneDate: v.lastDoneDate as string | null, streak: v.streak as number, best: v.best as number };
  } catch {
    return EMPTY_DAILY;
  }
}
