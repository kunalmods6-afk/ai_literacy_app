import { describe, expect, test } from "vitest";
import { seededRandom } from "../lesson/shuffle";
import { dotSets, joinNearest, moveCenters, settled, startCenters, territory, type Dot } from "./groups";
import { READINGS } from "./readings";
import { copied, isDone, learnWords, lookedAt, nextWords, pickWord, placesSeen, toWords, type WordModel } from "./words";

function write(model: WordModel, surprise: number, seed: number) {
  const random = seededRandom(seed);
  const words: string[] = [];
  while (!isDone(words) && words.length < 80) words.push(pickWord(nextWords(model, words, surprise), random));
  return words;
}
const texts = (...ids: string[]) => ids.map((id) => READINGS.find((r) => r.id === id)!.text);
const copyRate = (look: number, surprise = 1) => {
  const model = learnWords(texts("pirates"), look);
  const all = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((seed) => copied(model, write(model, surprise, seed)));
  return all.filter(Boolean).length / all.length;
};

describe("the word machine", () => {
  test("counts which word comes next", () => {
    const model = learnWords(["The cat sat. The cat ran. The dog sat."], 1);
    const [first, second] = nextWords(model, ["the"], 1);
    expect(first.word).toBe("cat");
    expect(first.chance).toBeCloseTo(2 / 3, 1);
    expect(second.word).toBe("dog");
  });
  test("shows where it saw the last words before", () => {
    const model = learnWords(["The cat sat. The cat ran. The dog sat."], 2);
    expect(lookedAt(model, ["the", "cat"])).toEqual(["the", "cat"]);
    expect(lookedAt(model, ["dog", "cat"])).toEqual(["cat"]);
    expect(placesSeen(model, ["the", "cat"], 5).map((p) => p.next)).toEqual(["sat", "ran"]);
    expect(placesSeen(model, ["the", "cat"], 1)).toHaveLength(1);
    expect(placesSeen(model, [], 5)).toEqual([]);
  });
  test("chances add up to 1, and it never starts with a period", () => {
    const options = nextWords(learnWords(texts("robot"), 2), [], 1);
    expect(options.reduce((s, o) => s + o.chance, 0)).toBeCloseTo(1);
    expect(options.some((o) => o.word === ".")).toBe(false);
  });
  test("low surprise sticks to the likely word, high surprise doesn't", () => {
    const model = learnWords(texts("weather"), 1);
    const top = (s: number) => nextWords(model, ["will"], s)[0].chance;
    expect(top(0.3)).toBeGreaterThan(top(1));
    expect(top(1)).toBeGreaterThan(top(2.6));
  });
  test("looking back further makes it copy what it read", () => {
    expect(copyRate(3)).toBeGreaterThan(0.6);
    expect(copyRate(1)).toBeLessThan(0.15);
  });
  test("reading two books mixes them", () => {
    const model = learnWords(texts("pirates", "cooking"), 1);
    const [pirate, cook] = texts("pirates", "cooking").map((t) => new Set(toWords(t)));
    const words = new Set([1, 2, 3, 4, 5].flatMap((s) => write(model, 1, s)));
    expect([...words].some((w) => pirate.has(w) && !cook.has(w))).toBe(true);
    expect([...words].some((w) => cook.has(w) && !pirate.has(w))).toBe(true);
  });
  test("readings use only simple characters the machine understands", () => {
    for (const r of READINGS) expect(r.text).toMatch(/^[A-Za-z. ]+$/);
  });
});

function cluster(dots: Dot[], k: number, seed: number) {
  let centers = startCenters(dots, k, seededRandom(seed));
  let rounds = 0;
  for (; rounds < 60; rounds++) {
    const next = moveCenters(dots, joinNearest(dots, centers), centers);
    const done = settled(next, centers);
    centers = next;
    if (done) break;
  }
  return { centers, joined: joinNearest(dots, centers), rounds };
}

describe("the group finder", () => {
  const sets = dotSets(seededRandom(11));
  test("finds the real groups when you ask for the right number", () => {
    for (const s of sets.filter((x) => x.real > 0)) {
      const good = [1, 2, 3, 4, 5, 6, 7, 8].filter((seed) => {
        const { joined } = cluster(s.dots, s.real, seed);
        // Dots were made one real group at a time, so each found group should be one unbroken run.
        return joined.filter((g, i) => i > 0 && g !== joined[i - 1]).length === s.real - 1;
      });
      expect(good.length, s.id).toBeGreaterThanOrEqual(6);
    }
  });
  test("it always settles, even on random dots", () => {
    expect(cluster(sets[2].dots, 5, 3).rounds).toBeLessThan(60);
  });
  test("handles fewer dots than groups, and no dots", () => {
    expect(startCenters([{ x: 0.5, y: 0.5 }], 4, seededRandom(1))).toHaveLength(1);
    expect(startCenters([], 3, seededRandom(1))).toEqual([]);
  });
  test("territories cover the whole box without overlapping", () => {
    const centers = startCenters(sets[0].dots, 5, seededRandom(4));
    const area = (p: Dot[]) => Math.abs(p.reduce((s, a, i) => s + a.x * p[(i + 1) % p.length].y - p[(i + 1) % p.length].x * a.y, 0)) / 2;
    expect(centers.reduce((s, _, i) => s + area(territory(centers, i)), 0)).toBeCloseTo(1, 5);
  });
});
