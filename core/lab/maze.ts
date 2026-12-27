// A robot that learns a maze from points alone. Nobody shows it the way. It keeps one number for
// each move in each square ("how good did this turn out to be?") and fixes that number a little
// after every step. This is called Q-learning, and it is a real reinforcement learning method.

export const COLS = 9;
export const ROWS = 6;
export type Square = "floor" | "wall" | "mud" | "coin";

export interface Maze {
  squares: Square[];
  start: number;
  goal: number;
}

/** What the robot is told: only points. Everything else it has to find out. */
export const POINTS = { goal: 10, coin: 2, mud: -5 } as const;
/** Steps before its battery runs out and the try ends. */
export const BATTERY = 150;

/** How fast a new result replaces an old number, and how much a later reward shrinks per step. */
const LEARN = 0.5;
const LATER = 0.9;

/** Up, right, down, left. */
export type Dir = 0 | 1 | 2 | 3;
const DIRS: readonly Dir[] = [0, 1, 2, 3];

/** What the robot remembers: for each of the four moves in every square, how good it is and how often it tried it. */
export interface Brain {
  good: Float32Array;
  tried: Float32Array;
}
export const blankBrain = (): Brain => ({ good: new Float32Array(COLS * ROWS * 4), tried: new Float32Array(COLS * ROWS * 4) });
export const copyBrain = (b: Brain): Brain => ({ good: b.good.slice(), tried: b.tried.slice() });

export interface Try {
  /** Every square it stood on, starting square first. */
  path: number[];
  points: number;
  reached: boolean;
}

/** Where a move ends up. Bumping into a wall or the edge leaves the robot where it was. */
export function moveFrom(maze: Maze, at: number, dir: Dir): number {
  const c = at % COLS;
  const r = Math.floor(at / COLS);
  const nc = c + (dir === 1 ? 1 : dir === 3 ? -1 : 0);
  const nr = r + (dir === 2 ? 1 : dir === 0 ? -1 : 0);
  if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) return at;
  const next = nr * COLS + nc;
  return maze.squares[next] === "wall" ? at : next;
}

const four = (list: Float32Array, at: number) => DIRS.map((d) => list[at * 4 + d]);

/** The best number this square has: how good the robot thinks it is to be here. */
export const worth = (brain: Brain, at: number) => Math.max(...four(brain.good, at));

/** The move it thinks is best here, or null if it has no opinion yet. */
export function favorite(brain: Brain, at: number): Dir | null {
  const values = four(brain.good, at);
  const top = Math.max(...values);
  return values.every((v) => v === top) ? null : (values.indexOf(top) as Dir);
}

/** Curious: a move it has tried the least here. Not curious: its favorite move. Ties are a coin flip. */
function choose(brain: Brain, at: number, curiosity: number, random: () => number): Dir {
  const values = random() < curiosity ? four(brain.tried, at).map((n) => -n) : four(brain.good, at);
  const top = Math.max(...values);
  const winners = DIRS.filter((d) => values[d] === top);
  return winners[Math.floor(random() * winners.length)];
}

function pointsFor(maze: Maze, from: number, to: number): number {
  if (to === from) return 0;
  if (to === maze.goal) return POINTS.goal;
  const s = maze.squares[to];
  return s === "coin" ? POINTS.coin : s === "mud" ? POINTS.mud : 0;
}

/**
 * One try, from the start until it reaches the charger or runs out of battery.
 * `curiosity` is how often (0 to 1) it tries a random move instead of its favorite.
 * With `learn` false it only shows what it knows.
 */
export function runTry(maze: Maze, brain: Brain, curiosity: number, random: () => number, learn = true): Try {
  let at = maze.start;
  let points = 0;
  const path = [at];
  const memory: [k: number, got: number, next: number][] = [];
  const fix = ([k, got, next]: (typeof memory)[number]) => {
    const later = next === maze.goal ? 0 : LATER * worth(brain, next);
    brain.good[k] += LEARN * (got + later - brain.good[k]);
  };
  for (let step = 0; step < BATTERY && at !== maze.goal; step++) {
    const dir = choose(brain, at, curiosity, random);
    const next = moveFrom(maze, at, dir);
    const got = pointsFor(maze, at, next);
    if (learn) {
      const step = [at * 4 + dir, got, next] as (typeof memory)[number];
      brain.tried[step[0]]++;
      fix(step);
      memory.push(step);
    }
    points += got;
    at = next;
    path.push(at);
  }
  // Then it thinks back over the whole try, last step first, so good news travels back to the start.
  memory.reverse().forEach(fix);
  return { path, points, reached: at === maze.goal };
}

/** The fewest steps anyone could take, staying out of the mud if possible. Null if there's no way through. */
export function shortest(maze: Maze, throughMud = false): number | null {
  const steps = new Map([[maze.start, 0]]);
  const queue = [maze.start];
  for (const at of queue) {
    if (at === maze.goal) return steps.get(at)!;
    for (const d of DIRS) {
      const next = moveFrom(maze, at, d);
      if (steps.has(next) || (!throughMud && maze.squares[next] === "mud")) continue;
      steps.set(next, steps.get(at)! + 1);
      queue.push(next);
    }
  }
  return throughMud ? null : shortest(maze, true);
}

/** S = robot, G = charger, # = wall, ~ = mud, o = coin. */
export function readMaze(rows: string[]): Maze {
  const cells = rows.join("").replace(/ /g, "").split("");
  const kinds: Record<string, Square> = { "#": "wall", "~": "mud", o: "coin" };
  return { squares: cells.map((c) => kinds[c] ?? "floor"), start: cells.indexOf("S"), goal: cells.indexOf("G") };
}

export const MAZES: { id: string; name: string; maze: Maze }[] = [
  {
    id: "warmup",
    name: "Warm-up",
    maze: readMaze([
      ". . . # . . . . G",
      ". # . # . # # . .",
      ". # . . . . # . .",
      ". # # # . . # . .",
      ". . . . . # . . .",
      "S . # . . . . . .",
    ]),
  },
  {
    id: "mud",
    name: "Muddy shortcut",
    maze: readMaze([
      ". . . . . . . . .",
      ". # # # . # # # .",
      ". # . . . . . # .",
      ". # . # # # . # .",
      "S . ~ ~ ~ ~ . . G",
      ". . . # # # . . .",
    ]),
  },
  {
    id: "winding",
    name: "Winding",
    maze: readMaze([
      "S . . # . . . # G",
      "# # . # . # . # .",
      ". . . . . # . . .",
      ". # # # . # # # .",
      ". . . # . . . . .",
      ". # . . . # # . .",
    ]),
  },
];
