// The parts of lesson pictures that are worked out instead of drawn by hand: a path search, a small
// game world grown from a seed, steps down a hill, static. Everything gives the same answer each time,
// so the page looks the same on the server and in the browser.

/** A steady "random" number from 0 to 1 for a square on a grid. */
export function chance(x: number, y: number, seed = 1) {
  let h = Math.imul(x + 11, 374761393) ^ Math.imul(y + 7, 668265263) ^ Math.imul(seed, 2147483647 >> 3);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export interface Searched {
  width: number;
  height: number;
  /** Steps from the start, or null for walls and squares the search never reached. */
  steps: (number | null)[][];
  walls: boolean[][];
  start: [number, number];
  goal: [number, number];
  path: [number, number][];
}

/** Breadth-first search. In the map, # is a wall, S the start and G the goal. Stops at the goal, unless it should go `everywhere`. */
export function search(map: string[], everywhere = false): Searched {
  const height = map.length;
  const width = map[0].length;
  const find = (c: string): [number, number] => {
    const y = map.findIndex((row) => row.includes(c));
    return [map[y].indexOf(c), y];
  };
  const start = find("S");
  const goal = find("G");
  const steps: (number | null)[][] = map.map((row) => [...row].map(() => null));
  const from = new Map<string, [number, number]>();
  steps[start[1]][start[0]] = 0;
  const line: [number, number][] = [start];
  for (let i = 0; i < line.length; i++) {
    const [x, y] = line[i];
    if (!everywhere && x === goal[0] && y === goal[1]) break;
    for (const [dx, dy] of [[1, 0], [0, 1], [0, -1], [-1, 0]]) {
      const [nx, ny] = [x + dx, y + dy];
      if (nx < 0 || ny < 0 || nx >= width || ny >= height || map[ny][nx] === "#" || steps[ny][nx] !== null) continue;
      steps[ny][nx] = steps[y][x]! + 1;
      from.set(`${nx},${ny}`, [x, y]);
      line.push([nx, ny]);
    }
  }
  const path: [number, number][] = [goal];
  while (from.has(path[0].join())) path.unshift(from.get(path[0].join())!);
  return { width, height, steps, walls: map.map((row) => [...row].map((c) => c === "#")), start, goal, path };
}

export type Land = "deep" | "water" | "sand" | "grass" | "forest" | "rock" | "peak";

/**
 * A little world. The rules never change: water is low, mountains are high, trees grow near water.
 * With `island`, the land also slopes down toward the edges, so there's water all around.
 */
export function world(seed: number, width: number, height: number, island = false): Land[][] {
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const layer = (x: number, y: number, size: number, s: number) => {
    const [gx, gy] = [Math.floor(x / size), Math.floor(y / size)];
    const [tx, ty] = [smooth(x / size - gx), smooth(y / size - gy)];
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    return mix(mix(chance(gx, gy, s), chance(gx + 1, gy, s), tx), mix(chance(gx, gy + 1, s), chance(gx + 1, gy + 1, s), tx), ty);
  };
  const slope = (x: number, y: number) => {
    const [dx, dy] = [Math.abs((2 * x) / (width - 1) - 1), Math.abs((2 * y) / (height - 1) - 1)];
    return Math.max(dx, dy) === 1 ? 9 : (dx ** 2.4 + dy ** 2.4) * 0.62;
  };
  const high = Array.from({ length: height }, (_, y) => Array.from({ length: width }, (_, x) => layer(x, y, 5, seed) * 0.72 + layer(x, y, 2.3, seed + 500) * 0.28 - (island ? slope(x, y) : 0)));
  const all = high.flat().sort((a, b) => a - b);
  const level = (part: number) => all[Math.floor(all.length * part)];
  const [deep, water, sand, grass, rock] = [0.16, 0.36, 0.46, 0.82, 0.94].map(level);
  const wet = (x: number, y: number) => (high[y]?.[x] ?? 1) < water;
  return high.map((row, y) =>
    row.map((h, x) => {
      if (h < deep) return "deep";
      if (h < water) return "water";
      if (h < sand) return "sand";
      if (h >= rock) return "peak";
      if (h >= grass) return "rock";
      let near = false;
      for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) near ||= wet(x + dx, y + dy);
      return near && chance(x, y, seed + 9) > 0.42 ? "forest" : "grass";
    }),
  );
}

/** Walking downhill in fog: each step follows the slope, so the steps shrink near the bottom. */
export function downhill(startX: number, bottomX: number, rate: number, count: number): number[] {
  const xs = [startX];
  for (let i = 0; i < count; i++) xs.push(xs[i] + (bottomX - xs[i]) * rate);
  return xs;
}

/** Static: which of `shades` each square of a size-by-size picture gets. */
export const staticShades = (size: number, shades: number, seed: number) =>
  Array.from({ length: size }, (_, y) => Array.from({ length: size }, (_, x) => Math.floor(chance(x, y, seed) * shades)));
