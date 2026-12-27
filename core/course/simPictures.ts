// What the simulators draw, worked out by the method each lesson teaches. The captions in the lesson
// files quote these numbers (steps, points, errors), and simPictures.test.ts checks that they match.
// No React here: StepPicture.tsx and SliderPicture.tsx in components/course/ do the drawing.

import { chance, downhill, search } from "../figures/worked";
import { joinNearest, moveCenters, type Dot } from "../lab/groups";
import type { SimPicture, SliderPicture } from "./types";

/** How many steps each picture has. The lesson needs one caption for each. */
export const PICTURE_STEPS: Record<SimPicture, number> = { learning: 5, neighbors: 4, clusters: 6, robot: 4, hill: 5, noise: 4, search: 5, starlight: 4 };
/** How many places each picture's slider can stop. */
export const SLIDER_STEPS: Record<SliderPicture, number> = { threshold: 4, fishing: 4, words: 4, feed: 4 };

// ---------- 7.4 The threshold slider ----------

/** Where the line is at each stop, in percent. Emails the filter is at least this sure about go to spam. */
export const THRESHOLDS = [30, 50, 70, 90];
/** 100 made-up emails by how sure the filter is that they're spam: how many are in each 5% slice, from 0 to 100. */
const REAL_EMAILS = [15, 14, 12, 10, 8, 6, 4, 3, 2, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0];
const SPAM_EMAILS = [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 1, 2, 3, 4, 6];

export interface Email {
  spam: boolean;
  /** Which 5% slice it's in, from 0, and how high up in that slice's stack. */
  slice: number;
  up: number;
}
export const EMAILS: Email[] = REAL_EMAILS.flatMap((real, slice) =>
  Array.from({ length: real + SPAM_EMAILS[slice] }, (_, up) => ({ spam: up >= real, slice, up })),
);
export const isFlagged = (e: Email, threshold: number) => e.slice * 5 >= threshold;

// ---------- 7.5 Training rounds ----------

/** A model's scores as it trains. After round 10 it starts memorizing. */
export const LEARNING = { rounds: [0, 1, 5, 10, 30], training: [33, 65, 86, 91, 99], test: [33, 62, 83, 86, 79] };

// ---------- 8.4 Nearest neighbors ----------

export interface Fruit {
  kind: "lemon" | "orange";
  x: number;
  y: number;
}
/** Size goes left to right, sweetness bottom to top, in the same units, so "close" also looks close. */
export const FRUIT_MAP = { width: 100, height: 76 };
export const FRUIT: Fruit[] = [
  ...[[12, 14], [25, 9], [13, 28], [31, 22], [39, 12]].map(([x, y]): Fruit => ({ kind: "lemon", x, y })),
  ...[[56, 46], [71, 38], [66, 61], [82, 52], [89, 66]].map(([x, y]): Fruit => ({ kind: "orange", x, y })),
];
export const NEW_FRUIT = { x: 39, y: 33 };

export const nearestFruit = (count: number) =>
  [...FRUIT].sort((a, b) => Math.hypot(a.x - NEW_FRUIT.x, a.y - NEW_FRUIT.y) - Math.hypot(b.x - NEW_FRUIT.x, b.y - NEW_FRUIT.y)).slice(0, count);

// ---------- 9.2 Clusters ----------

/** Each dot is a student: left to right is the time of day they practice, bottom to top is for how long. */
export const STUDENTS: Dot[] = [
  [0.11, 0.66], [0.17, 0.55], [0.19, 0.75], [0.24, 0.63], [0.27, 0.5], [0.3, 0.71], [0.33, 0.59], [0.22, 0.44], [0.36, 0.8],
  [0.6, 0.36], [0.66, 0.24], [0.69, 0.45], [0.73, 0.33], [0.78, 0.2], [0.8, 0.42], [0.86, 0.3], [0.9, 0.47], [0.71, 0.56],
].map(([x, y]) => ({ x, y }));

export interface ClusterStep {
  centers: Dot[] | null;
  /** Which center each dot belongs to. */
  joined: number[] | null;
}
/** The data, the centers dropped, the dots join, the centers move, and the same again until nothing changes. */
export const CLUSTER_STEPS: ClusterStep[] = (() => {
  const dropped: Dot[] = [{ x: 0.62, y: 0.7 }, { x: 0.9, y: 0.14 }];
  const first = joinNearest(STUDENTS, dropped);
  const moved = moveCenters(STUDENTS, first, dropped);
  const second = joinNearest(STUDENTS, moved);
  const done = { centers: moveCenters(STUDENTS, second, moved), joined: second };
  return [{ centers: null, joined: null }, { centers: dropped, joined: null }, { centers: dropped, joined: first }, { centers: moved, joined: first }, done, done];
})();

// ---------- 10.2 Fishing spots ----------

export type Spot = "A" | "B" | "C";
/** What a spot gives on your first, second, third... day there. A averages 2, B averages 5 and C averages 1. */
const FISH: Record<Spot, number[]> = { A: [2, 2, 3, 1], B: [5, 5, 6, 4], C: [1, 1, 2, 0] };
/** Where you fish on each of the 30 days, for each stop of the slider. */
const PLANS = ["A".repeat(30), `ACB${"B".repeat(12)}A${"B".repeat(14)}`, `AB${"CBAB".repeat(7)}`, "ABC".repeat(10)];

export const FISHING: { spot: Spot; fish: number }[][] = PLANS.map((plan) => {
  const visits: Record<Spot, number> = { A: 0, B: 0, C: 0 };
  return ([...plan] as Spot[]).map((spot) => ({ spot, fish: FISH[spot][visits[spot]++ % 4] }));
});

// ---------- 10.1 A robot learning a maze, and 14.1 a mouse searching the same one ----------

/** # is a wall, S the start and G the goal. */
export const SMALL_MAZE = ["S.#.", ".#..", "...#", "#..G"];

export const ROBOT_POINTS = { goal: 10, step: -1, wall: -5 };
/** Three of the robot's tries, move by move: Up, Right, Down, Left. A small letter is a bump into a wall. */
const TRIES = ["RLDDRLRDRULDRLURURUDUDUDdUDLRLRLRLDDUDLRR", "RrLDDRRURLDDR", "DDRRDR"];
const MOVES: Record<string, [number, number]> = { U: [0, -1], R: [1, 0], D: [0, 1], L: [-1, 0] };

export interface RobotTry {
  /** Every square it stood on, as [column, row]. */
  path: [number, number][];
  /** After which step it bumped into a wall, and in which direction. */
  bumps: { after: number; dir: [number, number] }[];
}
export const ROBOT_TRIES: RobotTry[] = TRIES.map((moves) => {
  const path: [number, number][] = [[0, 0]];
  const bumps: RobotTry["bumps"] = [];
  for (const m of moves) {
    const [dx, dy] = MOVES[m.toUpperCase()];
    const [x, y] = path[path.length - 1];
    if (m === m.toLowerCase()) bumps.push({ after: path.length - 1, dir: [dx, dy] });
    else path.push([x + dx, y + dy]);
  }
  return { path, bumps };
});
/** The robot's points after this many steps. */
export function pointsAfter({ path, bumps }: RobotTry, steps: number) {
  const hit = bumps.filter((b) => b.after <= steps).length;
  return steps * ROBOT_POINTS.step + hit * ROBOT_POINTS.wall + (steps === path.length - 1 ? ROBOT_POINTS.goal : 0);
}
/** What it knows in the end: for every open square, how many steps are left and which way to go. */
export function robotKnows() {
  const flipped = search(SMALL_MAZE.map((row) => row.replace(/[SG]/g, (c) => (c === "S" ? "G" : "S"))), true);
  return SMALL_MAZE.map((row, y) =>
    [...row].map((c, x) => {
      const left = flipped.steps[y][x];
      if (c === "#" || left === null) return null;
      const way = Object.values(MOVES).find(([dx, dy]) => flipped.steps[y + dy]?.[x + dx] === left - 1);
      return { left, way: way ?? null };
    }),
  );
}

/** The search spreads this many steps out in each picture. In the last one, it traces the way back. */
export const SEARCH_REACH = [0, 2, 4, 6, 6];

// ---------- 11.4 Down the error hill ----------

/** The error at this spot on the hill, in percent. 0 is right above the bottom, -1 is where training starts. */
export const errorAt = (x: number) => 8 + 82 * x * x;
const careful = downhill(-1, 0, 0.2, 12);
/** Steps twice as long as they should be land at the same height on the other side, forever. */
const tooBig = downhill(-0.87, 0, 2, 5);
/** The ball's stops, and which of them it visits in each picture. */
export const HILL_STEPS: { stops: number[]; from: number; to: number }[] = [
  { stops: careful, from: 0, to: 0 },
  { stops: careful, from: 0, to: 1 },
  { stops: careful, from: 1, to: 3 },
  { stops: careful, from: 3, to: 12 },
  { stops: tooBig, from: 0, to: 5 },
];

// ---------- 12.4 Temperature ----------

/** How strongly a chatbot leans toward each word after "cat", before the temperature comes in. */
const LEANINGS: [word: string, lean: number][] = [["sat", 3.2], ["slept", 2.4], ["stretched", 1.6], ["composed", 0.4], ["purple", -1.2]];
export const TEMPERATURES = [0.2, 1, 2, 10];
/** The word it picked in each caption's sentence. */
export const PICKED = ["sat", "stretched", "composed", "purple"];

/** The chance of each word, in percent. Real chatbots do this same sum: a high temperature evens out the leanings. */
export function nextWords(temperature: number) {
  const weights = LEANINGS.map(([, lean]) => Math.exp(lean / temperature));
  const total = weights.reduce((a, b) => a + b);
  return LEANINGS.map(([word], i) => ({ word, percent: (weights[i] / total) * 100 }));
}

// ---------- 13.1 From noise to a picture ----------

/** How much of the picture has appeared: steps 0, 10, 30 and 50 out of 50. */
export const NOISE_STEPS = [0, 10, 30, 50].map((step) => step / 50);

// ---------- 24.4 Starlight ----------

export interface Reading {
  /** 0 to 1, from the first reading to the last. */
  time: number;
  /** 1 is this star's normal brightness, 0 is much dimmer. */
  light: number;
}
/** When each dip is, and how long it lasts. Star B is seen up close first, then for longer. */
export const STARLIGHT: { star: string; dips: number[]; wide: number; flicker: boolean }[] = [
  { star: "A", dips: [], wide: 0, flicker: false },
  { star: "B", dips: [0.5], wide: 0.2, flicker: false },
  { star: "B", dips: [0.18, 0.5, 0.82], wide: 0.075, flicker: false },
  { star: "C", dips: [], wide: 0, flicker: true },
];
export function readings(step: number, count = 130): Reading[] {
  const { dips, wide, flicker } = STARLIGHT[step];
  return Array.from({ length: count }, (_, i) => {
    const time = i / (count - 1);
    // A dip has sloping sides: the planet slides in front of the star, then off again.
    const blocked = Math.max(0, ...dips.map((d) => Math.min(1, Math.max(0, (wide / 2 - Math.abs(time - d)) / (wide * 0.16)))));
    // A flickering star changes level at odd moments.
    const slot = Math.floor(time * 17 + chance(Math.floor(time * 6), 3, 8) * 2);
    const jump = flicker ? chance(slot, 5, 21) * 0.62 : 0;
    return { time, light: 0.94 - blocked * 0.6 - jump + (chance(i, step, 4) - 0.5) * 0.11 };
  });
}

// ---------- 28.1 A feed that learns ----------

export type Video = "dog" | "sport" | "food" | "music";
const VIDEOS: Record<string, Video> = { d: "dog", s: "sport", f: "food", m: "music" };
/** The 20 videos a made-up feed offers at each stop of the slider. Once a spot turns into a dog video, it stays one. */
export const FEED: Video[][] = ["dsfm fmds sdmf mfsd dmfs", "ddfd dmds sdmf dfsd dmdd", "dddd dddd sdmf ddsd dddd", "dddd dddd dddf ddsd dddd"].map((all) =>
  [...all.replaceAll(" ", "")].map((v) => VIDEOS[v]),
);
