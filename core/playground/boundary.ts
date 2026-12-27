// The little classifier on the home page: cats and dogs plotted by two features, and a straight
// line that splits them. A visitor can drag the line, or let the computer learn it. The learning
// is real (logistic regression with gradient descent), just very small.

export interface Pt {
  x: number;
  y: number;
}
export interface Animal extends Pt {
  id: number;
  kind: "cat" | "dog";
}
/** The line runs from `a` to `b`. Animals on the upper-left side of it are guessed to be cats. */
export interface Line {
  a: Pt;
  b: Pt;
}

/** x = body size (0 small, 1 big). y = ear shape (0 pointy at the top, 1 floppy at the bottom). */
const CATS: [number, number][] = [
  [0.12, 0.2], [0.2, 0.33], [0.17, 0.52], [0.27, 0.16], [0.31, 0.4], [0.09, 0.38], [0.38, 0.24], [0.44, 0.13],
  [0.25, 0.61], [0.41, 0.42], [0.52, 0.27], [0.13, 0.68],
];
const DOGS: [number, number][] = [
  [0.86, 0.78], [0.72, 0.86], [0.78, 0.6], [0.63, 0.7], [0.91, 0.48], [0.55, 0.86], [0.49, 0.72], [0.69, 0.49],
  [0.82, 0.32], [0.37, 0.85], [0.6, 0.56],
  // A chihuahua: small with pointy ears. No straight line gets everyone right.
  [0.23, 0.26],
];

export const ANIMALS: readonly Animal[] = [
  ...CATS.map(([x, y], i) => ({ id: i, x, y, kind: "cat" as const })),
  ...DOGS.map(([x, y], i) => ({ id: CATS.length + i, x, y, kind: "dog" as const })),
];

export const START_LINE: Line = { a: { x: 0.3, y: 0.94 }, b: { x: 0.42, y: 0.06 } };

/** Weights [wx, wy, bias] whose score is above 0 on the dog side of the line. */
type Weights = [number, number, number];

function weightsOf({ a, b }: Line): Weights {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const wx = -dy / len;
  const wy = dx / len;
  return [wx, wy, -(wx * a.x + wy * a.y)];
}

export function guess(line: Line, p: Pt): Animal["kind"] {
  const [wx, wy, c] = weightsOf(line);
  return wx * p.x + wy * p.y + c > 0 ? "dog" : "cat";
}

export function countRight(line: Line, animals: readonly Animal[] = ANIMALS): number {
  return animals.filter((p) => guess(line, p) === p.kind).length;
}

/** Where the endless line leaves a box, keeping the direction (cats stay on the same side). */
export function clip(line: Line, lo: number, hi: number): Line {
  const { a, b } = line;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  let t0 = -Infinity;
  let t1 = Infinity;
  for (const [p, d] of [[a.x, dx], [a.y, dy]]) {
    if (Math.abs(d) < 1e-9) continue;
    const u = (lo - p) / d;
    const v = (hi - p) / d;
    t0 = Math.max(t0, Math.min(u, v));
    t1 = Math.min(t1, Math.max(u, v));
  }
  if (!(t1 > t0) || !Number.isFinite(t0) || !Number.isFinite(t1)) return line;
  return { a: { x: a.x + t0 * dx, y: a.y + t0 * dy }, b: { x: a.x + t1 * dx, y: a.y + t1 * dy } };
}

/** The corners of the cat side of the box (0 to 1), for shading it. */
export function catRegion(line: Line): Pt[] {
  const [wx, wy, c] = weightsOf(line);
  const f = (p: Pt) => wx * p.x + wy * p.y + c;
  const box: Pt[] = [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }];
  return box.flatMap((p, i) => {
    const q = box[(i + 1) % 4];
    const fp = f(p);
    const fq = f(q);
    const out = fp <= 0 ? [p] : [];
    if (fp <= 0 !== fq <= 0) {
      const t = fp / (fp - fq);
      out.push({ x: p.x + t * (q.x - p.x), y: p.y + t * (q.y - p.y) });
    }
    return out;
  });
}

/** Learns from the examples, starting at `line`. Returns the line after every round of practice. */
export function learn(line: Line, rounds = 90, rate = 0.9, animals: readonly Animal[] = ANIMALS): Line[] {
  const w0 = weightsOf(line);
  const sharpness = 5;
  let [wx, wy, c] = w0.map((v) => v * sharpness);
  const history: Line[] = [];
  for (let r = 0; r < rounds; r++) {
    for (let step = 0; step < 6; step++) {
      let gx = 0;
      let gy = 0;
      let gc = 0;
      for (const p of animals) {
        const error = 1 / (1 + Math.exp(-(wx * p.x + wy * p.y + c))) - (p.kind === "dog" ? 1 : 0);
        gx += error * p.x;
        gy += error * p.y;
        gc += error;
      }
      wx -= (rate * gx) / animals.length;
      wy -= (rate * gy) / animals.length;
      c -= (rate * gc) / animals.length;
    }
    // The point of the line closest to the middle of the box, then along the line both ways.
    const n2 = wx * wx + wy * wy || 1e-9;
    const k = (wx * 0.5 + wy * 0.5 + c) / n2;
    const mid = { x: 0.5 - k * wx, y: 0.5 - k * wy };
    history.push(clip({ a: mid, b: { x: mid.x + wy, y: mid.y - wx } }, 0.05, 0.95));
  }
  return history;
}
