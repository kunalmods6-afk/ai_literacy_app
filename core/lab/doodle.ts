// Turns a drawing into what the AI really sees: a 16 by 16 grid of numbers between 0 and 1.
// A drawing is kept as the lines you drew, not as a picture, so it can be tilted and stretched to
// make extra practice examples.

export interface Point {
  x: number;
  y: number;
}
/** One line, from pen down to pen up. Points run from 0 to 1 across the drawing pad. */
export type Stroke = Point[];
export type Doodle = Stroke[];

export const GRID = 16;
/** The drawing is scaled to fill this many squares, which leaves a small margin. */
const FILL = 13;

const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** Keeps a point only when the pen has moved a little, so a slow line isn't thousands of points. */
export function tidy(stroke: Stroke, gap = 0.015): Stroke {
  const out: Stroke = [];
  stroke.forEach((p, i) => {
    const last = out[out.length - 1];
    if (!last || dist(last, p) >= gap || i === stroke.length - 1) out.push(p);
  });
  return out;
}

/** Total length of all the lines. Used to tell a real drawing from an accidental tap. */
export function inkLength(d: Doodle): number {
  return d.reduce((sum, s) => sum + s.reduce((n, p, i) => (i ? n + dist(s[i - 1], p) : 0), 0), 0);
}

/** Moves the drawing to the middle and scales it to fill the grid, so where and how big you draw doesn't matter. */
function fit(d: Doodle): Doodle {
  const all = d.flat();
  const xs = all.map((p) => p.x);
  const ys = all.map((p) => p.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const scale = FILL / Math.max(x1 - x0, y1 - y0, 0.05);
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  return d.map((s) => s.map((p) => ({ x: (p.x - cx) * scale + GRID / 2, y: (p.y - cy) * scale + GRID / 2 })));
}

function distToSegment(px: number, py: number, a: Point, b: Point): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  const t = len2 ? Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / len2)) : 0;
  return Math.hypot(px - a.x - t * dx, py - a.y - t * dy);
}

/** The drawing as numbers: 1 on a line, fading to 0 about a square away from it. */
export function toGrid(d: Doodle): Float32Array {
  const grid = new Float32Array(GRID * GRID);
  if (d.every((s) => s.length === 0)) return grid;
  for (const s of fit(d)) {
    for (let i = 0; i < Math.max(1, s.length - 1); i++) {
      const a = s[i];
      const b = s[i + 1] ?? a;
      const lo = (v: number, w: number) => Math.max(0, Math.floor(Math.min(v, w) - 2));
      const hi = (v: number, w: number) => Math.min(GRID - 1, Math.ceil(Math.max(v, w) + 2));
      for (let r = lo(a.y, b.y); r <= hi(a.y, b.y); r++) {
        for (let c = lo(a.x, b.x); c <= hi(a.x, b.x); c++) {
          const v = 1 - Math.max(0, distToSegment(c + 0.5, r + 0.5, a, b) - 0.35) / 0.95;
          const k = r * GRID + c;
          if (v > grid[k]) grid[k] = v;
        }
      }
    }
  }
  return grid;
}

/**
 * The same drawing, slightly tilted, stretched and wobbled. Real AI builders do this too: it turns
 * a few examples into many, so the AI learns the shape and not one exact drawing.
 */
export function wiggle(d: Doodle, random: () => number): Doodle {
  const r = (size: number) => (random() * 2 - 1) * size;
  const turn = r(0.2);
  const [sx, sy, skew] = [1 + r(0.16), 1 + r(0.16), r(0.14)];
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  // A slow wave across the pad bends the lines a little, like a different hand drew it.
  const [wx, wy, px, py] = [r(0.022), r(0.022), random() * 6, random() * 6];
  return d.map((s) =>
    s.map((p) => {
      const x = (p.x - 0.5) * sx + (p.y - 0.5) * skew + wx * Math.sin(p.y * 7 + px);
      const y = (p.y - 0.5) * sy + wy * Math.sin(p.x * 7 + py);
      return { x: x * cos - y * sin + 0.5, y: x * sin + y * cos + 0.5 };
    }),
  );
}
