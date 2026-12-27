import { describe, expect, test } from "vitest";
import { courseShape } from "./outline";
import { courseNetwork, moduleNeuron, signal } from "./network";

const shape = courseShape();
const basic = { completed: true, bestScore: 5, total: 6, completedAt: "2026-12-01T00:00:00.000Z" };
const module1 = { "what-is-ai": basic, "ai-in-real-world": basic, "pros-vs-cons": basic, "coding-vs-ai": basic };
const find = (layers: ReturnType<typeof courseNetwork>, n: number) => layers.flatMap((l) => l.neurons).find((x) => x.number === n)!;

describe("the course as a network", () => {
  test("six layers of five neurons, with a ring piece for every lesson", () => {
    const layers = courseNetwork(shape, {}, {});
    expect(layers.map((l) => l.neurons.length)).toEqual([5, 5, 5, 5, 5, 5]);
    const all = layers.flatMap((l) => l.neurons);
    expect(all.map((n) => n.number)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
    expect(all.reduce((sum, n) => sum + n.total, 0)).toBe(149);
    expect(all.every((n) => n.state === "off" && signal(n) === 0 && !n.passed)).toBe(true);
  });

  test("lessons fill their own piece, in any order", () => {
    const n = find(courseNetwork(shape, {}, { "7.2": [3, 6], "7.4": [6, 6] }), 7);
    expect(n.lessons).toEqual([false, true, false, true, false]);
    expect(n.state).toBe("warm");
    expect(signal(n)).toBeCloseTo(0.4);
  });

  test("a finished module is lit, and only a passed check gets the mark", () => {
    const done = Object.fromEntries([1, 2, 3, 4, 5].map((i) => [`2.${i}`, [4, 6] as [number, number]]));
    expect(find(courseNetwork(shape, {}, done), 2)).toMatchObject({ state: "lit", passed: false });
    expect(find(courseNetwork(shape, {}, { ...done, "2.q": [5, 10] }), 2).passed).toBe(false);
    expect(find(courseNetwork(shape, {}, { ...done, "2.q": [9, 10] }), 2).passed).toBe(true);
  });

  test("Module 1 uses its own saved progress and its quiz", () => {
    const layers = courseNetwork(shape, module1, {}, { bestScore: 11, total: 12 });
    expect(find(layers, 1)).toMatchObject({ state: "lit", done: 4, passed: true });
    expect(moduleNeuron(shape, 1, { "what-is-ai": basic }, {}).lessons).toEqual([true, false, false, false]);
  });
});
