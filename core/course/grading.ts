// Scoring rules for every activity engine. Plain TypeScript, unit-tested in grading.test.ts.

import type {
  BuildActivity,
  ChoiceRound,
  MatchActivity,
  NeuronSim,
  ScenarioActivity,
  SortActivity,
  SpotActivity,
} from "./types";

export interface Score {
  correct: number;
  total: number;
}

export function scoreSort(activity: SortActivity, answers: Record<string, string>): Score {
  const correct = activity.items.filter((it) => answers[it.id] === it.bin).length;
  return { correct, total: activity.items.length };
}

/** `answers` maps each pair id to the pair id whose right-hand side the student picked. */
export function scoreMatch(activity: MatchActivity, answers: Record<string, string>): Score {
  const correct = activity.pairs.filter((p) => answers[p.id] === p.id).length;
  return { correct, total: activity.pairs.length };
}

export function isRightOption(round: ChoiceRound, optionId: string): boolean {
  return round.check.options.some((o) => o.id === optionId && o.correct);
}

export function scoreRounds(rounds: ChoiceRound[], answers: Record<string, string>): Score {
  const correct = rounds.filter((r) => isRightOption(r, answers[r.id])).length;
  return { correct, total: rounds.length };
}

/** `answers` maps each round id to the index of the piece the student tapped. */
export function scoreSpot(activity: SpotActivity, answers: Record<string, number>): Score {
  const correct = activity.rounds.filter((r) => r.parts[answers[r.id]]?.wrong === true).length;
  return { correct, total: activity.rounds.length };
}

export function scoreScenario(activity: ScenarioActivity, answers: Record<string, string>): Score {
  const correct = activity.scenes.filter((s) => s.choices.some((c) => c.id === answers[s.id] && c.best)).length;
  return { correct, total: activity.scenes.length };
}

export interface BuildReport {
  points: number;
  max: number;
  /** "strong" = most picks were the most careful choice. */
  level: "strong" | "good" | "rethink";
}

export function scoreBuild(activity: BuildActivity, picks: Record<string, string>): BuildReport {
  let points = 0;
  for (const slot of activity.slots) {
    points += slot.options.find((o) => o.id === picks[slot.id])?.points ?? 0;
  }
  const max = activity.slots.length * 2;
  const ratio = max ? points / max : 0;
  return { points, max, level: ratio >= 0.8 ? "strong" : ratio >= 0.5 ? "good" : "rethink" };
}

/** Build activities save as "points out of max" so the score looks like the other lessons. */
export function buildScore(report: BuildReport): Score {
  return { correct: report.points, total: report.max };
}

// ---------- Neuron simulator ----------

/** Adds up the weights of the inputs that are switched on. */
export function neuronTotal(weights: Record<string, number>, on: readonly string[]): number {
  return on.reduce((sum, id) => sum + (weights[id] ?? 0), 0);
}

export function neuronFires(weights: Record<string, number>, threshold: number, on: readonly string[]): boolean {
  return neuronTotal(weights, on) >= threshold;
}

/** How many of the examples the neuron currently gets right. */
export function neuronAgreement(sim: NeuronSim, weights: Record<string, number>): Score {
  const correct = sim.examples.filter((e) => neuronFires(weights, sim.threshold, e.on) === e.want).length;
  return { correct, total: sim.examples.length };
}

/** Is there any setting of whole-number weights from −2 to 2 that gets every example right? */
export function neuronSolvable(sim: NeuronSim): boolean {
  const ids = sim.inputs.map((i) => i.id);
  const values = [-2, -1, 0, 1, 2];
  const total = values.length ** ids.length;
  for (let n = 0; n < total; n++) {
    const w: Record<string, number> = {};
    let rest = n;
    for (const id of ids) {
      w[id] = values[rest % values.length];
      rest = Math.floor(rest / values.length);
    }
    const s = neuronAgreement(sim, w);
    if (s.correct === s.total) return true;
  }
  return false;
}

// ---------- Pixel simulator ----------

/** Turns rows like "0110" into rows of numbers, the way a computer stores a black-and-white picture. */
export function pixelNumbers(rows: readonly string[]): number[][] {
  return rows.map((r) => [...r].map((c) => (c === "1" ? 1 : 0)));
}
