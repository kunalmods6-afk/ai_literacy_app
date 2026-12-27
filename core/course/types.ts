// Shapes for the full course (Modules 2-30). Plain data: no React, so a future mobile app can reuse it.
//
// Every lesson is a content file: a few short "learn + quick check" steps (the same LessonStep
// Module 1 uses), then ONE hands-on activity built from a reusable engine below. Adding a lesson
// means writing data, not a new game. See docs/full-course-plan.md for the plan.

import type { LessonStep, QuickCheck } from "../lesson/types";

export type { LessonStep, QuickCheck };

// ---------- Activity engines ----------

/** SORT: put each card into the right bin. */
export interface SortActivity {
  kind: "sort";
  prompt: string;
  bins: { id: string; label: string; emoji: string }[];
  items: { id: string; emoji: string; text: string; bin: string; why: string }[];
}

/** MATCH: for each item on the left, pick its partner from the right-hand list. */
export interface MatchActivity {
  kind: "match";
  prompt: string;
  pairs: { id: string; emoji: string; left: string; right: string; why: string }[];
}

/** One multiple-choice round, used by PREDICT and by the questions after a simulator. */
export interface ChoiceRound {
  id: string;
  emoji: string;
  /** The situation, shown above the question. */
  setup: string;
  check: QuickCheck;
  /** Optional picture shown with the setup: "tree" in lesson 8.1 means FIGURES["8.1.tree"] in core/figures. */
  picture?: string;
}

/** PREDICT: guess what will happen, then see what really happens (the feedback is the reveal). */
export interface PredictActivity {
  kind: "predict";
  prompt: string;
  rounds: ChoiceRound[];
}

/** SPOT: tap the one part of a text that's wrong. */
export interface SpotActivity {
  kind: "spot";
  prompt: string;
  rounds: {
    id: string;
    emoji: string;
    title: string;
    /** The text, in tappable pieces. Exactly one piece has `wrong: true`. */
    parts: { text: string; wrong?: true }[];
    explain: string;
  }[];
}

/** SCENARIO: short stories where you choose what to do. Each choice has an outcome written ahead of time. */
export interface ScenarioActivity {
  kind: "scenario";
  prompt: string;
  scenes: {
    id: string;
    emoji: string;
    story: string;
    question: string;
    choices: { id: string; text: string; best: boolean; outcome: string }[];
  }[];
}

/** BUILD: pick one option for each part of a design, then get a report card. */
export interface BuildActivity {
  kind: "build";
  prompt: string;
  /** What's being built, e.g. "Your class AI rulebook". */
  title: string;
  slots: {
    id: string;
    label: string;
    options: { id: string; emoji: string; text: string; points: 0 | 1 | 2; note: string }[];
  }[];
}

/**
 * Simulators. Each one is something to play with first (not scored), followed by
 * questions about what the student saw (scored).
 */
export type SimActivity =
  | {
      kind: "sim";
      sim: SliderSim | StepperSim | ChainSim | NeuronSim | PixelSim | TicTacToeSim | WorldSim;
      prompt: string;
      questions: ChoiceRound[];
    };

/** Drawings that change with a slider. Like the ones below, they're worked out in simPictures.ts. */
export type SliderPicture = "threshold" | "fishing" | "words" | "feed";

/** A slider whose setting shows prepared results, like a "temperature" or a threshold. */
export interface SliderSim {
  type: "slider";
  label: string;
  /** Words shown at the left and right ends of the slider. */
  ends: [string, string];
  picture: SliderPicture;
  /** One caption per slider position, in order. */
  states: { value: string; title: string; text: string }[];
}

/** Drawings that change with every step. core/course/simPictures.ts works out what they show. */
export type SimPicture = "learning" | "neighbors" | "clusters" | "robot" | "hill" | "noise" | "search" | "starlight";

/** Step through prepared frames of a process, one press at a time. */
export interface StepperSim {
  type: "stepper";
  /** One drawing for the whole activity, with a frame for each of its steps. */
  picture?: SimPicture;
  frames: {
    title: string;
    text: string;
    /** Keep the same bars in the same order in every frame, so students can watch them grow and shrink. */
    bars?: { label: string; percent: number }[];
    chips?: { emoji: string; label: string }[];
  }[];
}

/** Grow little game worlds from seeds. The student picks the seed; the rules never change. */
export interface WorldSim {
  type: "world";
  seeds: number[];
}

/** Build a sentence (or a path) by picking the next piece from prepared choices with chances. */
export interface ChainSim {
  type: "chain";
  start: string;
  /** Node id -> choices. Each choice adds `text` and moves to `next` (or ends if absent). */
  nodes: Record<string, { text: string; percent: number; next?: string; note?: string }[]>;
  first: string;
}

/** One artificial neuron: switch inputs on/off, set weights, see if it fires. */
export interface NeuronSim {
  type: "neuron";
  question: string;
  inputs: { id: string; label: string; emoji: string }[];
  /** Starting weights (−2 to 2) and the threshold the total must reach to say "yes". */
  weights: Record<string, number>;
  threshold: number;
  /** Examples with the answer we want. Students tune weights until the neuron agrees with all. */
  examples: { id: string; on: string[]; want: boolean; label: string }[];
}

/** Draw on a small grid and see the numbers a computer stores. */
export interface PixelSim {
  type: "pixel";
  size: number;
  /** Prepared shapes to load: rows of "0"/"1" strings. */
  presets: { name: string; rows: string[] }[];
}

/** Play tic-tac-toe against a computer that looks ahead at every possible move. */
export interface TicTacToeSim {
  type: "tictactoe";
}

export type Activity =
  | SortActivity
  | MatchActivity
  | PredictActivity
  | SpotActivity
  | ScenarioActivity
  | BuildActivity
  | SimActivity;

export type ActivityKind = Activity["kind"];

// ---------- Lessons, modules, units ----------

export interface CourseLesson {
  /** "m.l", like "2.1". Also the progress key. */
  id: string;
  number: number;
  title: string;
  icon: string;
  summary: string;
  /** Learning goals, written to follow "Students can …": the guide for grown-ups shows them that way. */
  goals: string[];
  steps: LessonStep[];
  /** Name of the activity, shown on the button, e.g. "Fool the AI". */
  activityTitle: string;
  activity: Activity;
  takeaways: string[];
}

export interface CourseModuleDef {
  number: number;
  title: string;
  icon: string;
  question: string;
  summary: string;
  lessons: CourseLesson[];
}

export interface CourseUnit {
  number: number;
  title: string;
  question: string;
  modules: number[];
}
