// One-of-a-kind lesson pictures. Where possible the picture is worked out by the same idea it explains:
// the maps run a real search, the hill walker really follows the slope, the worlds grow from their seed.

import type { CSSProperties, ReactNode } from "react";
import type { IconName, SceneName } from "@/core/figures/types";
import { downhill, search, staticShades } from "@/core/figures/worked";
import { smooth } from "./charts";
import Icon from "./icons";
import { Arrow, MarkIcon, nth, Tile, Words } from "./parts";
import Stage, { round, small } from "./Stage";
import WorldMap, { byColor, squares } from "./WorldMap";

const Inside = ({ name, x, y, size }: { name: IconName; x: number; y: number; size: number }) => (
  <svg x={x - size / 2} y={y - size / 2} width={size} height={size} viewBox="0 0 48 48">
    <Icon name={name} className="" />
  </svg>
);

// ---------------------------------------------------------------- pictures are numbers

type RGB = [number, number, number];
const LEAF = { cx: 0.64, cy: 0.19, rx: 0.14, ry: 0.065, turn: -28 };
/** The apple photo as a rule: which color is at this spot? The zoomed-in squares are read from it. */
function appleAt(u: number, v: number): RGB {
  const a = (-LEAF.turn * Math.PI) / 180;
  const [du, dv] = [u - LEAF.cx, v - LEAF.cy];
  const [lu, lv] = [du * Math.cos(a) - dv * Math.sin(a), du * Math.sin(a) + dv * Math.cos(a)];
  if ((lu / LEAF.rx) ** 2 + (lv / LEAF.ry) ** 2 < 1) return [92, 158, 62];
  if (v > 0.15 && v < 0.38 && Math.abs(u - (0.5 + (0.34 - v) * 0.2)) < 0.02) return [110, 72, 44];
  if ((u - 0.5) ** 2 + (v - 0.58) ** 2 < 0.29 ** 2) return [205, 58, 48];
  return v > 0.8 ? [201, 160, 116] : [207, 226, 236];
}
const paint = ([r, g, b]: RGB, wobble: number) => `rgb(${[r, g, b].map((c) => Math.max(0, Math.min(255, Math.round(c + wobble)))).join(" ")})`;

function Zoom() {
  const from = { u: 0.45, v: 0.1, size: 0.3 };
  const N = 10;
  const wobble = staticShades(N, 27, 4);
  const look = (x: number, y: number) => paint(appleAt(from.u + ((x + 0.5) / N) * from.size, from.v + ((y + 0.5) / N) * from.size), wobble[y][x] - 13);
  const near = { x: 1, y: 3, n: 3 };
  const label = "mt-2 block text-center text-[0.9375rem] font-semibold";
  return (
    <div className="grid grid-cols-[1fr_1.25rem_1fr_1.25rem_1fr] items-center gap-2 @sm:grid-cols-[1fr_2rem_1fr_2rem_1fr]" role="img" aria-label="A photo of an apple. Zooming in on the leaf shows small colored squares. Zooming in more shows nine big squares, each one flat color.">
      <span className="fig-step" style={nth(0)}>
        <svg viewBox="0 0 100 100" className="block w-full rounded-lg" aria-hidden>
          <rect width="100" height="100" fill="rgb(207 226 236)" />
          <rect y="80" width="100" height="20" fill="rgb(201 160 116)" />
          <path d="M50 34 L53.8 15" stroke="rgb(110 72 44)" strokeWidth="4" />
          <circle cx="50" cy="58" r="29" fill="rgb(205 58 48)" />
          <ellipse cx="39" cy="47" rx="5" ry="8" fill="#ffffff" opacity="0.35" transform="rotate(30 39 47)" />
          <ellipse cx={LEAF.cx * 100} cy={LEAF.cy * 100} rx={LEAF.rx * 100} ry={LEAF.ry * 100} fill="rgb(92 158 62)" transform={`rotate(${LEAF.turn} ${LEAF.cx * 100} ${LEAF.cy * 100})`} />
          <rect x={from.u * 100} y={from.v * 100} width={from.size * 100} height={from.size * 100} fill="none" stroke="#14161c" strokeWidth="2.5" />
        </svg>
        <span className={label}>A photo</span>
      </span>
      <Arrow className="-mt-7" />
      <span className="fig-step" style={nth(2)}>
        <svg viewBox={`0 0 ${N} ${N}`} className="block w-full rounded-lg" aria-hidden>
          {Array.from({ length: N * N }, (_, i) => (
            <rect key={i} x={i % N} y={Math.floor(i / N)} width="1.02" height="1.02" fill={look(i % N, Math.floor(i / N))} />
          ))}
          <rect x={near.x} y={near.y} width={near.n} height={near.n} fill="none" stroke="#14161c" strokeWidth="0.25" />
        </svg>
        <span className={label}>Zoom in</span>
      </span>
      <Arrow className="-mt-7" />
      <span className="fig-step" style={nth(4)}>
        <span className="grid grid-cols-3 gap-0.5 overflow-hidden rounded-lg" aria-hidden>
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className="aspect-square" style={{ background: look(near.x + (i % 3), near.y + Math.floor(i / 3)) }} />
          ))}
        </span>
        <span className={label}>Pixels</span>
      </span>
    </div>
  );
}

const CAT = ["#......#", "##....##", "########", "#.####.#", "########", "###..###", ".######.", "..####.."];
function Numbers() {
  const wobble = staticShades(8, 30, 2);
  return (
    <div className="grid gap-5 @sm:grid-cols-2" role="img" aria-label="On the left, a picture of a cat's face, which is what you see. On the right, a grid of 64 numbers, which is what the AI gets. Dark squares are small numbers and light squares are big ones.">
      <div className="fig-step" style={nth(0)}>
        <p className="mb-2 font-semibold">What you see</p>
        <span className="flex aspect-[2/1] items-center justify-center rounded-xl bg-[#f1efeb] @sm:aspect-square" aria-hidden>
          <Icon name="cat" className="h-4/5 w-4/5" style={{ color: "#3a3f4b", "--art2": "#8b8f9a", "--art-bg": "#f1efeb" } as CSSProperties} />
        </span>
      </div>
      <div className="fig-step" style={nth(2)}>
        <p className="mb-2 font-semibold">What the AI gets</p>
        <span className="grid aspect-square grid-cols-8 overflow-hidden rounded-xl text-[0.75rem] leading-none tabular-nums @max-sm:aspect-[8/5]" aria-hidden>
          {CAT.flatMap((row, y) =>
            [...row].map((c, x) => {
              const value = c === "#" ? 42 + wobble[y][x] : 224 + wobble[y][x];
              return (
                <span key={`${x}${y}`} className="flex items-center justify-center" style={{ background: `rgb(${value} ${value} ${value})`, color: c === "#" ? "#ffffff" : "#1a1b1f" }}>
                  {value}
                </span>
              );
            }),
          )}
        </span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- sound

function Sound() {
  const [W, H, mid] = [420, 130, 62];
  const height = (x: number) => Math.round(Math.sin(x / 21) * 30 * (0.55 + 0.45 * Math.sin(x / 67 + 0.6)) + Math.sin(x / 9) * 13);
  const xs = Array.from({ length: 27 }, (_, i) => 15 + i * 15);
  const curve = Array.from({ length: 141 }, (_, i): [number, number] => [i * 3, mid - height(i * 3)]);
  const listed = xs.filter((_, i) => i % 3 === 1);
  return (
    <Stage w={W} h={H + 26} about="A sound wave with a dot at every measurement, and the list of numbers it turns into." tags={listed.map((x) => ({ x, y: H + 14, text: height(x) < 0 ? `−${-height(x)}` : height(x), look: "strong" as const }))}>
      <path d={`M0 ${mid} H${W}`} stroke="var(--line-strong)" strokeWidth="1.5" />
      <path d={smooth(curve)} fill="none" stroke="var(--art2)" strokeWidth="3" {...round} pathLength={1} className="fig-draw" />
      {listed.map((x) => (
        <path key={x} d={`M${x} ${mid - height(x) + 7} V${H}`} stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="2 4" />
      ))}
      {xs.map((x, i) => (
        <circle key={x} cx={x} cy={mid - height(x)} r="4.5" fill="currentColor" stroke="var(--surface)" strokeWidth="1.5" className="fig-step" style={nth(i / 4)} />
      ))}
    </Stage>
  );
}

function Calls() {
  const shapes: [string, ReactNode][] = [
    ["A bird", <path key="b" d="M10 34 l5 -18 l5 14 l5 -16 l5 20 M42 34 l5 -18 l5 14 l5 -16 l5 20 M74 34 l5 -18 l5 14 l5 -16 l5 20" />],
    ["A frog", <path key="f" d="M12 48 V64 M20 44 V66 M28 48 V64 M50 48 V64 M58 44 V66 M66 48 V64 M88 48 V64 M96 44 V66" strokeWidth="5" />],
    ["A whale", <path key="w" d="M8 74 C24 74 30 50 48 52 S74 78 102 62" strokeWidth="5" />],
  ];
  return (
    <div role="img" aria-label="Three sound pictures. A bird is quick, high zigzags. A frog is short, low bursts. A whale is one long, low curve.">
      <div className="grid grid-cols-3 gap-3">
        {shapes.map(([name, shape], i) => (
          <div key={name} className="fig-step" style={nth(i * 2)}>
            <svg viewBox="0 0 110 86" className="unit-panel block w-full rounded-xl" fill="none" stroke="var(--unit)" strokeWidth="3.5" {...round} aria-hidden>
              {shape}
            </svg>
            <p className="mt-2 text-center text-[0.9375rem] font-semibold">{name}</p>
          </div>
        ))}
      </div>
      <p className={`mt-1 flex justify-between text-muted ${small}`} aria-hidden>
        <span>↑ higher sound</span>
        <span>time →</span>
      </p>
    </div>
  );
}

// ---------------------------------------------------------------- pictures from static

const STATIC = ["#20242e", "#5b6270", "#9aa1ad", "#d5d9df", "#b0563f", "#3f7fa8", "#6fa05a"];
function StaticLayer({ seed, opacity }: { seed: number; opacity: number }) {
  if (!opacity) return null;
  return (
    <g transform="scale(5)" opacity={opacity} shapeRendering="crispEdges">
      {byColor(staticShades(20, STATIC.length, seed)).map(([shade, cells]) => (
        <path key={shade} d={squares(cells)} fill={STATIC[shade]} />
      ))}
    </g>
  );
}
function KitePicture({ which, noise = 0, seed = 3 }: { which: "a" | "b"; noise?: number; seed?: number }) {
  const a = which === "a";
  return (
    <svg viewBox="0 0 100 100" className="block w-full rounded-lg" aria-hidden>
      <rect width="100" height="100" fill={a ? "#bfe2f6" : "#fbdcae"} />
      <circle cx={a ? 18 : 78} cy={a ? 18 : 46} r={a ? 8 : 12} fill={a ? "#fff3c4" : "#f59a55"} />
      <rect y={a ? 56 : 52} width="100" height="26" fill={a ? "#4fa9d2" : "#4d86a8"} />
      <path d={a ? "M0 74 Q40 66 100 78 V100 H0 Z" : "M0 80 Q50 70 100 70 V100 H0 Z"} fill={a ? "#f0d8a2" : "#d9b27c"} />
      {!a && <path d="M22 78 V70 M22 70 a3 3 0 1 1 .1 0 M22 73 L30 67 M22 78 L19 86 M22 78 L25 86" stroke="#3b3a44" strokeWidth="2" fill="none" strokeLinecap="round" />}
      <path d={a ? "M60 46 C48 56 60 62 44 74" : "M30 40 C32 50 24 54 30 67"} stroke="#7a2f28" strokeWidth="1.5" fill="none" />
      <g transform={a ? "translate(64 30) rotate(18)" : "translate(28 24) rotate(-22)"}>
        <path d="M0 -17 L12 0 L0 19 L-12 0 Z" fill="#d8392f" />
        <path d="M0 -17 L12 0 L0 19 Z" fill="#b12a22" />
      </g>
      <StaticLayer seed={seed} opacity={noise} />
    </svg>
  );
}
function Noise() {
  return (
    <div role="img" aria-label="Four pictures in a row. The first is pure static. Each one has less static, and the last is a red kite over a beach.">
      <div className="grid grid-cols-4 gap-2 @sm:gap-3">
        {[1, 0.74, 0.4, 0].map((n, i) => (
          <span key={n} className="fig-step" style={nth(i * 2)}>
            <KitePicture which="a" noise={n} />
          </span>
        ))}
      </div>
      <p className="mt-2.5 flex items-center gap-3 text-[0.9375rem] font-semibold">
        Pure static
        <Arrow className="flex-1" />A picture
      </p>
    </div>
  );
}
function Kites() {
  return (
    <div role="img" aria-label="The prompt “a red kite over a beach” used twice. Each time the AI starts from different static and ends with a different picture.">
      <p className="mx-auto w-fit rounded-full bg-fill px-4 py-2 text-[0.9375rem] font-medium">“a red kite over a beach”</p>
      <div className="mt-4 grid gap-x-7 gap-y-4 @sm:grid-cols-2">
        {(["a", "b"] as const).map((which, i) => (
          <div key={which} className="grid grid-cols-[1fr_1.75rem_1fr] items-center gap-2">
            <span className="fig-step" style={nth(i * 2)}>
              <KitePicture which={which} noise={1} seed={i ? 41 : 3} />
            </span>
            <Arrow />
            <span className="fig-step" style={nth(i * 2 + 1)}>
              <KitePicture which={which} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- training

function Hill() {
  const [W, H, bottom] = [420, 190, 316];
  const y = (x: number) => 162 - 0.00142 * (x - bottom) ** 2;
  const ground = Array.from({ length: 43 }, (_, i) => `${i ? "L" : "M"}${i * 10} ${y(i * 10).toFixed(1)}`).join(" ");
  const steps = downhill(52, bottom, 0.27, 7);
  const here = 2;
  return (
    <Stage
      w={W}
      h={H}
      about="A walker on a hillside in fog. Each small step goes downhill. The bottom, where there are the fewest mistakes, is hidden in the fog."
      tags={[
        { x: steps[here], y: y(steps[here]) - 60, text: "You are here", look: "strong" },
        { x: 320, y: 98, text: "Hidden in the fog:", look: "plain" },
        { x: 310, y: 176, text: "Fewest mistakes", look: "strong" },
      ]}
    >
      <path d={`${ground} V${H} H0 Z`} fill="color-mix(in srgb, currentColor 20%, var(--surface))" />
      <path d={ground} fill="none" stroke="currentColor" strokeWidth="3" />
      {steps.slice(0, -1).map((x, i) => (
        <path key={x} d={`M${x} ${y(x) - 5} Q${(x + steps[i + 1]) / 2} ${y((x + steps[i + 1]) / 2) - 26 + i * 2} ${steps[i + 1]} ${y(steps[i + 1]) - 5}`} fill="none" stroke={i < here ? "currentColor" : "var(--muted)"} strokeWidth="2.5" strokeDasharray={i < here ? undefined : "3 5"} {...round} />
      ))}
      {steps.map((x, i) => (
        <circle key={x} cx={x} cy={y(x) - 4} r="5" fill={i <= here ? "currentColor" : "var(--surface)"} stroke={i <= here ? "var(--surface)" : "var(--muted)"} strokeWidth="2" />
      ))}
      <g transform={`translate(${steps[here]} ${y(steps[here]) - 6})`} stroke="var(--ink)" strokeWidth="4" fill="none" {...round}>
        <circle cx="0" cy="-32" r="5" fill="var(--ink)" stroke="none" />
        <path d="M0 -25 V-13 L-5 0 M0 -13 L6 -1 M0 -22 L8 -16 M0 -22 L-6 -15" />
      </g>
      <g fill="color-mix(in srgb, var(--muted) 34%, var(--surface))">
        <path d="M206 96 Q206 76 230 78 Q240 56 266 64 Q284 42 312 58 Q340 40 362 60 Q392 50 404 70 Q420 70 420 84 V118 H222 Q206 116 206 96 Z" opacity="0.55" />
        <path d="M184 136 Q186 118 208 120 Q222 104 246 112 Q272 96 298 110 Q330 96 356 112 Q388 100 408 114 L420 116 V152 H200 Q184 152 184 136 Z" opacity="0.72" />
      </g>
    </Stage>
  );
}

function Boat() {
  const [cx, cy, r] = [196, 92, 46];
  const at = (deg: number, d = r): [number, number] => [cx + d * Math.cos((deg * Math.PI) / 180), cy + d * Math.sin((deg * Math.PI) / 180)];
  const target = ([x, y]: [number, number]) => (
    <g key={x} transform={`translate(${x} ${y})`}>
      <circle r="11" fill="var(--surface)" stroke="var(--warn)" strokeWidth="3.5" />
      <circle r="4" fill="var(--warn)" />
    </g>
  );
  const [bx, by] = at(-28);
  return (
    <Stage
      w={420}
      h={190}
      about="A boat race seen from above. The course runs from the start to a finish line that the boat never reaches. The boat goes around and around three targets instead."
      tags={[
        { x: 14, y: 172, text: "Start", side: "left", look: "strong" },
        { x: 406, y: 172, text: "Finish", side: "right", look: "strong" },
        { x: cx, y: cy, text: "+10 +10", look: "strong" },
      ]}
    >
      <rect width="420" height="190" rx="14" fill="color-mix(in srgb, currentColor 13%, var(--surface))" />
      <path d="M36 146 C60 60 110 150 150 92 M242 92 C290 40 320 150 372 92" fill="none" stroke="var(--line-strong)" strokeWidth="4" strokeDasharray="2 11" {...round} />
      <circle cx="36" cy="146" r="6" fill="var(--ink)" />
      <g transform="translate(366 24)">
        {Array.from({ length: 24 }, (_, i) => (
          <rect key={i} x={(i % 2) * 11} y={Math.floor(i / 2) * 11} width="11" height="11" fill={(i + Math.floor(i / 2)) % 2 ? "var(--ink)" : "var(--surface)"} />
        ))}
      </g>
      {[r - 5, r, r + 5].map((d, i) => (
        <circle key={d} cx={cx} cy={cy} r={d} fill="none" stroke="currentColor" strokeWidth="2" opacity={0.35 + i * 0.15} />
      ))}
      {[90, 210, 330].map((deg) => target(at(deg + 20)))}
      <g transform={`translate(${bx} ${by}) rotate(62)`}>
        <path d="M-17 -8 H6 Q17 -5 21 0 Q17 5 6 8 H-17 Z" fill="currentColor" stroke="var(--surface)" strokeWidth="2" />
        <rect x="-9" y="-4" width="11" height="8" rx="2" fill="var(--surface)" />
      </g>
    </Stage>
  );
}

function Fit() {
  const dots: [number, number][] = [[14, 104], [38, 66], [60, 82], [84, 40], [108, 58], [132, 26], [158, 52], [186, 24]];
  const fresh: [number, number] = [97, 53];
  const pattern = smooth([[8, 98], [50, 72], [97, 50], [145, 36], [194, 29]]);
  const swings: [number, number][] = [[14, 104], [26, 74], [38, 66], [49, 92], [60, 82], [72, 38], [84, 40], [96, 84], [108, 58], [120, 14], [132, 26], [145, 66], [158, 52], [172, 14], [186, 24]];
  return (
    <div>
      <div className="grid gap-5 @sm:grid-cols-2">
        {([["Memorized every dot", "bad", smooth(swings)], ["Found the pattern", "good", pattern]] as const).map(([title, mark, d], i) => (
          <div key={title} className="fig-step" style={nth(i * 2)}>
            <p className="mb-2 flex items-center gap-2 font-semibold">
              {title}
              <MarkIcon mark={mark} />
            </p>
            <Stage w={200} h={120} about={i ? "A smooth line passes close to all the dots, and close to a new dot too." : "A wiggly line goes through every practice dot, but misses a new dot by a lot."} className="rounded-xl bg-surface-raised ring-1 ring-line">
              <path d={d} fill="none" stroke="currentColor" strokeWidth="2.5" {...round} pathLength={1} className="fig-draw" />
              {dots.map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r="5" fill="var(--ink)" stroke="var(--surface-raised)" strokeWidth="1.5" />
              ))}
              <path d={`M${fresh[0]} ${fresh[1]} V${i ? 50 : 83}`} stroke="var(--warn)" strokeWidth="2.5" strokeDasharray="1 5" {...round} />
              <circle cx={fresh[0]} cy={fresh[1]} r="6" fill="var(--surface)" stroke="var(--warn)" strokeWidth="3" />
            </Stage>
          </div>
        ))}
      </div>
      <p className={`mt-3 flex gap-5 ${small}`}>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-ink" aria-hidden />
          practice examples
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full border-[3px] border-warn" aria-hidden />a new one
        </span>
      </p>
    </div>
  );
}

// ---------------------------------------------------------------- space

function Transit() {
  const STAR = "#f2b33a";
  return (
    <Stage
      w={420}
      h={196}
      about="A planet moves across a star. Below, a line shows the star's light. The line dips while the planet is in front."
      tags={[
        { x: 0, y: 18, text: "A star", side: "left", look: "strong" },
        { x: 0, y: 122, text: "Its light", side: "left", look: "strong" },
      ]}
    >
      <circle cx="210" cy="54" r="48" fill={STAR} />
      <path d="M96 62 H324" stroke="var(--line-strong)" strokeWidth="2" strokeDasharray="3 6" />
      <path d="M166 74 V148 M254 74 V148" stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="3 5" />
      <circle cx="104" cy="62" r="9" fill="var(--muted)" opacity="0.45" />
      <circle cx="210" cy="62" r="9" fill="#1b2233" />
      <circle cx="318" cy="62" r="9" fill="var(--muted)" opacity="0.45" />
      <path d="M336 62 H352 M346 56 L352 62 L346 68" fill="none" stroke="var(--muted)" strokeWidth="2.5" {...round} />
      <path d="M0 146 H158 C166 146 166 176 176 176 H244 C254 176 254 146 262 146 H420" fill="none" stroke="currentColor" strokeWidth="3.5" {...round} pathLength={1} className="fig-draw" />
    </Stage>
  );
}
function Planets() {
  // In order from the star: b, c, i, d, e, f, g, h. Bigger circles are bigger planets.
  const planets = [[70, 5], [96, 4.6], [126, 5.2], [160, 8], [194, 7.6], [230, 8.2], [284, 17], [352, 21]];
  return (
    <Stage
      w={420}
      h={128}
      about="The star Kepler-90 with eight planets in a line. The third planet from the star is circled and labeled Kepler-90i."
      tags={[
        { x: 126, y: 104, text: "Kepler-90i", look: "strong" },
        { x: 420, y: 118, text: "not to scale", side: "right" },
      ]}
    >
      <clipPath id="star-edge">
        <rect width="60" height="128" />
      </clipPath>
      <circle cx="-14" cy="56" r="56" fill="#f2b33a" clipPath="url(#star-edge)" />
      <path d="M46 56 H404" stroke="var(--line-strong)" strokeWidth="1.5" />
      {planets.map(([x, r], i) => (
        <circle key={x} cx={x} cy="56" r={r} fill={i === 2 ? "currentColor" : "var(--art2)"} stroke="var(--surface)" strokeWidth="2" className="fig-step" style={nth(i / 1.5)} />
      ))}
      <circle cx="126" cy="56" r="13" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M126 72 V92" stroke="currentColor" strokeWidth="2.5" {...round} />
    </Stage>
  );
}

// ---------------------------------------------------------------- game worlds

function Worlds() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {[12, 58].map((seed, i) => (
        <div key={seed} className="fig-step" style={nth(i * 2)}>
          <WorldMap seed={seed} width={20} height={14} className="rounded-xl" />
          <p className="mt-2 text-center font-semibold tabular-nums">Seed {seed}</p>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------- health

function Scan() {
  const rib = (i: number, s: 1 | -1) => {
    const y = 34 + i * 21;
    return `M${210 + s * 9} ${y} C${210 + s * 40} ${y - 16} ${210 + s * (78 + i * 2)} ${y - 6} ${210 + s * (84 + i * 2)} ${y + 24}`;
  };
  return (
    <Stage w={420} h={206} about="A chest X-ray. The AI has drawn a box around a small pale spot, with the words “Look here”.">
      <rect x="84" width="252" height="206" rx="14" fill="#0f141d" />
      <path d="M196 26 C150 22 122 70 120 168 C150 184 186 176 198 158 Z M224 26 C270 22 298 70 300 168 C270 184 234 176 222 158 Z" fill="#1c2635" />
      <path d="M200 96 C178 112 176 150 206 164 C240 172 256 138 226 100 Z" fill="#4a5a6e" />
      <path d={[0, 1, 2, 3, 4, 5, 6].flatMap((i) => [rib(i, 1), rib(i, -1)]).join(" ")} stroke="#8ea2b8" strokeOpacity="0.5" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M150 20 Q180 6 204 22 M270 20 Q240 6 216 22" stroke="#a9bacd" strokeOpacity="0.7" strokeWidth="7" fill="none" strokeLinecap="round" />
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x="202" y={14 + i * 17} width="16" height="13" rx="4" fill="#a9bacd" fillOpacity="0.65" />
      ))}
      <ellipse cx="268" cy="92" rx="10" ry="8" fill="#e4edf6" fillOpacity="0.85" />
      <rect x="246" y="70" width="44" height="44" rx="5" fill="none" stroke="#f7c148" strokeWidth="3.5" className="fig-step" style={nth(4)} />
      <path d="M290 78 H346" stroke="#f7c148" strokeWidth="3" className="fig-step" style={nth(4)} />
      <g className="fig-step" style={nth(5)}>
        <rect x="338" y="62" width="82" height="32" rx="8" fill="#f7c148" />
        <text x="379" y="78" textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="600" fill="#231a00">
          Look here
        </text>
      </g>
    </Stage>
  );
}

function Protein() {
  // Four kinds of building block. The order is the same in both drawings.
  const shades = ["currentColor", "var(--art2)", "color-mix(in srgb, currentColor 45%, var(--ink))", "color-mix(in srgb, currentColor 72%, var(--surface))"];
  const order = "abcadbacbdacabdcbadcab";
  const n = 22;
  const chain = Array.from({ length: n }, (_, i): [number, number] => [12 + i * 7.6, 62 + Math.sin(i * 0.95) * 13]);
  // Up and down through a small block, then twisted, so neighbors on the chain stay neighbors.
  const block = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 3], [1, 2], [1, 1], [1, 0], [2, -0.4], [2, 0.8], [2, 1.9], [2, 3], [2, 4.1], [3, 4], [3, 3], [3, 2], [3, 1], [3, 0], [4, 0.9], [4, 2], [4, 3], [5, 2.4]];
  const folded = block.map(([col, row]): [number, number] => {
    const [dx, dy] = [(col - 2.2) * 14.5, (row - 2) * 14.5];
    const turn = 0.5 + Math.hypot(dx, dy) * 0.018;
    return [346 + dx * Math.cos(turn) - dy * Math.sin(turn), 60 + dx * Math.sin(turn) + dy * Math.cos(turn)];
  });
  const beads = (at: [number, number][], r: number) => (
    <>
      <path d={smooth(at)} fill="none" stroke="var(--line-strong)" strokeWidth="3" />
      {at.map(([x, y], i) => (
        <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={r} fill={shades["abcd".indexOf(order[i])]} stroke="var(--surface)" strokeWidth="1.5" />
      ))}
    </>
  );
  return (
    <Stage
      w={420}
      h={146}
      about="A long chain of small building blocks. AlphaFold predicts the folded 3D shape the same chain makes."
      tags={[
        { x: 92, y: 132, text: "A chain of building blocks", look: "strong" },
        { x: 236, y: 38, text: "AlphaFold", look: "strong" },
        { x: 346, y: 132, text: "Its folded shape", look: "strong" },
      ]}
    >
      <g className="fig-step">{beads(chain, 6.5)}</g>
      <path d="M202 62 H268 M258 53 L268 62 L258 71" fill="none" stroke="var(--line-strong)" strokeWidth="3" {...round} />
      <g className="fig-step" style={nth(3)}>
        {beads(folded, 7.5)}
      </g>
    </Stage>
  );
}

// ---------------------------------------------------------------- finding a way

const TOWN = search([
  "....#...........",
  ".S..#..###......",
  "....#....#......",
  ".##......#......",
  "....##...#G.....",
  "....#....#......",
  "................",
]);
function SearchMap() {
  const { width, height, steps, walls, path, start, goal } = TOWN;
  const cells = (yes: (x: number, y: number) => boolean) => squares(steps.flatMap((row, y) => row.flatMap((_, x): [number, number][] => (yes(x, y) ? [[x, y]] : []))), 0.08);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="module-art block w-full rounded-xl" role="img" aria-label="A map of squares with walls. Pale squares are the ones the search tried. A dark line shows the shortest way it found from the robot to the flag.">
      <path d={cells((x, y) => !walls[y][x])} fill="var(--fill)" />
      <path d={cells((x, y) => steps[y][x] !== null)} fill="color-mix(in srgb, currentColor 24%, var(--surface))" />
      <path d={cells((x, y) => walls[y][x])} fill="var(--muted)" />
      <path d={path.map(([x, y], i) => `${i ? "L" : "M"}${x + 0.5} ${y + 0.5}`).join(" ")} fill="none" stroke="currentColor" strokeWidth="0.3" {...round} pathLength={1} className="fig-draw" />
      {([[start, "robot"], [goal, "flag"]] as const).map(([[x, y], icon]) => (
        <g key={icon}>
          <rect x={x + 0.04} y={y + 0.04} width="0.92" height="0.92" rx="0.18" fill="var(--surface)" stroke="currentColor" strokeWidth="0.07" />
          <Inside name={icon} x={x + 0.5} y={y + 0.5} size={0.66} />
        </g>
      ))}
    </svg>
  );
}

const WAVE = search([".........", "S..#.....", "...#..#..", "...#..#G.", "......#.."]);
function Wavefront() {
  const { steps, walls, goal } = WAVE;
  const last = steps[goal[1]][goal[0]]!;
  return (
    <div className="grid grid-cols-9 gap-1 text-[0.8125rem] font-semibold tabular-nums @sm:text-[0.9375rem]" role="img" aria-label={`A grid of squares. Each one is numbered by how many steps it is from the start. The goal is ${last} steps away.`}>
      {steps.flatMap((row, y) =>
        row.map((n, x) => {
          const isGoal = x === goal[0] && y === goal[1];
          return (
            <span
              key={`${x}${y}`}
              className={`flex aspect-square items-center justify-center rounded-md @sm:aspect-[5/4] ${isGoal ? "ring-[3px] ring-[var(--unit)]" : n === null && !walls[y][x] ? "bg-fill" : "fig-step"}`}
              style={walls[y][x] ? { background: "var(--muted)" } : n === null ? undefined : { ...nth(n), background: isGoal ? "var(--surface)" : `color-mix(in srgb, var(--unit) ${Math.round(58 - (n / last) * 50)}%, var(--surface))` }}
            >
              {isGoal ? <Icon name="flag" className="h-3/5 w-3/5" /> : n}
            </span>
          );
        }),
      )}
    </div>
  );
}

function Routes() {
  return (
    <Stage
      w={420}
      h={186}
      about="A map with two ways from home to a concert. The highway takes 18 minutes and has a 4 dollar toll. Main Street takes 26 minutes and is free."
      tags={[
        { x: 170, y: 26, text: "Highway: 18 min, $4 toll", look: "chip" },
        { x: 262, y: 162, text: "Main Street: 26 min, free", look: "chip" },
      ]}
    >
      <rect width="420" height="186" rx="14" fill="var(--fill)" />
      <path d="M0 62 H420 M0 106 H420 M96 0 V186 M176 0 V186 M256 0 V186 M330 0 V186" stroke="var(--surface)" strokeWidth="7" />
      <path d="M44 146 C40 40 90 48 200 50 S360 30 376 84" fill="none" stroke="currentColor" strokeWidth="8" {...round} />
      <path d="M44 146 H96 V106 H176 V134 H330 V106 H376 V84" fill="none" stroke="var(--ink)" strokeWidth="5" strokeDasharray="1 9" {...round} />
      {([[44, 146, "house"], [376, 84, "flag"]] as const).map(([x, y, icon]) => (
        <g key={icon}>
          <circle cx={x} cy={y} r="19" fill="var(--surface)" stroke="currentColor" strokeWidth="3" />
          <Inside name={icon} x={x} y={y} size={22} />
        </g>
      ))}
    </Stage>
  );
}

type End = "win" | "lose" | "tie";
function Futures() {
  const moves: { x: number; ends: [End, End] }[] = [{ x: 142, ends: ["win", "lose"] }, { x: 252, ends: ["win", "tie"] }, { x: 362, ends: ["lose", "tie"] }];
  const best = 1;
  const root = 252;
  const end = (e: End, x: number) => (
    <g key={x} transform={`translate(${x} 158)`}>
      <circle r="13" fill={e === "win" ? "var(--success)" : e === "lose" ? "var(--warn)" : "var(--muted)"} />
      <path d={e === "win" ? "M-5.5 0.5 L-1.5 4.5 L6 -4" : e === "lose" ? "M-4.5 -4.5 L4.5 4.5 M4.5 -4.5 L-4.5 4.5" : "M-5 -3 H5 M-5 3 H5"} fill="none" stroke="var(--surface)" strokeWidth="3" {...round} />
    </g>
  );
  return (
    <div>
      <Stage
        w={420}
        h={176}
        about="A tree of possible futures. The AI has three moves. After each one you have two replies. Two of the AI's moves can end with it losing. The highlighted one can only end in a win or a tie, so it picks that."
        tags={[
          { x: 0, y: 50, text: "The AI's move", side: "left" },
          { x: 0, y: 118, text: "Your reply", side: "left" },
          { x: 0, y: 158, text: "The end", side: "left" },
        ]}
      >
        {moves.map((m, i) => (
          <g key={m.x} stroke={i === best ? "currentColor" : "var(--line-strong)"} strokeWidth={i === best ? 5 : 2.5} fill="none" {...round}>
            <path d={`M${root} 18 L${m.x} 84`} />
            {[-27, 27].map((d) => (
              <path key={d} d={`M${m.x} 84 L${m.x + d} 146`} />
            ))}
          </g>
        ))}
        <circle cx={root} cy="18" r="13" fill="var(--ink)" stroke="var(--surface)" strokeWidth="2" />
        {moves.map((m, i) => (
          <circle key={m.x} cx={m.x} cy="84" r="13" fill={i === best ? "currentColor" : "var(--art2)"} stroke="var(--surface)" strokeWidth="2" />
        ))}
        {moves.flatMap((m) => m.ends.map((e, k) => end(e, m.x + (k ? 27 : -27))))}
      </Stage>
      <p className={`mt-3 flex flex-wrap gap-x-5 gap-y-1 ${small}`}>
        <span className="flex items-center gap-1.5">
          <MarkIcon mark="good" className="h-4.5 w-4.5" />
          AI wins
        </span>
        <span className="flex items-center gap-1.5">
          <MarkIcon mark="bad" className="h-4.5 w-4.5" />
          AI loses
        </span>
        <span className="flex items-center gap-1.5">
          <svg viewBox="0 0 20 20" className="h-4.5 w-4.5" aria-hidden>
            <circle cx="10" cy="10" r="10" fill="var(--muted)" />
            <path d="M6 8 H14 M6 12 H14" stroke="var(--surface)" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          a tie
        </span>
      </p>
    </div>
  );
}

// ---------------------------------------------------------------- fairness and privacy

function Places() {
  const cloud = (cx: number, cy: number, n: number, spread: number) =>
    Array.from({ length: n }, (_, i): [number, number] => {
      const d = spread * Math.sqrt((i + 0.6) / n);
      return [Math.round(cx + d * Math.cos(i * 2.4)), Math.round(cy + d * 0.8 * Math.sin(i * 2.4))];
    });
  return (
    <Stage
      w={420}
      h={196}
      about="A map with location dots. Three places have clusters of dots: where you sleep, where you spend weekdays, and where you go on Tuesdays."
      tags={[
        { x: 86, y: 26, text: "Where you sleep", look: "chip" },
        { x: 214, y: 176, text: "Where you spend weekdays", look: "chip" },
        { x: 328, y: 24, text: "Where you go Tuesdays", look: "chip" },
      ]}
    >
      <rect width="420" height="196" rx="14" fill="var(--fill)" />
      <path d="M0 98 H420 M0 150 H420 M0 46 H420 M56 0 V196 M142 0 V196 M284 0 V196 M372 0 V196" stroke="var(--surface)" strokeWidth="7" />
      <path d="M86 78 C120 98 160 98 214 118 M214 118 C270 118 300 90 332 74" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="1 7" {...round} />
      {[...cloud(86, 78, 22, 26), ...cloud(214, 122, 20, 28), ...cloud(332, 74, 6, 13)].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.5" fill="currentColor" stroke="var(--surface)" strokeWidth="1.5" className="fig-step" style={nth(i / 6)} />
      ))}
    </Stage>
  );
}

function Faces() {
  const one = <Tile icon="face" size="h-14 w-14" art="h-9 w-9" />;
  return (
    <div className="grid gap-6 @sm:grid-cols-2 @sm:gap-0 @sm:divide-x @sm:divide-line">
      <div className="@sm:pr-5">
        <Words label="Face unlock" detail="“Is this the owner?”" />
        <div className="mt-4 flex h-24 items-center gap-3" aria-hidden>
          {one}
          <Arrow className="w-8" />
          <span className="flex h-24 w-15 items-center justify-center rounded-xl border-[3px] border-line-strong">
            <Icon name="face" className="h-9 w-9" />
          </span>
        </div>
        <p className="mt-3 text-[0.9375rem]">1 face against 1 saved face</p>
      </div>
      <div className="@sm:pl-5">
        <Words label="Face recognition" detail="“Who is this?”" />
        <div className="mt-4 flex h-24 items-center gap-3" aria-hidden>
          {one}
          <Arrow className="w-8" />
          <span className="grid grid-cols-4 gap-1.5 rounded-xl border-[3px] border-line-strong p-2">
            {Array.from({ length: 12 }, (_, i) => (
              <Icon key={i} name="face" className={`h-5 w-5 ${i === 6 ? "" : "opacity-40"}`} />
            ))}
          </span>
        </div>
        <p className="mt-3 text-[0.9375rem]">1 face against a huge database</p>
      </div>
    </div>
  );
}

function Ramp() {
  const building = (
    <>
      <path d="M120 14 H196 V96 H120 Z" fill="var(--art2)" />
      <path d="M112 16 L158 -6 L204 16 Z" fill="currentColor" />
      <rect x="140" y="36" width="34" height="60" rx="3" fill="var(--surface)" />
      <circle cx="167" cy="68" r="2.5" fill="currentColor" />
    </>
  );
  const stairs = <path d="M196 124 H92 V117.5 H102 V110 H112 V103 H120 V96 H196 Z" fill="var(--muted)" />;
  return (
    <div className="grid gap-6 @sm:grid-cols-2">
      {(["Same for everyone", "What each person needs"] as const).map((title, i) => (
        <div key={title} className="fig-step" style={nth(i * 2)}>
          <p className="mb-3 flex items-center gap-2 font-semibold">
            {title}
            <MarkIcon mark={i ? "good" : "bad"} />
          </p>
          <Stage w={210} h={132} about={i ? "The same building with a ramp beside the stairs. A person in a wheelchair is going up it." : "A building with only stairs. A person in a wheelchair is stuck at the bottom."}>
            <path d="M0 124 H210" stroke="var(--line-strong)" strokeWidth="3" />
            {building}
            {stairs}
            {i === 1 && <path d="M8 124 L104 96 H120 V124 Z" fill="currentColor" />}
            <g transform={i ? "rotate(-16 58 86)" : undefined}>
              <Inside name="wheelchair" x={i ? 58 : 54} y={i ? 84 : 99} size={46} />
            </g>
          </Stage>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------- energy

function House120() {
  const house = Array.from({ length: 120 }, (_, i) => `M${(i % 20) * 11 + 1} ${Math.floor(i / 20) * 12 + 5.5}l4.5 -4 l4.5 4 h-1.2 v4.5 h-6.6 v-4.5 z`).join("");
  return (
    <div className="flex flex-col items-center gap-3 @sm:flex-row @sm:gap-4" role="img" aria-label="Training one large AI model used about as much electricity as 120 small houses use in a year.">
      <div className="fig-step flex shrink-0 items-center gap-3 @sm:w-24 @sm:flex-col @sm:text-center" style={nth(0)}>
        <Tile icon="server" />
        <Words label="Training one model" />
      </div>
      <span className="text-2xl font-semibold text-muted" aria-hidden>
        =
      </span>
      <div className="fig-step w-full min-w-0 flex-1" style={nth(2)}>
        <svg viewBox="0 0 220 72" className="module-art block w-full" aria-hidden>
          <path d={house} fill="currentColor" />
        </svg>
        <p className="mt-2 text-center text-[0.9375rem] font-semibold">120 homes, for a year</p>
      </div>
    </div>
  );
}
function Burst() {
  const tiny = Array.from({ length: 34 * 15 }, (_, i): [number, number] => [i % 34, Math.floor(i / 34)]);
  return (
    <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,4fr)] items-end gap-6">
      <div className="fig-step" style={nth(0)}>
        <span className="block aspect-square rounded-lg bg-[var(--unit)]" aria-hidden />
        <Words label="Training" detail="one giant job" className="mt-3" />
      </div>
      <div className="fig-step" style={nth(2)}>
        <svg viewBox="0 0 34 15" className="module-art block w-full" aria-hidden>
          <path d={squares(tiny, 0.34)} fill="currentColor" />
        </svg>
        <Words label="Everyday answers" detail="tiny, but millions of them" className="mt-3" />
      </div>
    </div>
  );
}

const SCENES: Record<SceneName, () => ReactNode> = {
  zoom: Zoom, numbers: Numbers, sound: Sound, calls: Calls, noise: Noise, kites: Kites, hill: Hill, boat: Boat, fit: Fit, transit: Transit, planets: Planets, worlds: Worlds,
  scan: Scan, routes: Routes, futures: Futures, places: Places, faces: Faces, ramp: Ramp, protein: Protein, search: SearchMap, wavefront: Wavefront, house120: House120, burst: Burst,
};
export function Scene({ name }: { name: SceneName }) {
  const Picture = SCENES[name];
  return <Picture />;
}
