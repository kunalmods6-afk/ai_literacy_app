// Short helpers so the game content files read like a script instead of a pile of brackets.

import type { CaseFile, Check, Move, Place, RunChoice, RunEvent, RushCard, TrainGroup, TrustRound, TuneDay } from "./types";

export const base = (id: string, place: Place, title: string, blurb: string, role: string, lesson: string, takeaway: string) => ({
  id, place, title, blurb, role, lesson, takeaway,
});

const choice = (move: Move) => (text: string, result: string): RunChoice => ({ text, move, result });
export const careful = choice("careful");
export const fast = choice("fast");
export const slow = choice("slow");
export const reckless = choice("reckless");
export const ev = (text: string, ...choices: RunChoice[]): RunEvent => ({ text, choices });

export const day = (text: string, bad: number, badAt: number, goodAt: number): TuneDay => ({ text, bad, badAt, goodAt });
export const group = (name: string, note: string, share: number, hard: number): TrainGroup => ({ name, note, share, hard });

export const cards = (bin: 0 | 1, list: [text: string, why: string][]): RushCard[] => list.map(([text, why]) => ({ text, bin, why }));

export const yes = (ask: string, answer: string, why: string): TrustRound => ({ ask, answer, right: true, why });
export const no = (ask: string, answer: string, why: string): TrustRound => ({ ask, answer, right: false, why });

export const file = (post: string, checks: [string, string][], verdicts: [string, string], answer: 0 | 1, why: string): CaseFile => ({
  post, checks: checks.map(([label, finding]): Check => ({ label, finding })), verdicts, answer, why,
});
