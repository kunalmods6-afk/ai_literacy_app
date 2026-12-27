// The things you can teach the drawing AI, and sample drawings of each. The samples are made of
// simple shapes with a shaky hand, so no two are the same. They let someone try the lab without
// drawing everything, and the tests use them to check that the AI really learns.

import type { Doodle, Point, Stroke } from "./doodle";

export type ThingId = "happy" | "sad" | "cat" | "fish" | "sun" | "moon" | "star" | "house" | "tree" | "car";

export const THINGS: Record<ThingId, { one: string; name: string }> = {
  happy: { one: "a happy face", name: "Happy" },
  sad: { one: "a sad face", name: "Sad" },
  cat: { one: "a cat", name: "Cat" },
  fish: { one: "a fish", name: "Fish" },
  sun: { one: "a sun", name: "Sun" },
  moon: { one: "a moon", name: "Moon" },
  star: { one: "a star", name: "Star" },
  house: { one: "a house", name: "House" },
  tree: { one: "a tree", name: "Tree" },
  car: { one: "a car", name: "Car" },
};

/** What a student can choose to teach. Prepared ahead of time, so nobody has to type anything. */
export const SETS: { id: string; things: ThingId[] }[] = [
  { id: "cat-fish", things: ["cat", "fish"] },
  { id: "happy-sad", things: ["happy", "sad"] },
  { id: "sky", things: ["sun", "moon", "star"] },
  { id: "street", things: ["house", "tree", "car"] },
];

type Random = () => number;

/** A shaky number: `v`, give or take `by`. */
const about = (v: number, by: number, random: Random) => v + (random() * 2 - 1) * by;

/** A line through these points, with each one a little off and a few extra points in between. */
function line(points: [number, number][], random: Random, shake = 0.018): Stroke {
  const at = points.map(([x, y]) => ({ x: about(x, shake, random), y: about(y, shake, random) }));
  return at.flatMap((p, i) => {
    const next = at[i + 1];
    if (!next) return [p];
    return [0, 0.25, 0.5, 0.75].map((t) => ({ x: p.x + (next.x - p.x) * t, y: p.y + (next.y - p.y) * t }));
  });
}

/** Part of an oval. Angles are in turns: 0 is right, 0.25 is down, 0.5 is left, 0.75 is up. */
function arc(cx: number, cy: number, rx: number, ry: number, from: number, to: number, random: Random): Stroke {
  const wobble = [about(0, 0.05, random), about(0, 0.05, random), random() * 6];
  const steps = Math.max(6, Math.round(Math.abs(to - from) * 26));
  return Array.from({ length: steps + 1 }, (_, i): Point => {
    const a = (from + ((to - from) * i) / steps) * Math.PI * 2;
    const r = 1 + wobble[0] * Math.sin(a * 2 + wobble[2]) + wobble[1] * Math.sin(a + wobble[2]);
    return { x: cx + Math.cos(a) * rx * r, y: cy + Math.sin(a) * ry * r };
  });
}
const circle = (cx: number, cy: number, r: number, random: Random) => {
  const start = random();
  return arc(cx, cy, r * about(1, 0.08, random), r * about(1, 0.08, random), start, start + about(1, 0.03, random), random);
};
const dot = (x: number, y: number, random: Random) => circle(about(x, 0.02, random), about(y, 0.02, random), 0.022, random);

function face(random: Random, smile: boolean): Doodle {
  const w = about(0.17, 0.03, random);
  const mouth = smile ? arc(0.5, 0.56, w, about(0.14, 0.03, random), 0.03, 0.47, random) : arc(0.5, 0.78, w, about(0.14, 0.03, random), 0.53, 0.97, random);
  return [circle(0.5, 0.5, 0.38, random), dot(0.37, 0.4, random), dot(0.63, 0.4, random), mouth];
}

const DRAW: Record<ThingId, (random: Random) => Doodle> = {
  happy: (r) => face(r, true),
  sad: (r) => face(r, false),
  cat: (r) => [
    circle(0.5, 0.56, 0.3, r),
    line([[0.27, 0.38], [0.24, 0.12], [0.43, 0.27]], r),
    line([[0.57, 0.27], [0.76, 0.12], [0.73, 0.38]], r),
    dot(0.4, 0.5, r),
    dot(0.6, 0.5, r),
    line([[0.47, 0.62], [0.53, 0.62], [0.5, 0.66], [0.47, 0.62]], r, 0.008),
    line([[0.38, 0.64], [0.1, 0.6]], r),
    line([[0.38, 0.69], [0.12, 0.74]], r),
    line([[0.62, 0.64], [0.9, 0.6]], r),
    line([[0.62, 0.69], [0.88, 0.74]], r),
  ],
  fish: (r) => {
    // Some swim left and some swim right.
    const flip = r() < 0.5;
    const d: Doodle = [
      arc(0.43, 0.5, about(0.31, 0.03, r), about(0.19, 0.04, r), 0, 1, r),
      line([[0.72, 0.5], [0.94, 0.3], [0.92, 0.7], [0.72, 0.5]], r),
      dot(0.26, 0.45, r),
    ];
    return flip ? d.map((s) => s.map((p) => ({ x: 1 - p.x, y: p.y }))) : d;
  },
  sun: (r) => {
    const rays = 8 + Math.floor(r() * 4);
    const turn = r();
    return [
      circle(0.5, 0.5, about(0.2, 0.03, r), r),
      ...Array.from({ length: rays }, (_, i) => {
        const a = ((i + turn) / rays) * Math.PI * 2;
        const [c, s] = [Math.cos(a), Math.sin(a)];
        return line([[0.5 + c * 0.28, 0.5 + s * 0.28], [0.5 + c * 0.43, 0.5 + s * 0.43]], r, 0.014);
      }),
    ];
  },
  moon: (r) => {
    const flip = r() < 0.5;
    const d: Doodle = [[...arc(0.52, 0.5, 0.37, 0.4, 0.2, 0.8, r), ...arc(0.66, 0.5, about(0.31, 0.04, r), 0.36, 0.74, 0.26, r)]];
    return flip ? d.map((s) => s.map((p) => ({ x: 1 - p.x, y: p.y }))) : d;
  },
  star: (r) => {
    const corner = (i: number): [number, number] => {
      const a = ((i * 2) / 5) * Math.PI * 2 - Math.PI / 2;
      return [0.5 + Math.cos(a) * 0.42, 0.52 + Math.sin(a) * 0.42];
    };
    return [line([0, 1, 2, 3, 4, 5].map(corner), r, 0.025)];
  },
  house: (r) => [
    line([[0.2, 0.46], [0.2, 0.88], [0.8, 0.88], [0.8, 0.46]], r),
    line([[0.12, 0.48], [0.5, 0.12], [0.88, 0.48], [0.12, 0.48]], r),
    line([[0.43, 0.88], [0.43, 0.64], [0.58, 0.64], [0.58, 0.88]], r),
  ],
  tree: (r) => [
    circle(0.5, 0.34, about(0.27, 0.03, r), r),
    line([[0.44, 0.6], [0.44, 0.92]], r),
    line([[0.56, 0.6], [0.56, 0.92]], r),
  ],
  car: (r) => [
    line([[0.08, 0.68], [0.08, 0.5], [0.28, 0.48], [0.38, 0.3], [0.66, 0.3], [0.76, 0.48], [0.92, 0.52], [0.92, 0.68], [0.08, 0.68]], r),
    circle(0.28, 0.71, 0.09, r),
    circle(0.72, 0.71, 0.09, r),
  ],
};

export function sampleDoodle(thing: ThingId, random: Random): Doodle {
  return DRAW[thing](random);
}
