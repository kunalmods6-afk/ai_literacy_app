// The rules of the six kinds of game: pure math, no screens, so a future app can reuse it.
// Anything random takes a `random` function, so tests can replay a game exactly.

import type { CaseGame, Game, GameKind, Move, TrainGame, TrainGroup, TuneDay, TuneGame } from "./types";

const clamp = (n: number, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, n));

/** The score you need to reach the goal. */
export const TARGET: Record<GameKind, number> = { run: 65, tune: 70, train: 95, rush: 75, trust: 65, case: 70 };

export const KIND_INFO: Record<GameKind, { name: string; skill: string; /** The color: each kind of game borrows one unit's. */ unit: number; how: string[] }> = {
  run: {
    name: "Run it",
    unit: 1,
    skill: "Weigh speed against risk",
    how: ["Five turns. Each one brings something to decide.", "Your choice moves three numbers: progress, trust and risk.", "Risk is the chance that something goes wrong that turn. Low is good."],
  },
  tune: {
    name: "Set the dial",
    unit: 2,
    skill: "Balance misses and false alarms",
    how: ["Five days. The AI gives everything a suspicion score from 0 to 100.", "You set the line. Anything at or above it sets off the alarm.", "Read the day's news, move the line, then see what got caught."],
  },
  train: {
    name: "Train it",
    unit: 3,
    skill: "Choose good training data",
    how: ["Three rounds, with 8 packs of examples to hand out in each.", "After each round, a test shows how well the AI does for every group.", "Your score counts the average and the group that does worst."],
  },
  rush: {
    name: "Beat the clock",
    unit: 4,
    skill: "Spot it fast",
    how: ["Twelve cards, 75 seconds.", "Send each card to one of the two piles.", "The clock stops while you read about a miss."],
  },
  trust: {
    name: "Trust or doubt",
    unit: 5,
    skill: "Know how sure to be",
    how: ["Seven answers from an AI. Some are right and some aren't.", "Decide if you believe it, then say how sure you are.", "Being sure pays more when you're right and costs more when you're wrong."],
  },
  case: {
    name: "Crack the case",
    unit: 6,
    skill: "Check before you believe",
    how: ["Three cases, but only six checks for all of them.", "Spend checks to find clues, then give your verdict.", "Look into every case at least once for bonus points."],
  },
};

/* ── Run it ── */

export const RUN_TURNS = 5;
export const MOVES: Record<Move, { progress: number; trust: number; risk: number }> = {
  careful: { progress: 14, trust: 8, risk: -8 },
  fast: { progress: 19, trust: -6, risk: 18 },
  slow: { progress: 6, trust: 4, risk: -12 },
  reckless: { progress: 21, trust: -12, risk: 30 },
};
export const TROUBLE = { progress: -14, trust: -10, risk: -10 };

export interface RunState {
  progress: number;
  trust: number;
  risk: number;
}
export const RUN_START: RunState = { progress: 0, trust: 50, risk: 15 };

export interface RunTurn {
  before: RunState;
  after: RunState;
  /** Something went wrong this turn (included in `after`). */
  trouble: boolean;
}

/** One turn: the choice moves the meters, then the risk decides whether something goes wrong. */
export function runTurn(s: RunState, move: Move, random: () => number): RunTurn {
  const m = MOVES[move];
  // People who trust you help you along: progress is worth up to 25% more (or less).
  const gain = Math.round(m.progress * (0.75 + s.trust / 200));
  const mid = { progress: clamp(s.progress + gain), trust: clamp(s.trust + m.trust), risk: clamp(s.risk + m.risk) };
  const trouble = random() * 100 < mid.risk;
  const after = trouble
    ? { progress: clamp(mid.progress + TROUBLE.progress), trust: clamp(mid.trust + TROUBLE.trust), risk: clamp(mid.risk + TROUBLE.risk) }
    : mid;
  return { before: s, after, trouble };
}

/* ── Set the dial ── */

export interface TuneItem {
  bad: boolean;
  score: number;
}
export const TUNE_ITEMS = 30;

/** The day's 30 things with the AI's suspicion score for each: a spread around the usual score. */
export function tuneItems(day: TuneDay, random: () => number): TuneItem[] {
  const spread = (at: number) => Math.round(clamp(at + (random() + random() + random() - 1.5) * 34, 1, 99));
  return Array.from({ length: TUNE_ITEMS }, (_, i) => ({ bad: i < day.bad, score: spread(i < day.bad ? day.badAt : day.goodAt) }));
}

export function tuneCost(game: Pick<TuneGame, "missCost" | "falseCost">, items: readonly TuneItem[], line: number) {
  const missed = items.filter((i) => i.bad && i.score < line).length;
  const falseAlarms = items.filter((i) => !i.bad && i.score >= line).length;
  const caught = items.filter((i) => i.bad).length - missed;
  return { missed, falseAlarms, caught, cost: missed * game.missCost + falseAlarms * game.falseCost };
}

export function bestLine(game: Pick<TuneGame, "missCost" | "falseCost">, items: readonly TuneItem[]) {
  let best = { line: 50, cost: Infinity };
  // Check lines from the middle outward, so ties go to the most ordinary setting.
  for (let d = 0; d <= 50; d++) {
    for (const line of [50 - d, 50 + d]) {
      const { cost } = tuneCost(game, items, line);
      if (cost < best.cost) best = { line, cost };
    }
  }
  return best;
}

/** 100 = the best possible line. 0 = no better than having no AI (flagging nothing, or everything). */
export function tuneScore(game: Pick<TuneGame, "missCost" | "falseCost">, items: readonly TuneItem[], line: number): number {
  const best = bestLine(game, items).cost;
  const useless = Math.min(tuneCost(game, items, 0).cost, tuneCost(game, items, 101).cost);
  if (useless <= best) return 100;
  return Math.round(clamp(100 * (1 - (tuneCost(game, items, line).cost - best) / (useless - best))));
}

/* ── Train it ── */

export const TRAIN_ROUNDS = 3;
export const TRAIN_PACKS = 8;

/** Percent right for a group after some packs. Starts at a coin flip; every pack helps less than the last. */
export function accuracy(group: Pick<TrainGroup, "hard">, packs: number): number {
  return 50 + 48 * (1 - Math.exp(-packs / group.hard));
}

export function trainResult(groups: readonly TrainGroup[], packs: readonly number[]) {
  const real = groups.map((g, i) => ({ g, acc: accuracy(g, packs[i] ?? 0) })).filter((x) => x.g.share > 0);
  const overall = real.reduce((s, x) => s + (x.acc * x.g.share) / 100, 0);
  const worst = Math.min(...real.map((x) => x.acc));
  return { overall, worst, raw: (overall + worst) / 2 };
}

/** The best way to hand out every pack: give each one to whichever group raises the result most. */
export function bestTraining(groups: readonly TrainGroup[]): number[] {
  const packs = groups.map(() => 0);
  for (let n = 0; n < TRAIN_ROUNDS * TRAIN_PACKS; n++) {
    let pick = 0;
    let top = -Infinity;
    groups.forEach((g, i) => {
      if (g.share === 0) return;
      const next = packs.map((p, j) => (j === i ? p + 1 : p));
      // A tiny nudge toward the weakest group breaks ties when several are equally weak.
      const value = trainResult(groups, next).raw - accuracy(g, packs[i]) / 1000;
      if (value > top) [top, pick] = [value, i];
    });
    packs[pick]++;
  }
  return packs;
}

/** 100 = as good as these packs can possibly make it. */
export function trainScore(game: Pick<TrainGame, "groups">, packs: readonly number[]): number {
  const best = trainResult(game.groups, bestTraining(game.groups)).raw;
  return Math.round(clamp((100 * (trainResult(game.groups, packs).raw - 50)) / (best - 50)));
}

/* ── Beat the clock ── */

export const RUSH_CARDS = 12;
export const RUSH_SECONDS = 75;
export const rushScore = (right: number, total = RUSH_CARDS) => Math.round((100 * right) / total);

/* ── Trust or doubt ── */

export const TRUST_ROUNDS = 7;
export const TRUST_START = 30;
export const SURE = [
  { id: "guess", label: "Just guessing", win: 3, lose: 2 },
  { id: "pretty", label: "Pretty sure", win: 7, lose: 8 },
  { id: "certain", label: "Certain", win: 10, lose: 20 },
] as const;

export function trustPoints(score: number, correct: boolean, sure: number): number {
  const s = SURE[sure];
  return clamp(score + (correct ? s.win : -s.lose));
}

/* ── Crack the case ── */

export const CASE_CHECKS = 6;

/** 30 points per right verdict, plus 10 for looking into every case before deciding. */
export function caseScore(game: Pick<CaseGame, "cases">, verdicts: readonly number[], checksUsed: readonly number[]): number {
  const right = game.cases.filter((c, i) => verdicts[i] === c.answer).length;
  return right * 30 + (checksUsed.length === game.cases.length && checksUsed.every((n) => n > 0) ? 10 : 0);
}

export const reachedGoal = (game: Pick<Game, "kind">, score: number) => score >= TARGET[game.kind];
