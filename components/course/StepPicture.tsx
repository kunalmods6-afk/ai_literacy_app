"use client";

// The drawings inside the step-by-step simulators. Each one stays on screen while the student steps
// through it, so things really move: the ball hops down the hill, the centers slide, the static clears.
// What they show is worked out in core/course/simPictures.ts. Loaded only by lessons that have one.

import { useEffect, useRef, useState, type ReactNode } from "react";
import Stage, { round, small, type TagSpec } from "@/components/figures/Stage";
import DotPlot from "@/components/lab/DotPlot";
import { Charger, Robot } from "@/components/lab/MazeBoard";
import { useAnimator } from "@/components/motion/useAnimator";
import {
  CLUSTER_STEPS, FRUIT, FRUIT_MAP, HILL_STEPS, LEARNING, NEW_FRUIT, NOISE_STEPS, ROBOT_POINTS, ROBOT_TRIES, SEARCH_REACH, SMALL_MAZE, STARLIGHT, STUDENTS,
  errorAt, nearestFruit, pointsAfter, readings, robotKnows, type Fruit, type RobotTry,
} from "@/core/course/simPictures";
import type { SimPicture } from "@/core/course/types";
import { chance, search } from "@/core/figures/worked";
import type { Dot } from "@/core/lab/groups";
import { Axes, Counters, easeOut, nth } from "./pictureParts";
import { paintSea } from "./seaPicture";

const signed = (n: number) => (n < 0 ? `−${-n}` : `+${n}`);

// ---------------------------------------------------------------- 7.5 training rounds

/** Two scores as the model trains. Each press draws the next stretch of both lines. */
function Learning({ step }: { step: number }) {
  const { rounds, training, test } = LEARNING;
  const [W, H] = [420, 260];
  const X = (r: number) => 24 + (r / 30) * 372;
  // Starts just under "guessing", so the gap at the end is easy to see.
  const Y = (percent: number) => 232 - (percent - 25) * 2.65;
  const [p, setP] = useState(step);
  const now = useRef(step);
  const { play } = useAnimator();
  useEffect(() => {
    const from = now.current;
    play((ms) => {
      const t = Math.min(1, ms / 800);
      now.current = from + (step - from) * easeOut(t);
      setP(now.current);
      return t >= 1;
    });
  }, [step, play]);

  const at = Math.min(Math.floor(p), rounds.length - 1);
  const between = (all: number[]) => all[at] + ((all[at + 1] ?? all[at]) - all[at]) * (p - at);
  const x = X(between(rounds));
  const line = (scores: number[]) => `${rounds.slice(0, at + 1).map((r, i) => `${i ? "L" : "M"}${X(r)} ${Y(scores[i])}`).join(" ")} L${x} ${Y(between(scores))}`;
  const side = x > 250 ? ("right" as const) : ("left" as const);
  const tagX = side === "right" ? W - 12 : x + (step === 0 ? 14 : 10);
  // From the round with the best test score on, extra training only helps it memorize.
  const best = test.indexOf(Math.max(...test));
  const memorizing = p > best;
  return (
    <>
      <Stage
        w={W}
        h={H}
        about={`Two lines over the rounds of training. At round ${rounds[step]}, the training score is ${training[step]}% and the test score is ${test[step]}%.`}
        className="rounded-2xl bg-surface"
        tags={[
          { x: tagX, y: Y(between(training)) - 23, side, look: "strong", text: <span className="tabular-nums">Training {Math.round(between(training))}%</span> },
          { x: tagX, y: Y(between(test)) + 23, side, look: "strong", text: <span className="tabular-nums">Test {Math.round(between(test))}%</span> },
          { x: W - 12, y: Y(33) + 15, side: "right", text: "just guessing" },
          ...(p >= rounds.length - 1 ? [{ x: X(22), y: (Y(96) + Y(81)) / 2, look: "strong" as const, text: <span className="text-warn">memorizing</span> }] : []),
        ]}
      >
        <path d={`M${X(0)} ${Y(33)} H${X(30)}`} stroke="var(--line-strong)" strokeWidth="2" strokeDasharray="2 7" {...round} />
        {memorizing && (
          <path
            d={`M${X(rounds[best])} ${Y(training[best])} L${x} ${Y(between(training))} V${Y(between(test))} L${X(rounds[best])} ${Y(test[best])} Z`}
            fill="var(--warn-soft)"
          />
        )}
        <path d={line(training)} fill="none" stroke="var(--muted)" strokeWidth="4" strokeDasharray="1 8" {...round} />
        <path d={line(test)} fill="none" stroke="currentColor" strokeWidth="5" {...round} />
        {rounds.slice(0, at + 1).map((r, i) => (
          <circle key={r} cx={X(r)} cy={Y(test[i])} r="5.5" fill="var(--surface)" stroke="currentColor" strokeWidth="3" />
        ))}
        <circle cx={x} cy={Y(between(training))} r="6.5" fill="var(--muted)" stroke="var(--surface)" strokeWidth="2" />
        <circle cx={x} cy={Y(between(test))} r="8" fill="currentColor" stroke="var(--surface)" strokeWidth="2.5" />
      </Stage>
      <Axes up="more right answers" across="more rounds" />
    </>
  );
}

// ---------------------------------------------------------------- 8.4 nearest neighbors

function FruitArt({ kind }: { kind: Fruit["kind"] }) {
  return kind === "lemon" ? (
    <g transform="rotate(-18)">
      <path d="M-19 0 C-18.5 -2.6 -16.5 -3.2 -15 -5 C-10.5 -14 10.5 -14 15 -5 C16.5 -3.2 18.5 -2.6 19 0 C18.5 2.6 16.5 3.2 15 5 C10.5 14 -10.5 14 -15 5 C-16.5 3.2 -18.5 2.6 -19 0 Z" fill="#f8d147" stroke="#cf9f17" strokeWidth="1.5" />
      <path d="M-9 -5 C-5 -8.4 3 -9 8 -7" stroke="#fff3b8" strokeWidth="2.6" fill="none" {...round} />
    </g>
  ) : (
    <g>
      <circle r="16" fill="#f4902c" stroke="#cb6a10" strokeWidth="1.5" />
      <path d="M-10 -5 A11 11 0 0 1 -2 -10.6" stroke="#ffcf96" strokeWidth="2.6" fill="none" {...round} />
      <path d="M1 -14 C3 -22 11 -23 15 -20 C12 -14 6 -12 1 -14 Z" fill="#5f9e45" />
    </g>
  );
}

function Neighbors({ step }: { step: number }) {
  const S = 4;
  const [W, H] = [FRUIT_MAP.width * S, FRUIT_MAP.height * S];
  const put = (p: { x: number; y: number }) => [p.x * S, H - p.y * S] as const;
  const [nx, ny] = put(NEW_FRUIT);
  const near = step >= 2 ? nearestFruit(3) : [];
  const votes = (kind: Fruit["kind"]) => near.filter((f) => f.kind === kind).length;
  const vote = (kind: Fruit["kind"]) => (
    <span className="flex items-center gap-1.5 text-base">
      <svg viewBox="-20 -24 40 42" className="h-7 w-7" aria-hidden>
        <FruitArt kind={kind} />
      </svg>
      {votes(kind)}
    </span>
  );
  return (
    <>
      <Stage
        w={W}
        h={H}
        about="A map of fruit. Lemons are at the bottom left and oranges at the top right. The new fruit is in between, closer to the lemons."
        className="rounded-2xl bg-surface"
        tags={step === 3 ? [{ x: 14, y: 40, look: "chip", side: "left", text: <span className="flex items-center gap-3">{vote("lemon")} {vote("orange")}</span> }] : []}
      >
        {near.map((f, i) => {
          const [x, y] = put(f);
          return <path key={`${f.x},${f.y}`} d={`M${nx} ${ny} L${x} ${y}`} stroke="currentColor" strokeWidth="4" {...round} pathLength={1} className="fig-draw" style={nth(i * 3)} />;
        })}
        {FRUIT.map((f) => (
          <g key={`${f.x},${f.y}`} transform={`translate(${put(f).join(" ")})`}>
            {near.includes(f) && <circle r="26" fill="var(--surface)" stroke="currentColor" strokeWidth="4" className="fig-step" style={nth(5)} />}
            <FruitArt kind={f.kind} />
          </g>
        ))}
        {step > 0 && (
          <g transform={`translate(${nx} ${ny})`}>
            <g key={step === 3 ? "lemon" : "new"} className="fig-step">
              <circle r="25" fill="var(--surface)" stroke={step === 3 ? "var(--success)" : "var(--ink)"} strokeWidth="4" strokeDasharray={step === 3 ? undefined : "2 8"} {...round} />
              {step === 3 ? (
                <FruitArt kind={votes("lemon") > votes("orange") ? "lemon" : "orange"} />
              ) : (
                <text textAnchor="middle" dominantBaseline="central" fontSize="28" fontWeight="600" fill="var(--ink)">
                  ?
                </text>
              )}
            </g>
          </g>
        )}
      </Stage>
      <Axes up="sweeter" across="bigger" />
    </>
  );
}

// ---------------------------------------------------------------- 9.2 clusters

function Clusters({ step }: { step: number }) {
  const { centers, joined } = CLUSTER_STEPS[step];
  const [shown, setShown] = useState<Dot[] | null>(centers);
  const now = useRef(shown);
  const { play } = useAnimator();
  // The centers slide from wherever they are on screen, so pressing "Next" early never makes them jump.
  useEffect(() => {
    const goal = CLUSTER_STEPS[step].centers;
    const from = now.current;
    play((ms) => {
      const t = from && goal ? easeOut(Math.min(1, ms / 800)) : 1;
      now.current = goal && goal.map((c, i) => (from ? { x: from[i].x + (c.x - from[i].x) * t, y: from[i].y + (c.y - from[i].y) * t } : c));
      setShown(now.current);
      return t >= 1;
    });
  }, [step, play]);
  return (
    <>
      <div className="relative">
        <DotPlot dots={STUDENTS} centers={shown ?? []} joined={shown && joined} across={["", ""]} up={["", ""]} />
        {step === CLUSTER_STEPS.length - 1 &&
          [{ name: "Mornings", at: "top-[70%] left-[7%]" }, { name: "Evenings", at: "top-[17%] left-[62%]" }].map(({ name, at }, i) => (
            <span key={name} className={`fig-step absolute rounded-lg bg-surface px-2.5 py-1 text-[0.9375rem] font-semibold shadow-elev ${at}`} style={nth(i * 3)}>
              {name}
            </span>
          ))}
      </div>
      <Axes up="longer practice" across="later in the day" />
    </>
  );
}

// ---------------------------------------------------------------- 10.1 a robot in a maze

const WALL = "color-mix(in srgb, var(--unit) 58%, var(--ink))";
const SIDE = 100;
const MAZE_WIDTH = "mx-auto max-w-80 lg:max-w-72";
const BRICKS = <path d="M4 35 H96 M4 65 H96 M50 4 V35 M27 35 V65 M73 35 V65 M50 65 V96" stroke="var(--surface)" strokeOpacity="0.3" strokeWidth="3.5" />;

/** The small maze, with room for things on top of it. */
function Maze({ about, square, drawn, on }: {
  about: string;
  /** What an open square looks like. Plain floor if it returns nothing. */
  square?: (x: number, y: number) => { fill?: string; art?: ReactNode } | undefined;
  drawn?: ReactNode;
  /** Things standing in a square. */
  on: { key: string; at: [number, number]; art: ReactNode; glide?: number }[];
}) {
  const spots = SMALL_MAZE.flatMap((row, y) => [...row].map((c, x) => ({ x, y, look: c === "#" ? { fill: WALL, art: BRICKS } : square?.(x, y) })));
  return (
    <div className={`relative ${MAZE_WIDTH}`} role="img" aria-label={about}>
      <svg viewBox={`0 0 ${SIDE * 4} ${SIDE * 4}`} className="module-art block w-full overflow-visible" aria-hidden>
        {spots.map(({ x, y, look }) => (
          <rect key={`${x}${y}`} x={x * SIDE + 4} y={y * SIDE + 4} width={SIDE - 8} height={SIDE - 8} rx="18" fill={look?.fill ?? "var(--surface)"} className="transition-[fill] duration-300" />
        ))}
        {drawn}
        {spots.map(({ x, y, look }) => look?.art && (
          <g key={`${x}${y}`} transform={`translate(${x * SIDE} ${y * SIDE})`}>
            {look.art}
          </g>
        ))}
      </svg>
      {on.map((o) => (
        <span
          key={o.key}
          className="absolute top-0 left-0 grid h-1/4 w-1/4 place-items-center"
          style={{ transform: `translate(${o.at[0] * 100}%, ${o.at[1] * 100}%)`, transition: o.glide ? `transform ${o.glide}ms linear` : undefined }}
          aria-hidden
        >
          {o.art}
        </span>
      ))}
    </div>
  );
}
const GOAL: [number, number] = [3, 3];
const charger = { key: "charger", at: GOAL, art: <Charger className="h-[74%] w-[74%]" /> };

/** Where the trail goes at each step. Long walks wobble inside each square, so crossing lines stay visible. */
function trail({ path }: RobotTry, upTo: number) {
  const loose = path.length > 20 ? 62 : path.length > 8 ? 26 : 0;
  const spots = path.slice(0, upTo + 1).map(([x, y], i): [number, number] => {
    const free = i === 0 || i === path.length - 1 ? 0 : loose;
    return [(x + 0.5) * SIDE + (chance(i, 1, 7) - 0.5) * free, (y + 0.5) * SIDE + (chance(i, 2, 7) - 0.5) * free];
  });
  const mid = (i: number) => `${(spots[i][0] + spots[i + 1][0]) / 2} ${(spots[i][1] + spots[i + 1][1]) / 2}`;
  if (spots.length < 3) return spots.map((s, i) => `${i ? "L" : "M"}${s.join(" ")}`).join(" ");
  const bends = spots.slice(1, -1).map((s, i) => `Q${s.join(" ")} ${mid(i + 1)}`);
  return `M${spots[0].join(" ")} L${mid(0)} ${bends.join(" ")} L${spots[spots.length - 1].join(" ")}`;
}

function Walk({ walk, per }: { walk: RobotTry; per: number }) {
  const [at, setAt] = useState(0);
  const { play } = useAnimator();
  const last = walk.path.length - 1;
  useEffect(() => {
    play((ms) => {
      const n = Math.min(last, Math.max(0, Math.floor((ms - 350) / per)));
      setAt(n);
      return n >= last;
    });
  }, [play, last, per]);
  const bumps = walk.bumps.filter((b) => b.after <= at);
  return (
    <>
      <Maze
        about="A robot walking through a small maze. A line shows everywhere it has been."
        drawn={
          <>
            <path d={trail(walk, at)} fill="none" stroke="var(--ink)" strokeOpacity="0.55" strokeWidth="7" {...round} />
            {bumps.map(({ after, dir }) => (
              <g key={after} transform={`translate(${(walk.path[after][0] + 0.5 + dir[0] * 0.5) * SIDE} ${(walk.path[after][1] + 0.5 + dir[1] * 0.5) * SIDE})`}>
                <path d="M0 -21 L5 -8 L18 -11 L9 0 L18 11 L5 8 L0 21 L-5 8 L-18 11 L-9 0 L-18 -11 L-5 -8 Z" fill="var(--warn)" stroke="var(--surface)" strokeWidth="4" strokeLinejoin="round" />
              </g>
            ))}
          </>
        }
        on={[charger, { key: "robot", at: walk.path[at], glide: per, art: <Robot className="h-[80%] w-[80%] drop-shadow-[0_2px_3px_rgb(20_22_30/0.35)]" happy={at === last} /> }]}
      />
      <Counters className={MAZE_WIDTH} items={[["Steps", at], ["Bumps", bumps.length], ["Score", signed(pointsAfter(walk, at))]]} />
    </>
  );
}

function RobotMaze({ step }: { step: number }) {
  if (step < ROBOT_TRIES.length) return <Walk key={step} walk={ROBOT_TRIES[step]} per={[85, 230, 330][step]} />;
  const knows = robotKnows();
  return (
    <>
      <Maze
        about="The same maze. Every square has an arrow pointing along the shortest way to the charger."
        square={(x, y) => {
          const { left, way } = knows[y][x]!;
          return {
            fill: `color-mix(in srgb, var(--unit) ${Math.max(6, 54 - left * 7)}%, var(--surface))`,
            art: way && !(x === 0 && y === 0) && (
              <path d="M-14 9 L0 -9 L14 9" transform={`translate(50 50) rotate(${(Math.atan2(way[1], way[0]) * 180) / Math.PI + 90})`} fill="none" stroke="var(--ink)" strokeWidth="8" {...round} className="opacity-70" />
            ),
          };
        }}
        on={[charger, { key: "robot", at: [0, 0], art: <Robot className="h-[80%] w-[80%]" happy /> }]}
      />
      <Counters className={MAZE_WIDTH} items={[["Each step", signed(ROBOT_POINTS.step)], ["Each bump", signed(ROBOT_POINTS.wall)], ["Charger", signed(ROBOT_POINTS.goal)]]} />
    </>
  );
}

// ---------------------------------------------------------------- 11.4 the error hill

const HILL = { w: 420, h: 226 };
const hillX = (u: number) => 210 + u * 178;
const hillY = (u: number) => 212 - errorAt(u) * 1.86;
/** Runs past the top of the drawing on both sides, which cuts it off. */
const GROUND = Array.from({ length: 85 }, (_, i) => (i / 42 - 1) * 1.2).map((u, i) => `${i ? "L" : "M"}${hillX(u).toFixed(1)} ${hillY(u).toFixed(1)}`).join(" ");

function HillRun({ plan, per, bounce }: { plan: (typeof HILL_STEPS)[number]; per: number; bounce: boolean }) {
  const { stops, from, to } = plan;
  const [p, setP] = useState(from);
  const { play } = useAnimator();
  useEffect(() => {
    if (to === from) return;
    play((ms) => {
      const next = Math.min(to, from + Math.max(0, ms - 250) / per);
      setP(next);
      return next >= to;
    });
  }, [play, from, to, per]);

  const at = Math.floor(p);
  const height = (i: number) => (bounce ? 34 + i * 7 : 12 + Math.abs(hillX(stops[i + 1]) - hillX(stops[i])) * 0.25);
  const t = p - at;
  const [here, there] = [stops[at], stops[Math.min(at + 1, stops.length - 1)]];
  const x = hillX(here) + (hillX(there) - hillX(here)) * t;
  const y = hillY(here) + (hillY(there) - hillY(here)) * t - (t > 0 ? height(at) * 4 * t * (1 - t) : 0) - 10;
  // The label sits in the open air next to the ball: above it at the bottom, beside it on a slope.
  const label = <span className="tabular-nums">Error {Math.round(errorAt(here))}%</span>;
  const tag: TagSpec = bounce
    ? { x: 210, y: 30, text: label, look: "chip" }
    : Math.abs(stops[at]) < 0.3
      ? { x, y: y - 34, text: label, look: "chip" }
      : { x: x + 20, y: y - 4, text: label, look: "chip", side: "left" };
  return (
    <>
      <Stage
        w={HILL.w}
        h={HILL.h}
        about="A ball on the side of a valley. The higher it is, the more mistakes the network makes."
        className="overflow-hidden rounded-2xl bg-surface"
        tags={[tag]}
      >
        <path d={`${GROUND} V${HILL.h} H0 Z`} fill="color-mix(in srgb, currentColor 26%, var(--surface))" />
        <path d={GROUND} fill="none" stroke="currentColor" strokeWidth="4" />
        {stops.slice(0, at).map((s, i) => {
          const [x0, y0, x1, y1] = [hillX(s), hillY(s) - 8, hillX(stops[i + 1]), hillY(stops[i + 1]) - 8];
          return <path key={i} d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 - height(i) * 2} ${x1} ${y1}`} fill="none" stroke="var(--muted)" strokeWidth="2.5" strokeDasharray="1 7" {...round} />;
        })}
        {stops.slice(0, at).map((s, i) => (
          <circle key={i} cx={hillX(s)} cy={hillY(s) - 8} r="4.5" fill="var(--surface)" stroke="var(--muted)" strokeWidth="2" />
        ))}
        <circle cx={x} cy={y} r="11" fill="var(--ink)" stroke="var(--surface)" strokeWidth="2.5" />
      </Stage>
      <Axes up="more error" across="the network's weights" />
    </>
  );
}
const Hill = ({ step }: { step: number }) => <HillRun key={step} plan={HILL_STEPS[step]} per={step === 3 ? 280 : 640} bounce={step === 4} />;

// ---------------------------------------------------------------- 13.1 from noise to a picture

function Noise({ step }: { step: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const now = useRef(NOISE_STEPS[step]);
  const [label, setLabel] = useState(NOISE_STEPS[step]);
  const { play } = useAnimator();
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const [from, to] = [now.current, NOISE_STEPS[step]];
    play((ms) => {
      const t = Math.min(1, ms / 1500);
      now.current = from + (to - from) * t;
      paintSea(el, now.current);
      setLabel(now.current);
      return t >= 1;
    });
  }, [step, play]);
  return (
    <>
      <canvas ref={canvas} width={320} height={240} className="block aspect-[4/3] w-full rounded-2xl bg-fill" role="img" aria-label={["Colored static, with no picture in it.", "Mostly static, with some light near the top and blue near the bottom.", "A blurry sun over a sea, with some static left.", "A clear picture of the sun over the sea."][step]} />
      <div className="mt-3 flex items-center gap-3">
        <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface" aria-hidden>
          <span className="block h-full rounded-full bg-[var(--unit)]" style={{ width: `${label * 100}%` }} />
        </span>
        <span className={`w-32 text-right font-medium tabular-nums ${small}`}>Cleanup step {Math.round(label * 50)}</span>
      </div>
    </>
  );
}

// ---------------------------------------------------------------- 14.1 a mouse searching

const FOUND = search(SMALL_MAZE);
const Mouse = () => (
  <svg viewBox="0 0 40 40" className="h-[82%] w-[82%]" aria-hidden>
    <path d="M9 28 C1 28 1 19 7 17" stroke="#c98b8b" strokeWidth="2.2" fill="none" {...round} />
    <path d="M7.5 27 C7.5 17 16 12 24 14 C31 15.5 35 20 38 25.5 C39 28 37.5 30 35 30 H11 C9 30 7.5 29 7.5 27 Z" fill="#8a90a0" />
    <circle cx="21" cy="14" r="5.6" fill="#a6acba" />
    <circle cx="21" cy="14" r="3.1" fill="#dcb4ba" />
    <circle cx="30" cy="21.5" r="1.7" fill="#17181c" />
    <circle cx="38" cy="26.2" r="1.7" fill="#c98b8b" />
    <path d="M15 31.4 h4 M28 31.4 h4" stroke="#c98b8b" strokeWidth="2.2" {...round} />
  </svg>
);
const Cheese = () => (
  <svg viewBox="0 0 40 40" className="h-[80%] w-[80%]" aria-hidden>
    <path d="M4 21 L29 8 C34 11 36 15.5 36 21 Z" fill="#ffdc6b" />
    <path d="M4 21 H36 V31 A1.5 1.5 0 0 1 34.5 32.5 H5.5 A1.5 1.5 0 0 1 4 31 Z" fill="#f5b933" />
    <path d="M13 21 a4 4 0 0 0 8 0 Z" fill="#dd9b1c" />
    <circle cx="28" cy="26.5" r="2.9" fill="#dd9b1c" />
    <circle cx="10.5" cy="28" r="1.8" fill="#dd9b1c" />
    <ellipse cx="27" cy="15.5" rx="3" ry="1.8" fill="#eebb3c" />
  </svg>
);

function SearchMaze({ step }: { step: number }) {
  const reach = SEARCH_REACH[step];
  const before = step ? SEARCH_REACH[step - 1] : 0;
  const tracing = step === SEARCH_REACH.length - 1;
  const onPath = (x: number, y: number) => FOUND.path.some(([a, b]) => a === x && b === y);
  return (
    <Maze
      about={`A small maze with a mouse at the top left and cheese at the bottom right. ${tracing ? "A line shows the shortest path." : reach ? `Every square up to ${reach} steps from the mouse has its number of steps on it.` : ""}`}
      square={(x, y) => {
        const n = FOUND.steps[y][x];
        if (n === null || n > reach || (x === 0 && y === 0)) return undefined;
        const quiet = tracing && !onPath(x, y);
        const goal = x === GOAL[0] && y === GOAL[1];
        return {
          fill: quiet ? undefined : `color-mix(in srgb, var(--unit) ${tracing ? 34 : 56 - n * 7}%, var(--surface))`,
          art: (
            <g className={n > before ? "fig-step" : ""} style={nth((n - before - 1) * 6)}>
              <text x={goal ? 82 : 50} y={goal ? 22 : 52} textAnchor="middle" dominantBaseline="central" fontSize={goal ? 24 : 38} fontWeight="600" fill="var(--ink)" opacity={quiet ? 0.35 : 1}>
                {n}
              </text>
            </g>
          ),
        };
      }}
      drawn={
        tracing && (
          <path
            d={[...FOUND.path].reverse().map(([x, y], i) => `${i ? "L" : "M"}${(x + 0.5) * SIDE} ${(y + 0.5) * SIDE}`).join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="13"
            strokeOpacity="0.55"
            {...round}
            pathLength={1}
            className="fig-draw"
          />
        )
      }
      on={[{ key: "mouse", at: [0, 0], art: <Mouse /> }, { key: "cheese", at: GOAL, art: <Cheese /> }]}
    />
  );
}

// ---------------------------------------------------------------- 24.4 starlight

function Starlight({ step }: { step: number }) {
  const { star, dips, wide } = STARLIGHT[step];
  const [W, H] = [420, 232];
  const X = (time: number) => 18 + time * (W - 36);
  const Y = (light: number) => 26 + (1 - light) * 176;
  const repeats = dips.length > 1;
  return (
    <>
      <div className="relative">
        <Stage
          w={W}
          h={H}
          about={`Many measurements of star ${star}'s brightness over time. ${dips.length === 0 ? (step ? "They jump up and down with no pattern." : "They all sit near the same level.") : repeats ? "Three dips, the same distance apart." : "One short dip in the middle."}`}
          className="rounded-2xl bg-surface"
          tags={repeats ? [0, 1].map((i) => ({ x: X((dips[i] + dips[i + 1]) / 2), y: 196, text: "same gap", look: "strong" as const })) : dips.length ? [{ x: X(dips[0]), y: 196, text: "a dip", look: "strong" as const }] : []}
        >
          <path d={`M${X(0)} ${Y(0.94)} H${X(1)}`} stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="2 7" {...round} />
          {repeats &&
            [0, 1].map((i) => (
              <path key={i} d={`M${X(dips[i]) + 6} 176 H${X(dips[i + 1]) - 6} M${X(dips[i]) + 13} 170 L${X(dips[i]) + 6} 176 L${X(dips[i]) + 13} 182 M${X(dips[i + 1]) - 13} 170 L${X(dips[i + 1]) - 6} 176 L${X(dips[i + 1]) - 13} 182`} fill="none" stroke="var(--muted)" strokeWidth="2" {...round} />
            ))}
          {dips.length === 1 && <path d={`M${X(dips[0] - wide / 2)} 176 H${X(dips[0] + wide / 2)}`} stroke="var(--muted)" strokeWidth="2" {...round} />}
        </Stage>
        {/* On its own layer, so the measurements can arrive from left to right. */}
        <svg key={step} viewBox={`0 0 ${W} ${H}`} className="fig-wipe module-art absolute inset-0 block w-full" aria-hidden>
          {readings(step).map((r, i) => (
            <circle key={i} cx={X(r.time).toFixed(1)} cy={Y(r.light).toFixed(1)} r="3" fill="currentColor" fillOpacity="0.85" />
          ))}
        </svg>
      </div>
      <Axes up="brighter" across="time" />
    </>
  );
}

// ----------------------------------------------------------------

const DRAWINGS: Record<SimPicture, (props: { step: number }) => ReactNode> = { learning: Learning, neighbors: Neighbors, clusters: Clusters, robot: RobotMaze, hill: Hill, noise: Noise, search: SearchMaze, starlight: Starlight };

export default function StepPicture({ name, step }: { name: SimPicture; step: number }) {
  const Drawing = DRAWINGS[name];
  return <Drawing step={step} />;
}
