// The maze and everything in it: walls, mud, coins, the charger, the robot, and what the robot has
// learned (greener squares are ones it expects to earn points from; arrows are its favorite moves).
// Used by the maze lab and by the small preview on the AI Lab page.

import type { ReactNode } from "react";
import { COLS, ROWS, favorite, worth, type Brain, type Maze, type Square } from "@/core/lab/maze";

export function Robot({ className = "", happy = false }: { className?: string; happy?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path d="M20 9 V4" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="20" cy="4" r="2.6" fill="var(--unit)" />
      <rect x="5" y="9" width="30" height="24" rx="8" fill="var(--ink)" />
      <rect x="9" y="14" width="22" height="12" rx="6" fill="var(--surface)" />
      <circle cx="15.5" cy="20" r="2.6" fill="var(--unit)" />
      <circle cx="24.5" cy="20" r="2.6" fill="var(--unit)" />
      {happy && <path d="M16 29 Q20 31.5 24 29" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" fill="none" />}
      <path d="M12 36.5 H17 M23 36.5 H28" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
export function Charger({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect x="4" y="4" width="32" height="32" rx="9" fill="var(--success)" />
      <path d="M22 8 L12 22 H19 L17.5 32 L28 17.5 H21 Z" fill="var(--surface)" />
    </svg>
  );
}
export function Coin({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="20" cy="20" r="13" fill="var(--accent)" />
      <circle cx="20" cy="20" r="8.5" fill="none" stroke="var(--accent-edge)" strokeWidth="2" />
    </svg>
  );
}
export function Mud({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path d="M6 23 Q4 14 13 13 Q18 5 26 11 Q37 10 35 21 Q37 31 26 30 Q18 36 12 30 Q5 30 6 23 Z" fill="#9a6b43" />
      <path d="M13 21 q3 -4 7 -1 M23 25 q3 -3 6 0" stroke="#6f4a2c" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

const WALL = "color-mix(in srgb, var(--unit) 58%, var(--ink))";
const NAMES: Record<Square, string> = { floor: "floor", wall: "wall", mud: "mud", coin: "coin" };

export function squareName(maze: Maze, at: number): string {
  const what = at === maze.goal ? "charger" : at === maze.start ? "robot's start" : NAMES[maze.squares[at]];
  return `Row ${Math.floor(at / COLS) + 1}, column ${(at % COLS) + 1}: ${what}`;
}

export default function MazeBoard({ maze, brain, path, at, cell, stepMs = 0, happy }: {
  maze: Maze;
  brain: Brain;
  /** Every square of the current try, and how far along it the robot is. */
  path: readonly number[];
  at: number;
  /** Wraps each square, so the lab can make them clickable. */
  cell?: (index: number, look: ReactNode) => ReactNode;
  stepMs?: number;
  happy?: boolean;
}) {
  const best = Math.max(0.001, ...Array.from({ length: COLS * ROWS }, (_, i) => worth(brain, i)));
  const robot = path[Math.min(at, path.length - 1)];
  const walked = path.slice(0, at + 1);
  const middle = (i: number) => `${(i % COLS) + 0.5},${Math.floor(i / COLS) + 0.5}`;

  return (
    <div className="relative grid select-none" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
      {maze.squares.map((kind, i) => {
        const value = Math.max(0, worth(brain, i)) / best;
        const dir = kind === "wall" || i === maze.goal ? null : favorite(brain, i);
        const look = (
          <span
            className="relative grid aspect-square place-items-center rounded-[18%]"
            style={{ background: kind === "wall" ? WALL : `color-mix(in srgb, var(--unit) ${Math.round(value * 46)}%, var(--surface))` }}
          >
            {i === maze.goal ? (
              <Charger className="h-[78%] w-[78%]" />
            ) : kind === "mud" ? (
              <Mud className="h-[82%] w-[82%]" />
            ) : kind === "coin" ? (
              <Coin className="h-[78%] w-[78%]" />
            ) : (
              dir !== null && (
                <svg viewBox="0 0 20 20" className="h-[38%] w-[38%] opacity-55" style={{ transform: `rotate(${dir * 90}deg)` }} aria-hidden>
                  <path d="M5 12 L10 7 L15 12" fill="none" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )
            )}
          </span>
        );
        return (
          <span key={i} className="block p-[4%]">
            {cell ? cell(i, look) : look}
          </span>
        );
      })}
      <svg viewBox={`0 0 ${COLS} ${ROWS}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <polyline points={walked.map(middle).join(" ")} fill="none" stroke="var(--ink)" strokeOpacity="0.6" strokeWidth="0.09" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span
        className="pointer-events-none absolute top-0 left-0 grid place-items-center"
        style={{
          width: `${100 / COLS}%`,
          height: `${100 / ROWS}%`,
          transform: `translate(${(robot % COLS) * 100}%, ${Math.floor(robot / COLS) * 100}%)`,
          transition: stepMs > 0 ? `transform ${stepMs}ms linear` : undefined,
        }}
      >
        <Robot className="h-[84%] w-[84%] drop-shadow-[0_2px_3px_rgb(20_22_30/0.35)]" happy={happy} />
      </span>
    </div>
  );
}
