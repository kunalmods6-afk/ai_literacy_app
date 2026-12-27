import { describe, expect, it } from "vitest";
import { search, world } from "../figures/worked";
import { getLesson } from "./catalog";
import {
  CLUSTER_STEPS, EMAILS, FEED, FISHING, FRUIT, HILL_STEPS, LEARNING, NEW_FRUIT, NOISE_STEPS, PICKED, PICTURE_STEPS, ROBOT_TRIES, SEARCH_REACH, SLIDER_STEPS, SMALL_MAZE,
  STARLIGHT, STUDENTS, TEMPERATURES, THRESHOLDS, errorAt, isFlagged, nearestFruit, nextWords, pointsAfter, readings, robotKnows, type Spot,
} from "./simPictures";

function caption(module: number, lesson: number, step: number) {
  const a = getLesson(module, lesson)!.activity;
  if (a.kind !== "sim" || a.sim.type !== "stepper") throw new Error("not a stepper");
  return a.sim.frames[step].text;
}

function setting(module: number, lesson: number, stop: number) {
  const a = getLesson(module, lesson)!.activity;
  if (a.kind !== "sim" || a.sim.type !== "slider") throw new Error("not a slider");
  return a.sim.states[stop];
}

describe("the slider drawings match their captions", () => {
  it("has one drawing per stop", () => {
    expect(THRESHOLDS).toHaveLength(SLIDER_STEPS.threshold);
    expect(FISHING).toHaveLength(SLIDER_STEPS.fishing);
    expect(TEMPERATURES).toHaveLength(SLIDER_STEPS.words);
    expect(PICKED).toHaveLength(SLIDER_STEPS.words);
    expect(FEED).toHaveLength(SLIDER_STEPS.feed);
  });

  it("7.4: the emails right of the line are the ones the caption counts", () => {
    expect(EMAILS).toHaveLength(100);
    expect(EMAILS.filter((e) => e.spam)).toHaveLength(20);
    THRESHOLDS.forEach((line, i) => {
      const flagged = EMAILS.filter((e) => isFlagged(e, line));
      const { value, title } = setting(7, 4, i);
      const [spam, real] = title.match(/\d+/g)!.map(Number);
      expect(value).toBe(`Threshold ${line}%`);
      expect([flagged.filter((e) => e.spam).length, flagged.filter((e) => !e.spam).length]).toEqual([spam, real]);
    });
  });

  it("10.2: the fish and the exploring days add up", () => {
    const average: Record<Spot, number> = { A: 2, B: 5, C: 1 };
    FISHING.forEach((days, i) => {
      const { value, title } = setting(10, 2, i);
      expect(days).toHaveLength(30);
      expect(Math.abs(days.reduce((n, d) => n + d.fish, 0) - Number(title.match(/\d+/)![0]))).toBeLessThanOrEqual(2);
      // A day counts as exploring if you don't fish at the best spot you know so far.
      let best: Spot = "A";
      const explored = days.filter(({ spot }) => {
        const exploring = spot !== best;
        if (average[spot] > average[best]) best = spot;
        return exploring;
      });
      const share = Number(value.match(/\d+/)![0]);
      if (share < 100) expect((explored.length / 30) * 100).toBeCloseTo(share, 0);
      else for (const s of ["A", "B", "C"]) expect(days.filter((d) => d.spot === s)).toHaveLength(10);
    });
  });

  it("12.4: the picked word is in the sentence, and heat evens out the chances", () => {
    TEMPERATURES.forEach((t, i) => {
      const words = nextWords(t);
      expect(words.reduce((n, w) => n + w.percent, 0)).toBeCloseTo(100);
      expect(words.map((w) => w.word)).toContain(PICKED[i]);
      expect(setting(12, 4, i).title).toMatch(new RegExp(`cat ${PICKED[i]}`, "i"));
      if (i) expect(words[0].percent).toBeLessThan(nextWords(TEMPERATURES[i - 1])[0].percent);
    });
    expect(nextWords(TEMPERATURES[0])[0].percent).toBeGreaterThan(95);
    expect(nextWords(TEMPERATURES[3])[4].percent).toBeGreaterThan(10);
  });

  it("28.1: the feed starts mixed, and videos only ever turn into dog videos", () => {
    const count = (stop: number, kind: string) => FEED[stop].filter((v) => v === kind).length;
    for (const kind of ["dog", "sport", "food", "music"]) expect(count(0, kind)).toBe(5);
    FEED.forEach((now, stop) => {
      expect(now).toHaveLength(20);
      if (!stop) return;
      expect(count(stop, "dog")).toBeGreaterThan(count(stop - 1, "dog"));
      now.forEach((v, i) => v !== FEED[stop - 1][i] && expect(v).toBe("dog"));
    });
    expect(count(3, "dog")).toBe(18);
  });
});

describe("the drawings match their captions", () => {
  it("has one drawing per step", () => {
    expect(CLUSTER_STEPS).toHaveLength(PICTURE_STEPS.clusters);
    expect(HILL_STEPS).toHaveLength(PICTURE_STEPS.hill);
    expect(NOISE_STEPS).toHaveLength(PICTURE_STEPS.noise);
    expect(SEARCH_REACH).toHaveLength(PICTURE_STEPS.search);
    expect(STARLIGHT).toHaveLength(PICTURE_STEPS.starlight);
    expect(ROBOT_TRIES).toHaveLength(PICTURE_STEPS.robot - 1);
  });

  it("7.5: the test score is best at round 10, then drops while training keeps rising", () => {
    const { rounds, training, test } = LEARNING;
    expect(rounds).toHaveLength(PICTURE_STEPS.learning);
    expect(Math.max(...test)).toBe(test[rounds.indexOf(10)]);
    training.forEach((t, i) => i && expect(t).toBeGreaterThan(training[i - 1]));
    const a = getLesson(7, 5)!.activity;
    if (a.kind !== "sim" || a.sim.type !== "stepper") throw new Error("not a stepper");
    a.sim.frames.forEach((f, i) => expect(f.title).toMatch(new RegExp(`^Round ${rounds[i]}\\b`)));
    // The questions ask about these numbers.
    expect(training[0]).toBe(33);
    expect([training[4], test[4]]).toEqual([99, 79]);
  });

  it("8.4: the 3 nearest fruits are 2 lemons and 1 orange, and it's not a close call", () => {
    const near = nearestFruit(3).map((f) => f.kind).sort();
    expect(near).toEqual(["lemon", "lemon", "orange"]);
    expect(caption(8, 4, 2)).toContain("2 lemons and 1 orange");
    const away = nearestFruit(FRUIT.length).map((f) => Math.hypot(f.x - NEW_FRUIT.x, f.y - NEW_FRUIT.y));
    expect(away[3] - away[2]).toBeGreaterThan(3);
  });

  it("9.2: the first round gets 3 dots wrong and the second round fixes them", () => {
    const real = STUDENTS.map((_, i) => (i < 9 ? 0 : 1));
    const [first, last] = [CLUSTER_STEPS[2].joined!, CLUSTER_STEPS[5].joined!];
    expect(first.filter((g, i) => g !== real[i])).toHaveLength(3);
    expect(last).toEqual(real);
    expect(first.filter((g, i) => g !== last[i])).toHaveLength(3);
    expect(caption(9, 2, 4)).toContain("3 of them switch");
  });

  it("10.1: every try is a real walk through the maze, with the steps and points the caption says", () => {
    ROBOT_TRIES.forEach((t, i) => {
      const steps = t.path.length - 1;
      t.path.forEach(([x, y], n) => {
        expect(SMALL_MAZE[y]?.[x], `try ${i} step ${n}`).toMatch(/[S.G]/);
        if (n) expect(Math.abs(x - t.path[n - 1][0]) + Math.abs(y - t.path[n - 1][1])).toBe(1);
        expect(SMALL_MAZE[y][x] === "G").toBe(n === steps);
      });
      for (const b of t.bumps) {
        const [x, y] = t.path[b.after];
        expect(SMALL_MAZE[y + b.dir[1]][x + b.dir[0]]).toBe("#");
      }
      const points = pointsAfter(t, steps);
      expect(caption(10, 1, i)).toContain(`${steps} steps`);
      expect(caption(10, 1, i)).toContain(points < 0 ? `−${-points}` : `+${points}`);
    });
    expect(ROBOT_TRIES[2].path).toHaveLength(search(SMALL_MAZE).path.length);
  });

  it("10.1: following the arrows from any square leads to the charger", () => {
    const knows = robotKnows();
    knows.forEach((row, y0) =>
      row.forEach((_, x0) => {
        if (SMALL_MAZE[y0][x0] === "#") return expect(knows[y0][x0]).toBeNull();
        let [x, y] = [x0, y0];
        for (let left = knows[y][x]!.left; left > 0; left--) {
          const { way } = knows[y][x]!;
          [x, y] = [x + way![0], y + way![1]];
        }
        expect(SMALL_MAZE[y][x]).toBe("G");
      }),
    );
  });

  it("11.4: small steps bring the error down, and too-big steps never do", () => {
    const after = HILL_STEPS.map((s) => errorAt(s.stops[s.to]));
    expect(after[0]).toBe(90);
    expect(after[1]).toBeLessThan(after[0]);
    expect(after[2]).toBeLessThan(after[1]);
    expect(after[3]).toBeLessThan(10);
    const { stops } = HILL_STEPS[4];
    for (const [i, x] of stops.entries()) {
      expect(errorAt(x)).toBeCloseTo(70, 0);
      if (i) expect(Math.sign(x)).toBe(-Math.sign(stops[i - 1]));
    }
  });

  it("14.1: the shortest path is as long as the caption says", () => {
    const steps = search(SMALL_MAZE).path.length - 1;
    expect(SEARCH_REACH[3]).toBe(steps);
    expect(caption(14, 1, 4)).toContain(`${steps} steps`);
  });

  it("24.4: only star B dips, and its dips are evenly spaced", () => {
    const low = (step: number) => readings(step).filter((r) => r.light < 0.6);
    expect(low(0)).toHaveLength(0);
    expect(low(1).length).toBeGreaterThan(10);
    const [a, b, c] = STARLIGHT[2].dips;
    expect(b - a).toBeCloseTo(c - b);
    for (const d of STARLIGHT[2].dips) expect(low(2).some((r) => Math.abs(r.time - d) < 0.02)).toBe(true);
    for (const step of [0, 1, 2, 3]) for (const r of readings(step)) expect(r.light).toBeGreaterThan(0.1);
  });
});

describe("23.3: worlds grown from seeds", () => {
  const seeds = Array.from({ length: 150 }, (_, i) => i * 67 + 1);

  it("gives the same world for the same seed, and a different one for a different seed", () => {
    expect(world(42, 36, 24, true)).toEqual(world(42, 36, 24, true));
    expect(new Set(seeds.map((s) => JSON.stringify(world(s, 36, 24, true)))).size).toBe(seeds.length);
  });

  it("always keeps the three rules the lesson names", () => {
    for (const seed of seeds) {
      const land = world(seed, 36, 24, true);
      const wet = (x: number, y: number) => land[y]?.[x] === "deep" || land[y]?.[x] === "water";
      land.forEach((row, y) =>
        row.forEach((l, x) => {
          if (x === 0 || y === 0 || x === 35 || y === 23) expect(wet(x, y), `seed ${seed} edge ${x},${y}`).toBe(true);
          if (l !== "forest") return;
          let near = false;
          for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) near ||= wet(x + dx, y + dy);
          expect(near, `seed ${seed} tree ${x},${y}`).toBe(true);
        }),
      );
      expect(land.flat()).toContain("peak");
      expect(land.flat()).toContain("forest");
    }
  });
});
