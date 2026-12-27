// The shapes of the 100 games. There are six kinds of game, each with its own rules
// (core/games/rules.ts); a game itself is only content. Every game ends with a score out of 100
// and a target to reach.

export const PLACES = [
  { id: "school", title: "School", unit: 1 },
  { id: "friends", title: "Friends and phones", unit: 3 },
  { id: "online", title: "Online", unit: 5 },
  { id: "shop", title: "Shopping", unit: 6 },
  { id: "health", title: "Health and safety", unit: 4 },
  { id: "travel", title: "Getting around", unit: 5 },
  { id: "nature", title: "Nature", unit: 2 },
  { id: "work", title: "Work", unit: 3 },
] as const;
export type Place = (typeof PLACES)[number]["id"];

export type GameKind = "run" | "tune" | "train" | "rush" | "trust" | "case";

interface GameBase {
  /** Used in the web address and as the key for the saved best score. Never change it later. */
  id: string;
  place: Place;
  title: string;
  /** One line for the card on the games page. */
  blurb: string;
  /** "You run the school paper." Shown before the game starts. */
  role: string;
  /** The course lesson that explains the idea, like "7.3". */
  lesson: string;
  takeaway: string;
}

/** What a choice does to the three meters. The numbers are in rules.ts. */
export type Move = "careful" | "fast" | "slow" | "reckless";
export interface RunChoice {
  text: string;
  move: Move;
  result: string;
}
export interface RunEvent {
  text: string;
  choices: RunChoice[];
}
/** Run something for five turns: make progress, keep people's trust, keep the risk down. */
export interface RunGame extends GameBase {
  kind: "run";
  turn: string;
  progress: string;
  trust: string;
  events: RunEvent[];
  /** What happens when the risk catches up with you. */
  trouble: string[];
}

export interface TuneDay {
  text: string;
  /** How many of the day's 30 things are the bad kind. */
  bad: number;
  /** The AI's usual suspicion score (0-100) for bad and for fine things. */
  badAt: number;
  goodAt: number;
}
/** Set how strict an AI alarm is each day, trading missed problems against false alarms. */
export interface TuneGame extends GameBase {
  kind: "tune";
  bad: string;
  good: string;
  missed: string;
  falseAlarm: string;
  missCost: number;
  falseCost: number;
  days: TuneDay[];
}

export interface TrainGroup {
  name: string;
  note: string;
  /** Percent of real life this group makes up. 0 = never comes up (a waste of training data). */
  share: number;
  /** How many packs of examples it takes to learn. Bigger is harder. */
  hard: number;
}
/** Spend a limited number of example packs to train an AI that works for everybody. */
export interface TrainGame extends GameBase {
  kind: "train";
  ai: string;
  unit: string;
  groups: TrainGroup[];
}

export interface RushCard {
  text: string;
  bin: 0 | 1;
  why: string;
}
/** Sort cards into two piles before the clock runs out. */
export interface RushGame extends GameBase {
  kind: "rush";
  bins: [string, string];
  cards: RushCard[];
}

export interface TrustRound {
  ask: string;
  answer: string;
  right: boolean;
  why: string;
}
/** Decide whether an AI's answer is right, and how sure you are. */
export interface TrustGame extends GameBase {
  kind: "trust";
  ai: string;
  rounds: TrustRound[];
}

export interface Check {
  label: string;
  finding: string;
}
export interface CaseFile {
  post: string;
  checks: Check[];
  verdicts: [string, string];
  answer: 0 | 1;
  why: string;
}
/** Three cases, only six checks to spend. Find out what's true. */
export interface CaseGame extends GameBase {
  kind: "case";
  cases: CaseFile[];
}

export type Game = RunGame | TuneGame | TrainGame | RushGame | TrustGame | CaseGame;
