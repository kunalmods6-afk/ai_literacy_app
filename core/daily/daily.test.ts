import { describe, expect, it } from "vitest";
import {
  EMPTY_DAILY,
  challengeForDay,
  chicagoDateKey,
  currentStreak,
  dayNumber,
  isDoneToday,
  parseDailyState,
  recordDailyDone,
  type DailyChallenge,
} from "./daily";
import { DAILY_CHALLENGES } from "./challenges";

describe("chicagoDateKey: the day flips at midnight Chicago time", () => {
  it("winter (CST, UTC-6): 11:59 PM is still the same day, midnight is the next", () => {
    expect(chicagoDateKey(new Date("2026-12-06T05:59:00Z"))).toBe("2026-12-05");
    expect(chicagoDateKey(new Date("2026-12-06T06:00:00Z"))).toBe("2026-12-06");
  });

  it("summer (CDT, UTC-5): flips at midnight on Chicago clocks too", () => {
    expect(chicagoDateKey(new Date("2026-07-04T04:59:00Z"))).toBe("2026-07-03");
    expect(chicagoDateKey(new Date("2026-07-04T05:00:00Z"))).toBe("2026-07-04");
  });

  it("works on daylight-saving change days", () => {
    // Clocks spring forward Mar 8, 2026 and fall back Nov 1, 2026.
    expect(chicagoDateKey(new Date("2026-03-09T04:59:00Z"))).toBe("2026-03-08");
    expect(chicagoDateKey(new Date("2026-03-09T05:00:00Z"))).toBe("2026-03-09");
    expect(chicagoDateKey(new Date("2026-11-02T05:59:00Z"))).toBe("2026-11-01");
    expect(chicagoDateKey(new Date("2026-11-02T06:00:00Z"))).toBe("2026-11-02");
  });
});

describe("challengeForDay", () => {
  const pool = Array.from({ length: 5 }, (_, i) => ({ ...DAILY_CHALLENGES[0], id: `c${i}` })) as DailyChallenge[];

  it("gives everyone the same challenge on the same day", () => {
    expect(challengeForDay("2026-12-05", pool).id).toBe(challengeForDay("2026-12-05", pool).id);
  });

  it("uses every challenge once before repeating", () => {
    const start = dayNumber("2026-12-05") - (dayNumber("2026-12-05") % pool.length); // start of a cycle
    const ids = Array.from({ length: pool.length }, (_, i) => {
      const d = new Date((start + i) * 86_400_000).toISOString().slice(0, 10);
      return challengeForDay(d, pool).id;
    });
    expect(new Set(ids).size).toBe(pool.length);
  });

  it("shows the one challenge every day when there's only one", () => {
    expect(challengeForDay("2027-01-01", [DAILY_CHALLENGES[0]]).id).toBe(DAILY_CHALLENGES[0].id);
  });
});

describe("streaks", () => {
  it("starts at 1 the first time", () => {
    expect(recordDailyDone(EMPTY_DAILY, "2026-12-05")).toEqual({ lastDoneDate: "2026-12-05", streak: 1, best: 1 });
  });

  it("grows on back-to-back days, even across months", () => {
    let s = recordDailyDone(EMPTY_DAILY, "2026-12-30");
    s = recordDailyDone(s, "2026-12-31");
    s = recordDailyDone(s, "2027-01-01");
    expect(s.streak).toBe(3);
  });

  it("doing it twice in one day doesn't count twice", () => {
    const s = recordDailyDone(EMPTY_DAILY, "2026-12-05");
    expect(recordDailyDone(s, "2026-12-05")).toBe(s);
  });

  it("starts over after a missed day, but keeps the best", () => {
    let s = recordDailyDone(EMPTY_DAILY, "2026-12-01");
    s = recordDailyDone(s, "2026-12-02");
    s = recordDailyDone(s, "2026-12-05");
    expect(s).toEqual({ lastDoneDate: "2026-12-05", streak: 1, best: 2 });
  });

  it("shows the streak today and tomorrow, then 0 after a missed day", () => {
    const s = recordDailyDone(recordDailyDone(EMPTY_DAILY, "2026-12-04"), "2026-12-05");
    expect(currentStreak(s, "2026-12-05")).toBe(2);
    expect(currentStreak(s, "2026-12-06")).toBe(2); // still alive until they miss a whole day
    expect(currentStreak(s, "2026-12-07")).toBe(0);
    expect(isDoneToday(s, "2026-12-05")).toBe(true);
    expect(isDoneToday(s, "2026-12-06")).toBe(false);
  });

  it("reads back saved streaks and drops broken ones", () => {
    const s = recordDailyDone(EMPTY_DAILY, "2026-12-05");
    expect(parseDailyState(JSON.stringify(s))).toEqual(s);
    expect(parseDailyState(null)).toEqual(EMPTY_DAILY);
    expect(parseDailyState("oops")).toEqual(EMPTY_DAILY);
    expect(parseDailyState(JSON.stringify({ lastDoneDate: "yesterday", streak: 3, best: 3 }))).toEqual(EMPTY_DAILY);
    expect(parseDailyState(JSON.stringify({ lastDoneDate: null, streak: -1, best: 0 }))).toEqual(EMPTY_DAILY);
  });
});

describe("daily challenge content", () => {
  it.each(DAILY_CHALLENGES.map((c) => [c.id, c] as const))(
    "%s has one right answer, unique option ids, feedback on every option, and a hint",
    (_id, c) => {
      expect(c.options.filter((o) => o.correct)).toHaveLength(1);
      expect(new Set(c.options.map((o) => o.id)).size).toBe(c.options.length);
      for (const o of c.options) expect(o.feedback.length).toBeGreaterThan(0);
      expect(c.hint?.length).toBeGreaterThan(0);
    },
  );

  it("has unique challenge ids", () => {
    expect(new Set(DAILY_CHALLENGES.map((c) => c.id)).size).toBe(DAILY_CHALLENGES.length);
  });
});
