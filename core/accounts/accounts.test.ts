import { describe, expect, it } from "vitest";
import {
  CONSENT_NOTICE_VERSION,
  consentIsCurrent,
  NO_LOCK,
  SIGNUPS_PER_HOUR,
  birthYearOptions,
  isSurelyOldEnough,
  nextSignupWindow,
  afterFailedLogin,
  checkPin,
  cleanFirstName,
  isLocked,
  cleanUsername,
  isUsernameFormat,
  usernameKey,
} from "./accounts";
import { mergeDaily, mergeProgress, mergeQuizResults } from "./merge";

describe("usernames", () => {
  it("accepts letters, numbers and _", () => {
    for (const ok of ["Maya_Cat", "pixel42", "abc", "Rocket_Fan_2013", "EagerLynx678"]) {
      expect(cleanUsername(ok)).toEqual({ ok: true, username: ok });
    }
    expect(cleanUsername("  spaced  ")).toEqual({ ok: true, username: "spaced" });
  });
  it("rejects bad lengths, symbols, emails and spaces", () => {
    expect(cleanUsername("ab")).toEqual({ ok: false, problem: "length" });
    expect(cleanUsername("a".repeat(17))).toEqual({ ok: false, problem: "length" });
    for (const bad of ["maya lopez", "maya@mail", "555-1234", "hi!", "<b>x"]) {
      expect(cleanUsername(bad)).toEqual({ ok: false, problem: "characters" });
    }
    expect(cleanUsername("5551234")).toEqual({ ok: false, problem: "needs-letter" });
  });
  it("blocks obvious rude words, even disguised, but not normal words", () => {
    for (const bad of ["shit_head", "Sh1tHead", "b_i_t_c_h", "SiteAdmin"]) {
      expect(cleanUsername(bad)).toEqual({ ok: false, problem: "not-allowed" });
    }
    for (const ok of ["class_clown", "grass_hopper", "skill_master"]) expect(cleanUsername(ok).ok).toBe(true);
  });
  it("won't let the first name go in the username", () => {
    expect(cleanUsername("Maya2013", "Maya")).toEqual({ ok: false, problem: "has-name" });
    expect(cleanUsername("cool_maya", "maya")).toEqual({ ok: false, problem: "has-name" });
    expect(cleanUsername("RocketFan", "Maya").ok).toBe(true);
  });
  it("compares without caring about capitals", () => {
    expect(usernameKey(" Maya_Cat ")).toBe("maya_cat");
    expect(isUsernameFormat("Maya_Cat")).toBe(true);
    expect(isUsernameFormat("x; drop table")).toBe(false);
  });
});

describe("PINs", () => {
  it("needs exactly 4 digits", () => {
    expect(checkPin("123")).toBe("length");
    expect(checkPin("12a4")).toBe("length");
    expect(checkPin("48201")).toBe("length");
  });

  it("refuses easy-to-guess PINs", () => {
    for (const pin of ["0000", "7777", "1234", "6789", "9876", "3210"]) expect(checkPin(pin)).toBe("too-easy");
  });

  it("accepts other PINs", () => {
    for (const pin of ["4821", "1357", "0912", "1123"]) expect(checkPin(pin)).toBeNull();
  });
});

describe("sign-in lockout", () => {
  const now = new Date("2026-12-05T18:00:00Z");

  it("locks for 15 minutes after 5 wrong PINs in a row", () => {
    let lock = NO_LOCK;
    for (let i = 0; i < 4; i++) {
      lock = afterFailedLogin(lock, now);
      expect(isLocked(lock, now)).toBe(false);
    }
    lock = afterFailedLogin(lock, now);
    expect(isLocked(lock, now)).toBe(true);
    expect(isLocked(lock, new Date(now.getTime() + 14 * 60_000))).toBe(true);
    expect(isLocked(lock, new Date(now.getTime() + 16 * 60_000))).toBe(false);
  });

  it("a wrong PIN while locked starts a fresh lock", () => {
    const locked = { failures: 0, lockedUntil: new Date(now.getTime() + 60_000).toISOString() };
    const again = afterFailedLogin(locked, now);
    expect(Date.parse(again.lockedUntil!)).toBe(now.getTime() + 15 * 60_000);
  });
});

describe("merging browser saves with account saves", () => {
  const lesson = (bestScore: number, completedAt: string) => ({ completed: true, bestScore, total: 6, completedAt });

  it("keeps every finished lesson and the better score", () => {
    const merged = mergeProgress(
      { "what-is-ai": lesson(4, "2026-12-01"), "pros-vs-cons": lesson(5, "2026-12-02") },
      { "what-is-ai": lesson(6, "2026-11-30"), "coding-vs-ai": lesson(3, "2026-12-03") },
    );
    expect(merged["what-is-ai"]?.bestScore).toBe(6);
    expect(Object.keys(merged).sort()).toEqual(["coding-vs-ai", "pros-vs-cons", "what-is-ai"]);
  });

  it("keeps the better quiz score", () => {
    const a = { "ai-basics": { bestScore: 9, total: 12, completedAt: "2026-12-01" } };
    const b = { "ai-basics": { bestScore: 11, total: 12, completedAt: "2026-11-01" } };
    expect(mergeQuizResults(a, b)["ai-basics"]?.bestScore).toBe(11);
    expect(mergeQuizResults(a, {})).toEqual(a);
  });

  it("keeps the most recent streak and the best ever", () => {
    expect(
      mergeDaily(
        { lastDoneDate: "2026-12-05", streak: 1, best: 2 },
        { lastDoneDate: "2026-12-03", streak: 7, best: 7 },
      ),
    ).toEqual({ lastDoneDate: "2026-12-05", streak: 1, best: 7 });
    expect(
      mergeDaily({ lastDoneDate: null, streak: 0, best: 0 }, { lastDoneDate: "2026-12-04", streak: 3, best: 3 }),
    ).toEqual({ lastDoneDate: "2026-12-04", streak: 3, best: 3 });
    expect(
      mergeDaily({ lastDoneDate: "2026-12-05", streak: 2, best: 2 }, { lastDoneDate: "2026-12-05", streak: 4, best: 4 }),
    ).toEqual({ lastDoneDate: "2026-12-05", streak: 4, best: 4 });
  });
});

describe("parseSaved", () => {
  it("reads good data and drops broken data", async () => {
    const { parseSaved } = await import("./merge");
    const good = {
      progress: { "what-is-ai": { completed: true, bestScore: 5, total: 6, completedAt: "2026-12-01" } },
      quiz: {},
      daily: { lastDoneDate: "2026-12-05", streak: 2, best: 2 },
      course: { "2.1": [3, 3] as [number, number] },
    };
    expect(parseSaved(good)).toEqual(good);
    expect(parseSaved(null)).toEqual({ progress: {}, quiz: {}, daily: { lastDoneDate: null, streak: 0, best: 0 }, course: {} });
    expect(parseSaved({ progress: { hacked: 1 }, daily: "x" }).progress).toEqual({});
  });
});

describe("age check (13+ can make their own account)", () => {
  const now = new Date(2026, 11, 5); // 5 Dec 2026

  it("lets clearly-13+ students through", () => {
    expect(isSurelyOldEnough(2013, 11, now)).toBe(true); // turned 13 last month
    expect(isSurelyOldEnough(2000, 1, now)).toBe(true);
  });

  it("sends under-13s to the parent path", () => {
    expect(isSurelyOldEnough(2014, 1, now)).toBe(false); // 12
    expect(isSurelyOldEnough(2013, 12, now)).toBe(false); // 13th birthday this month: day unknown, so ask a parent
  });

  it("treats nonsense input as under 13", () => {
    expect(isSurelyOldEnough(2000, 0, now)).toBe(false);
    expect(isSurelyOldEnough(2000, 13, now)).toBe(false);
    expect(isSurelyOldEnough(Number.NaN, 5, now)).toBe(false);
  });

  it("offers years from age 5 back about 95 years", () => {
    const years = birthYearOptions(now);
    expect(years[0]).toBe(2021);
    expect(years).toContain(2013);
    expect(years.at(-1)).toBe(1926);
  });
});

describe("sign-up limit", () => {
  const now = new Date("2026-12-05T12:00:00Z");

  it("starts a new hour when there's no counter or the old one is over an hour old", () => {
    expect(nextSignupWindow(null, now)).toEqual({ count: 1, windowStart: now.toISOString() });
    expect(nextSignupWindow({ count: 30, windowStart: "2026-12-05T10:59:00Z" }, now)?.count).toBe(1);
  });

  it("counts up within the hour and stops at the limit", () => {
    expect(nextSignupWindow({ count: 4, windowStart: "2026-12-05T11:30:00Z" }, now)?.count).toBe(5);
    expect(nextSignupWindow({ count: SIGNUPS_PER_HOUR, windowStart: "2026-12-05T11:30:00Z" }, now)).toBeNull();
  });
});

describe("first names", () => {
  it("keeps a plain first name", () => {
    expect(cleanFirstName("  Maya ")).toEqual({ ok: true, name: "Maya" });
    expect(cleanFirstName("Mary-Jane")).toEqual({ ok: true, name: "Mary-Jane" });
    expect(cleanFirstName("O’Neil")).toEqual({ ok: true, name: "O'Neil" });
    expect(cleanFirstName("José")).toEqual({ ok: true, name: "José" });
  });
  it("treats blank as no name", () => {
    expect(cleanFirstName("   ")).toEqual({ ok: true, name: null });
  });
  it("rejects last names, numbers, emails and symbols", () => {
    for (const bad of ["Maya Lopez", "555-1234", "maya@mail.com", "Maya1", "<b>", "-Maya", "Maya-"]) {
      expect(cleanFirstName(bad)).toEqual({ ok: false, problem: "characters" });
    }
  });
  it("rejects very long names", () => {
    expect(cleanFirstName("A".repeat(21))).toEqual({ ok: false, problem: "too-long" });
    expect(cleanFirstName("A".repeat(20)).ok).toBe(true);
  });
});

describe("parent consent", () => {
  it("counts only consent to the current notice", () => {
    expect(consentIsCurrent(CONSENT_NOTICE_VERSION)).toBe(true);
    expect(consentIsCurrent("2026-12-05.1")).toBe(false); // agreed to an older notice
    expect(consentIsCurrent(undefined)).toBe(false); // never agreed
    expect(consentIsCurrent(null)).toBe(false);
  });
});
