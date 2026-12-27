// The group finder. It gets dots with no labels and splits them into as many groups as you ask
// for: give each dot to its nearest center, move each center to the middle of its dots, repeat
// until nothing changes. The method is called k-means clustering.

export interface Dot {
  x: number;
  y: number;
}

const away = (a: Dot, b: Dot) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

/** Picks starting centers from the dots, preferring dots far from the centers already picked. */
export function startCenters(dots: readonly Dot[], count: number, random: () => number): Dot[] {
  if (dots.length === 0) return [];
  const centers = [dots[Math.floor(random() * dots.length)]];
  while (centers.length < Math.min(count, dots.length)) {
    const gaps = dots.map((d) => Math.min(...centers.map((c) => away(c, d))));
    let left = random() * gaps.reduce((a, b) => a + b, 0);
    let pick = gaps.findIndex((g) => (left -= g) <= 0 && g > 0);
    if (pick < 0) pick = gaps.indexOf(Math.max(...gaps));
    centers.push(dots[pick]);
  }
  return centers.map((c) => ({ ...c }));
}

/** Which center each dot is closest to. */
export function joinNearest(dots: readonly Dot[], centers: readonly Dot[]): number[] {
  return dots.map((d) => {
    const gaps = centers.map((c) => away(c, d));
    return gaps.indexOf(Math.min(...gaps));
  });
}

/** Moves every center to the middle of the dots that joined it. A center nobody joined stays put. */
export function moveCenters(dots: readonly Dot[], joined: readonly number[], centers: readonly Dot[]): Dot[] {
  return centers.map((c, i) => {
    const mine = dots.filter((_, d) => joined[d] === i);
    if (mine.length === 0) return c;
    return { x: mine.reduce((s, d) => s + d.x, 0) / mine.length, y: mine.reduce((s, d) => s + d.y, 0) / mine.length };
  });
}

export const settled = (a: readonly Dot[], b: readonly Dot[]) => a.every((c, i) => away(c, b[i]) < 1e-7);

/** The part of the 0-to-1 box that is closer to center `i` than to any other, as corners. */
export function territory(centers: readonly Dot[], i: number): Dot[] {
  let shape: Dot[] = [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }];
  const me = centers[i];
  centers.forEach((other, j) => {
    if (j === i || away(me, other) < 1e-12) return;
    // Above 0 means "closer to me".
    const closer = (p: Dot) => away(p, other) - away(p, me);
    shape = shape.flatMap((p, n) => {
      const q = shape[(n + 1) % shape.length];
      const [fp, fq] = [closer(p), closer(q)];
      const out = fp >= 0 ? [p] : [];
      if (fp >= 0 !== fq >= 0) {
        const t = fp / (fp - fq);
        out.push({ x: p.x + t * (q.x - p.x), y: p.y + t * (q.y - p.y) });
      }
      return out;
    });
  });
  return shape;
}

export interface DotSet {
  id: string;
  name: string;
  /** What the two directions mean: [left, right] and [bottom, top]. */
  across: [string, string];
  up: [string, string];
  /** How many real groups there are. 0 means the dots are just random. */
  real: number;
  dots: Dot[];
}

/** Dots scattered around some middles: [x, y, how many, how spread out]. */
function around(middles: [number, number, number, number][], random: () => number): Dot[] {
  const spread = () => (random() + random() + random() - 1.5) / 1.5;
  const inside = (v: number) => Math.min(0.96, Math.max(0.04, v));
  return middles.flatMap(([x, y, n, s]) => Array.from({ length: n }, () => ({ x: inside(x + spread() * s), y: inside(y + spread() * s) })));
}

export function dotSets(random: () => number): DotSet[] {
  return [
    {
      id: "songs",
      name: "Songs",
      across: ["Slow", "Fast"],
      up: ["Quiet", "Loud"],
      real: 3,
      dots: around([[0.22, 0.74, 17, 0.3], [0.78, 0.68, 18, 0.32], [0.5, 0.22, 17, 0.3]], random),
    },
    {
      id: "snacks",
      name: "Snacks",
      across: ["Soft", "Crunchy"],
      up: ["Salty", "Sweet"],
      real: 4,
      dots: around([[0.21, 0.22, 14, 0.26], [0.79, 0.24, 14, 0.26], [0.77, 0.78, 15, 0.27], [0.24, 0.77, 13, 0.25]], random),
    },
    {
      id: "random",
      name: "Random dots",
      across: ["", ""],
      up: ["", ""],
      real: 0,
      dots: Array.from({ length: 46 }, () => ({ x: 0.05 + random() * 0.9, y: 0.05 + random() * 0.9 })),
    },
  ];
}
