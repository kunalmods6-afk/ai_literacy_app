import { describe, expect, test } from "vitest";
import { seededRandom } from "../lesson/shuffle";
import { GRID, inkLength, tidy, toGrid, wiggle, type Doodle } from "./doodle";
import { guess, makeNet, practice } from "./net";
import { SETS, sampleDoodle, type ThingId } from "./samples";
import { planLesson } from "./teach";

const square: Doodle = [[{ x: 0.1, y: 0.1 }, { x: 0.3, y: 0.1 }, { x: 0.3, y: 0.3 }, { x: 0.1, y: 0.3 }, { x: 0.1, y: 0.1 }]];

describe("turning a drawing into numbers", () => {
  test("lines are near 1 and empty places are 0", () => {
    const g = toGrid(square);
    expect(g).toHaveLength(GRID * GRID);
    expect(Math.max(...g)).toBeGreaterThan(0.8);
    expect(g[8 * GRID + 8]).toBe(0); // the middle of the square is empty
  });
  test("where and how big you draw doesn't matter", () => {
    const moved = square.map((s) => s.map((p) => ({ x: p.x * 2 + 0.2, y: p.y * 2 + 0.3 })));
    const [a, b] = [toGrid(square), toGrid(moved)];
    a.forEach((v, i) => expect(v).toBeCloseTo(b[i], 4));
  });
  test("a single dot and an empty pad don't break it", () => {
    expect(toGrid([[{ x: 0.5, y: 0.5 }]]).some((v) => v > 0)).toBe(true);
    expect(toGrid([]).every((v) => v === 0)).toBe(true);
    expect(toGrid([[]]).every((v) => v === 0)).toBe(true);
  });
  test("tidy drops crowded points but keeps the ends", () => {
    const slow = Array.from({ length: 500 }, (_, i) => ({ x: i / 500, y: 0.5 }));
    const t = tidy(slow);
    expect(t.length).toBeLessThan(80);
    expect(t[0]).toEqual(slow[0]);
    expect(t[t.length - 1]).toEqual(slow[499]);
    expect(inkLength([t])).toBeCloseTo(0.998, 2);
  });
});

/** Trains the way the lab does and returns how many new drawings it gets right (0 to 1). */
function trainAndTest(things: ThingId[], each: number, seed: number): number {
  const random = seededRandom(seed);
  const { net, plan } = planLesson(things.map((t) => Array.from({ length: each }, () => sampleDoodle(t, random))), random);
  practice(net, plan);
  let right = 0;
  const tests = 40;
  things.forEach((t, answer) => {
    for (let i = 0; i < tests; i++) if (guess(net, toGrid(wiggle(sampleDoodle(t, random), random))).best === answer) right++;
  });
  return right / (tests * things.length);
}

describe("the drawing AI", () => {
  test("before training it only guesses", () => {
    const net = makeNet(GRID * GRID, 12, 2, seededRandom(3));
    const { chances } = guess(net, toGrid(square));
    expect(chances[0] + chances[1]).toBeCloseTo(1);
    expect(Math.abs(chances[0] - 0.5)).toBeLessThan(0.35);
  });
  test.each(SETS)("learns $id from 5 drawings of each", ({ things }) => {
    const scores = [1, 2, 3].map((seed) => trainAndTest(things, 5, seed));
    expect(scores.reduce((a, b) => a + b) / scores.length).toBeGreaterThan(0.93);
  });
  test("is never completely sure, because a few drawings aren't enough to be", () => {
    const random = seededRandom(8);
    const { net, plan } = planLesson([[0, 1, 2, 3].map(() => sampleDoodle("cat", random)), [0, 1, 2, 3].map(() => sampleDoodle("fish", random))], random);
    practice(net, plan);
    const sure = Array.from({ length: 20 }, () => Math.max(...guess(net, toGrid(sampleDoodle("cat", random))).chances));
    expect(Math.max(...sure)).toBeLessThan(0.99);
    expect(sure.reduce((a, b) => a + b) / 20).toBeGreaterThan(0.8);
  });
  test("piles of different sizes get equal practice", () => {
    const random = seededRandom(2);
    const { plan } = planLesson([[sampleDoodle("cat", random)], [1, 2, 3, 4].map(() => sampleDoodle("fish", random))], random);
    const cats = plan.filter((e) => e.answer === 0).length;
    expect(cats).toBe(plan.length - cats);
  });
});
