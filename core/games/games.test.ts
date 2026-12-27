// Checks the content of all 100 games, and plays them to prove that good play wins and careless
// play loses.

import { describe, expect, it } from "vitest";
import { seededRandom } from "../lesson/shuffle";
import { getLesson } from "../course/catalog";
import { GAMES, nextGame } from "./catalog";
import { parseGameScores, recordGame } from "./progress";
import {
  CASE_CHECKS, RUN_START, RUN_TURNS, RUSH_CARDS, SURE, TARGET, TRUST_ROUNDS, TRUST_START, bestLine, bestTraining,
  caseScore, runTurn, trainScore, trustPoints, tuneItems, tuneScore, type RunState,
} from "./rules";
import { PLACES, type CaseGame, type Game, type Move, type RunGame, type RushGame, type TrainGame, type TrustGame, type TuneGame } from "./types";

const kind = <G extends Game>(k: G["kind"]) => GAMES.filter((g) => g.kind === k) as unknown as G[];
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

describe("the list", () => {
  it("has 100 games with different ids and titles", () => {
    expect(GAMES).toHaveLength(100);
    expect(new Set(GAMES.map((g) => g.id)).size).toBe(100);
    expect(new Set(GAMES.map((g) => g.title)).size).toBe(100);
  });
  it("has at least 10 games in every place", () => {
    for (const p of PLACES) expect(GAMES.filter((g) => g.place === p.id).length, p.id).toBeGreaterThanOrEqual(10);
  });
  it("links every game to a real lesson", () => {
    for (const g of GAMES) {
      const [m, l] = g.lesson.split(".").map(Number);
      expect(getLesson(m, l), `${g.id} -> ${g.lesson}`).toBeTruthy();
    }
  });
  it("uses ids that fit in a web address, and next wraps around", () => {
    for (const g of GAMES) expect(g.id).toMatch(/^[a-z0-9-]{2,40}$/);
    expect(nextGame(GAMES[99].id).id).toBe(GAMES[0].id);
  });
  it("has no em dashes or leftover blanks", () => {
    const text = JSON.stringify(GAMES);
    expect(text).not.toMatch(/—|TODO|undefined/);
  });
});

describe("run it", () => {
  function play(g: RunGame, seed: number, choose: (moves: Move[], s: RunState, r: () => number) => Move) {
    const r = seededRandom(seed);
    let s = RUN_START;
    const start = Math.floor(r() * g.events.length);
    for (let t = 0; t < RUN_TURNS; t++) {
      const e = g.events[(start + t) % g.events.length];
      s = runTurn(s, choose(e.choices.map((c) => c.move), s, r), r).after;
    }
    return s.progress;
  }
  const winRate = (g: RunGame, choose: Parameters<typeof play>[2]) =>
    mean(Array.from({ length: 400 }, (_, i) => (play(g, i * 7919 + 1, choose) >= TARGET.run ? 1 : 0)));

  it("has 6 events with 2 or 3 different choices, and careful play is always possible", () => {
    for (const g of kind<RunGame>("run")) {
      expect(g.events, g.id).toHaveLength(6);
      for (const e of g.events) {
        const moves = e.choices.map((c) => c.move);
        expect(new Set(moves).size, `${g.id}: ${e.text}`).toBe(moves.length);
        expect(moves.length).toBeGreaterThanOrEqual(2);
        expect(moves, `${g.id}: ${e.text}`).toContain("careful");
      }
    }
  });
  it("rewards thinking: careful play usually wins, rushing and stalling lose", () => {
    const pick = (order: Move[]) => (moves: Move[]) => order.find((m) => moves.includes(m))!;
    for (const g of kind<RunGame>("run")) {
      expect(winRate(g, pick(["careful"])), `${g.id} careful`).toBeGreaterThan(0.6);
      expect(winRate(g, pick(["reckless", "fast", "careful"])), `${g.id} rushing`).toBeLessThan(0.3);
      expect(winRate(g, (m, _s, r) => m[Math.floor(r() * m.length)]), `${g.id} random`).toBeLessThan(0.45);
    }
  });
});

describe("set the dial", () => {
  it("has 5 days, and following the news beats one fixed setting", () => {
    for (const g of kind<TuneGame>("tune")) {
      expect(g.days, g.id).toHaveLength(5);
      const best: number[] = [];
      const fixed: number[] = [];
      const lazy: number[] = [];
      for (let seed = 1; seed <= 60; seed++) {
        const days = g.days.map((d, i) => tuneItems(d, seededRandom(seed * 100 + i)));
        best.push(mean(days.map((items) => tuneScore(g, items, bestLine(g, items).line))));
        fixed.push(mean(days.map((items) => tuneScore(g, items, 50))));
        lazy.push(mean(days.map((items) => tuneScore(g, items, 0))));
      }
      expect(mean(best), g.id).toBe(100);
      expect(mean(fixed), `${g.id} fixed`).toBeLessThan(TARGET.tune);
      expect(mean(lazy), `${g.id} flag everything`).toBeLessThan(20);
    }
  });
});

describe("train it", () => {
  it("has shares that add up, one useless choice, and an even split that falls short", () => {
    for (const g of kind<TrainGame>("train")) {
      expect(g.groups.reduce((s, x) => s + x.share, 0), g.id).toBe(100);
      expect(g.groups.filter((x) => x.share === 0), g.id).toHaveLength(1);
      expect(trainScore(g, bestTraining(g.groups))).toBe(100);
      const easy = g.groups.reduce((a, b) => (b.share > a.share ? b : a));
      expect(trainScore(g, g.groups.map((x) => (x === easy ? 24 : 0))), g.id).toBeLessThan(50);
      expect(trainScore(g, [5, 5, 5, 4, 5]), `${g.id} even`).toBeLessThan(TARGET.train);
    }
  });
});

describe("beat the clock, trust or doubt, crack the case", () => {
  it("has enough cards in both piles", () => {
    for (const g of kind<RushGame>("rush")) {
      expect(g.cards.length, g.id).toBeGreaterThanOrEqual(RUSH_CARDS);
      expect(g.cards.filter((c) => c.bin === 0).length, g.id).toBe(7);
      expect(new Set(g.cards.map((c) => c.text)).size).toBe(g.cards.length);
    }
  });
  it("rewards being right about how sure you are", () => {
    for (const g of kind<TrustGame>("trust")) {
      expect(g.rounds.length, g.id).toBe(TRUST_ROUNDS + 1);
      const right = g.rounds.filter((r) => r.right).length;
      expect(right, g.id).toBeGreaterThanOrEqual(3);
      expect(right, g.id).toBeLessThanOrEqual(5);
    }
    const run = (rightCount: number, sure: number) => {
      let s = TRUST_START;
      for (let i = 0; i < TRUST_ROUNDS; i++) s = trustPoints(s, i < rightCount, sure);
      return s;
    };
    expect(run(7, 2)).toBe(100);
    expect(run(7, 1)).toBeGreaterThanOrEqual(TARGET.trust);
    // Always believing the AI, and always being certain about it, never reaches the goal.
    expect(run(4, 2)).toBeLessThan(TARGET.trust);
    expect(SURE.every((s, i) => i === 0 || s.lose > s.win)).toBe(true);
  });
  it("has three cases with four checks each, and not enough checks for all of them", () => {
    for (const g of kind<CaseGame>("case")) {
      expect(g.cases, g.id).toHaveLength(3);
      for (const c of g.cases) expect(c.checks, c.post).toHaveLength(4);
      expect(CASE_CHECKS).toBeLessThan(12);
      const answers = g.cases.map((c) => c.answer);
      expect(new Set(answers).size, `${g.id} always has the same answer`).toBe(2);
      expect(caseScore(g, answers, [2, 2, 2])).toBe(100);
      expect(caseScore(g, answers, [6, 0, 0])).toBe(90);
      expect(caseScore(g, [answers[0], 1 - answers[1], 1 - answers[2]], [2, 2, 2])).toBeLessThan(TARGET.case);
    }
  });
});

describe("saved scores", () => {
  it("keeps the best score and drops anything broken", () => {
    expect(recordGame({ a1: 80 }, "a1", 60)).toEqual({ a1: 80 });
    expect(recordGame({ a1: 80 }, "a1", 95)).toEqual({ a1: 95 });
    expect(parseGameScores('{"math-buddy":70,"BAD ID":5,"x-y":101,"z-z":"9"}')).toEqual({ "math-buddy": 70 });
    expect(parseGameScores("not json")).toEqual({});
    expect(parseGameScores("[1]")).toEqual({});
  });
});
