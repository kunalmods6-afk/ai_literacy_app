// Puts the drawing AI together: from a student's drawings to a trained network. The screen
// (components/lab/DrawLab.tsx) runs the practice plan a few examples at a time, so you can watch
// it learn.

import { shuffle } from "../lesson/shuffle";
import { GRID, toGrid, wiggle, type Doodle } from "./doodle";
import { makeNet, type Example, type Net } from "./net";

export const NEURONS = 12;
/** Extra tilted and stretched copies made from each drawing. */
const COPIES = 9;
const ROUNDS = 14;

export interface Lesson {
  net: Net;
  /** Every practice example in the order the AI sees it, for all the rounds. */
  plan: Example[];
}

/** `piles[0]` holds the drawings of the first thing, `piles[1]` the second, and so on. */
export function planLesson(piles: readonly (readonly Doodle[])[], random: () => number): Lesson {
  // A pile with fewer drawings gets more copies, so every thing gets the same amount of practice.
  const most = Math.max(...piles.map((p) => p.length));
  const examples: Example[] = piles.flatMap((pile, answer) =>
    pile.flatMap((d) => {
      const copies = Math.round(((COPIES + 1) * most) / pile.length) - 1;
      return [{ x: toGrid(d), answer }, ...Array.from({ length: copies }, () => ({ x: toGrid(wiggle(d, random)), answer }))];
    }),
  );
  return {
    net: makeNet(GRID * GRID, NEURONS, piles.length, random),
    plan: Array.from({ length: ROUNDS }, () => shuffle(examples, random)).flat(),
  };
}
