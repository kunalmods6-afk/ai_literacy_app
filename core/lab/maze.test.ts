import { describe, expect, test } from "vitest";
import { seededRandom } from "../lesson/shuffle";
import { BATTERY, COLS, MAZES, ROWS, blankBrain, moveFrom, readMaze, runTry, shortest, type Maze } from "./maze";

const open = readMaze(["S........", ".........", ".........", ".........", ".........", "........G"]);

describe("the maze", () => {
  test("walls and edges stop the robot", () => {
    const m = readMaze(["S#.......", ".........", ".........", ".........", ".........", "........G"]);
    expect(moveFrom(m, 0, 1)).toBe(0);
    expect(moveFrom(m, 0, 0)).toBe(0);
    expect(moveFrom(m, 0, 2)).toBe(COLS);
  });
  test.each(MAZES)("$name is the right size and has a way through", ({ maze }) => {
    expect(maze.squares).toHaveLength(COLS * ROWS);
    expect(maze.start).toBeGreaterThanOrEqual(0);
    expect(maze.goal).toBeGreaterThanOrEqual(0);
    expect(shortest(maze)).toBeLessThan(BATTERY);
  });
  test("shortest counts steps, and says so when there's no way", () => {
    expect(shortest(open)).toBe(13);
    expect(shortest(readMaze(["S#.......", "##.......", ".........", ".........", ".........", "........G"]))).toBeNull();
  });
});

/** Practices with one curiosity after another ([tries, curiosity]), then shows what it knows. */
function learnFor(maze: Maze, plan: [number, number][], seed: number) {
  const random = seededRandom(seed);
  const brain = blankBrain();
  for (const [tries, curiosity] of plan) for (let i = 0; i < tries; i++) runTry(maze, brain, curiosity, random);
  return { brain, show: runTry(maze, brain, 0, random, false) };
}
const SEEDS = [1, 2, 3, 4, 5, 6];

describe("the robot", () => {
  test.each(MAZES)("finds its way through $name within 60 tries", ({ maze }) => {
    const shows = SEEDS.map((seed) => learnFor(maze, [[60, 0.2]], seed).show);
    expect(shows.every((t) => t.reached && t.path.length - 1 <= shortest(maze)! + 6)).toBe(true);
  });
  test.each(MAZES)("exploring first, then settling down, finds the shortest way through $name", ({ maze }) => {
    const shows = SEEDS.map((seed) => learnFor(maze, [[40, 1], [20, 0.1]], seed).show);
    expect(shows.map((t) => t.path.length - 1)).toEqual(SEEDS.map(() => shortest(maze)));
  });
  test("with no curiosity it often settles for a longer way", () => {
    const { maze } = MAZES[0];
    const shows = SEEDS.map((seed) => learnFor(maze, [[60, 0]], seed).show);
    expect(shows.some((t) => t.path.length - 1 > shortest(maze)!)).toBe(true);
  });
  test("a refilling coin makes it forget the charger: it found a loophole", () => {
    const m = readMaze(["S . . . . . . . .", ". o . . . . . . .", ". . . . . . . . .", ". . . . . . . . .", ". . . . . . . . .", ". . . . . . . . G"]);
    const { show } = learnFor(m, [[60, 0.2]], 4);
    expect(show.reached).toBe(false);
    expect(show.points).toBeGreaterThan(100);
  });
  test("showing what it knows doesn't change what it knows", () => {
    const { brain } = learnFor(MAZES[0].maze, [[50, 0.2]], 1);
    const before = [...brain.good];
    runTry(MAZES[0].maze, brain, 0.5, seededRandom(2), false);
    expect([...brain.good]).toEqual(before);
  });
});
