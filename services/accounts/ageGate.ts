// Remembers, in this browser only, that a student said they were under 13, so pressing Back and
// picking an older year doesn't skip the parent step. It stores only "under 13 until <time>",
// never the birth date, and it expires after a day (a shared computer gets a fresh start).

"use client";

const KEY = "ai-literacy-age-gate-v1";
const ONE_DAY = 24 * 60 * 60_000;

export function rememberUnder13() {
  try {
    window.localStorage.setItem(KEY, String(Date.now() + ONE_DAY));
  } catch {
    // Storage blocked (private mode): the check still works for this visit.
  }
}

export function recentlyUnder13(): boolean {
  try {
    const until = Number(window.localStorage.getItem(KEY));
    return Number.isFinite(until) && until > Date.now();
  } catch {
    return false;
  }
}
