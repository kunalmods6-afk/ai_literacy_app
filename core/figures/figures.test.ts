import { describe, expect, test } from "vitest";
import { COURSE } from "../course/catalog";
import { activityPictures } from "../course/pictures";
import { CODING_VS_AI_LESSON } from "../modules/coding-vs-ai/lesson";
import { PROS_CONS_LESSON } from "../modules/pros-vs-cons/lesson";
import { REAL_WORLD_LESSON } from "../modules/ai-in-real-world/lesson";
import { WHAT_IS_AI_LESSON } from "../modules/what-is-ai/lesson";
import { FIGURES, figureFor } from "./index";
import type { Figure } from "./types";
import { chance, downhill, search, staticShades, world } from "./worked";

const FIRST = { "what-is-ai": WHAT_IS_AI_LESSON, "ai-in-real-world": REAL_WORLD_LESSON, "pros-vs-cons": PROS_CONS_LESSON, "coding-vs-ai": CODING_VS_AI_LESSON };
const ALL = Object.entries(FIGURES);
const of = <K extends Figure["kind"]>(kind: K) => ALL.filter((e): e is [string, Extract<Figure, { kind: K }>] => e[1].kind === kind);

describe("every reading step has a picture", () => {
  const wanted = [
    ...COURSE.flatMap((m) => m.lessons.flatMap((l) => [...l.steps.map((s) => s.id), ...activityPictures(l.activity)].map((name) => `${l.id}.${name}`))),
    ...Object.entries(FIRST).flatMap(([id, steps]) => steps.map((s) => `${id}.${s.id}`)),
  ];

  test("none missing", () => {
    expect(wanted.filter((key) => !FIGURES[key])).toEqual([]);
  });
  test("none left over", () => {
    expect(Object.keys(FIGURES).filter((key) => !wanted.includes(key))).toEqual([]);
  });
  test("figureFor finds one by lesson and step", () => {
    expect(figureFor("7.3", "kinds")).toBe(FIGURES["7.3.kinds"]);
    expect(figureFor("7.3", "nope")).toBeUndefined();
  });
});

describe("what the pictures say is true", () => {
  test("sorting pictures count their own mistakes correctly", () => {
    const wrong = of("cut").flatMap(([key, f]) =>
      f.rows.flatMap((r) => {
        if (!r.says) return [];
        const alarms = r.items.filter((it) => !it.bad && it.at >= r.line).length;
        const misses = r.items.filter((it) => it.bad && it.at < r.line).length;
        return r.says === `${alarms} false alarms, ${misses} misses` ? [] : [`${key}: ${r.says}`];
      }),
    );
    expect(wrong).toEqual([]);
  });
  test("a neuron says yes only when its clues add up to enough", () => {
    const sum = (f: Extract<Figure, { kind: "neuron" }>) => f.inputs.reduce((s, i) => s + (i.on ? i.weight : 0), 0);
    const [park, banana] = ["11.1.neuron", "11.2.negative"].map((k) => FIGURES[k] as Extract<Figure, { kind: "neuron" }>);
    expect([sum(park), park.need]).toEqual([3, 3]);
    expect([sum(banana), banana.need]).toEqual([0, 3]);
  });
  test("shares of 100 never pass 100", () => {
    const over = [
      ...of("gap").flatMap(([key, f]) => f.panels.map((p) => [key, p.options.reduce((s, o) => s + o[1], 0)] as const)),
      ...["what-is-ai.guesses", "2.2.confidence"].map((key) => {
        const f = FIGURES[key] as Extract<Figure, { kind: "bars" }>;
        return [key, f.panels[0].bars.reduce((s, b) => s + b.value, 0)] as const;
      }),
    ].filter(([, total]) => total > 100);
    expect(over).toEqual([]);
  });
  test("a day has 24 hours", () => {
    for (const [, f] of of("day")) expect(f.parts.reduce((s, p) => s + p.hours, 0)).toBe(24);
  });
  test("a 70% chance of rain rains on 7 days out of 10", () => {
    const f = FIGURES["24.3.trust"] as Extract<Figure, { kind: "tally" }>;
    expect(f.rows.map((r) => r.n)).toEqual([7, 3]);
  });
  test("made-up numbers say so", () => {
    const quiet = [...of("curve"), ...of("gap")].filter(([, f]) => f.kind === "gap" && !/example/i.test(f.note ?? "")).map(([key]) => key);
    expect(quiet).toEqual([]);
  });
});

describe("the pictures fit", () => {
  test("nothing is placed off the edge", () => {
    const inside = (n: number) => n >= 0 && n <= 100;
    const off = [
      ...of("curve").filter(([, f]) => !f.lines.every((l) => l.points.every(inside)) || (f.spot && f.lines[f.spot.line ?? 0].points[f.spot.at] === undefined)),
      ...of("scale").filter(([, f]) => !f.items.every((it) => inside(it.at))),
      ...of("cut").filter(([, f]) => !f.rows.every((r) => r.items.every((it) => inside(it.at)))),
      ...of("plots").filter(([, f]) => !f.plots.every((p) => p.groups.every((g) => g.points.flat().every(inside)) && (p.words ?? []).every(([, x, y]) => inside(x) && inside(y)))),
    ].map(([key]) => key);
    expect(off).toEqual([]);
  });
  test("labels along a line have room on a phone", () => {
    // About 303px wide, 8px a letter, and each label wraps at 31% of the width.
    const wide = (label: string) => Math.min(31, ((label.length * 8) / 303) * 100);
    const crowded = of("scale").filter(([, f]) => {
      const spans = f.items.map((it) => (it.at < 18 ? [0, wide(it.label)] : it.at > 82 ? [100 - wide(it.label), 100] : [it.at - wide(it.label) / 2, it.at + wide(it.label) / 2]));
      return spans.some((s, i) => i > 0 && s[0] < spans[i - 1][1] - 1);
    });
    expect(crowded.map(([key]) => key)).toEqual([]);
  });
  test("tables have as many cells as headings", () => {
    const uneven = of("table").filter(([, f]) => f.rows.some((r) => r.length !== f.head.length));
    expect(uneven.map(([key]) => key)).toEqual([]);
  });
  test("labels are short", () => {
    const long = ALL.flatMap(([key, f]) => {
      const labels = f.kind === "flow" || f.kind === "cards" ? f.items : f.kind === "hub" ? [f.center, ...f.items] : [];
      return labels.flatMap((it) => (it.label.length > 32 || (it.detail ?? "").length > 48 ? [`${key}: ${it.label}`] : []));
    });
    expect(long).toEqual([]);
    expect(ALL.filter(([, f]) => (f.note ?? "").length > 130).map(([key]) => key)).toEqual([]);
  });
  test("rows of counted drawings stay countable", () => {
    for (const [, f] of of("tally")) for (const r of f.rows) expect(r.n).toBeLessThanOrEqual(16);
  });
});

describe("the worked-out parts", () => {
  test("search finds a shortest way around the walls and stops there", () => {
    const s = search(["S.#.", "..#G", "...."]);
    expect(s.path[0]).toEqual(s.start);
    expect(s.path.at(-1)).toEqual(s.goal);
    expect(s.path).toHaveLength(7); // 6 steps
    expect(s.steps[1][3]).toBe(6);
    expect(s.path.every(([x, y]) => !s.walls[y][x])).toBe(true);
    s.path.slice(1).forEach(([x, y], i) => expect(Math.abs(x - s.path[i][0]) + Math.abs(y - s.path[i][1])).toBe(1));
  });
  test("walking downhill gets closer every step, by less and less", () => {
    const gaps = downhill(0, 100, 0.3, 6).map((x) => 100 - x);
    gaps.slice(1).forEach((g, i) => expect(g).toBeLessThan(gaps[i]));
    expect(gaps[0] - gaps[1]).toBeGreaterThan(gaps[4] - gaps[5]);
  });
  test("the same seed grows the same world, and another seed a different one", () => {
    expect(world(12, 18, 12)).toEqual(world(12, 18, 12));
    expect(world(12, 18, 12)).not.toEqual(world(58, 18, 12));
    expect(new Set(world(12, 18, 12).flat()).size).toBeGreaterThanOrEqual(5);
  });
  test("static is steady and uses every shade", () => {
    expect(staticShades(16, 6, 3)).toEqual(staticShades(16, 6, 3));
    expect([...new Set(staticShades(16, 6, 3).flat())].sort()).toEqual([0, 1, 2, 3, 4, 5]);
    for (let i = 0; i < 200; i++) expect(chance(i, i * 3, 7)).toBeLessThan(1);
  });
});
