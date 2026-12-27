// One drawing per module, each showing the module's actual idea (a scatter plot split by a line for
// "Sorting Machines", words joined by attention arcs for "Inside Chatbots"). Flat SVG in two
// shades of its unit's color (`.module-art` in app/globals.css). Decorative, so hidden
// from screen readers; the module's title always sits beside it.

import type { ReactNode } from "react";

const A = "currentColor";
const B = "var(--art2)";
const line = { fill: "none", stroke: A, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const line2 = { ...line, stroke: B };

const dots = (pts: number[][], r: number, fill = A) => pts.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />);
const boxes = (pts: number[][], s: number, fill = A) => pts.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={s} height={s} rx={s * 0.22} fill={fill} />);

export type ArtName = number | "modules" | "daily" | "glossary" | "badges" | "lost" | "games" | "lab" | "run" | "tune" | "train" | "rush" | "trust" | "case";

const ART: Record<string, ReactNode> = {
  // Examples go in, a guess comes out.
  1: (
    <>
      <path d="M14 20 L44 48 M14 48 H44 M14 76 L44 48 M60 48 H80" {...line} />
      {dots([[14, 20], [14, 48], [14, 76]], 8)}
      <rect x="34" y="34" width="28" height="28" rx="4" fill={B} />
      <path d="M82 36 L94 48 L82 60 L70 48 Z" fill={A} />
    </>
  ),
  // An eye whose pupil is pixels.
  2: (
    <>
      <path d="M5 48 Q48 2 91 48 Q48 94 5 48 Z" {...line} />
      {boxes([[34, 34], [54, 34], [44, 44], [34, 54], [54, 54]], 9)}
      {boxes([[44, 34], [34, 44], [54, 44], [44, 54]], 9, B)}
    </>
  ),
  // A sentence with its next word still blank.
  3: (
    <>
      <path d="M8 12 H88 V68 H44 L24 86 V68 H8 Z" fill={A} />
      <path d="M20 30 H44 M52 30 H76 M20 50 H36" stroke="var(--art-bg)" strokeWidth="7" />
      <rect x="44" y="42" width="32" height="16" rx="4" fill={B} />
    </>
  ),
  // Look closely before you believe it.
  4: (
    <>
      <circle cx="40" cy="40" r="29" {...line} />
      <path d="M61 61 L88 88" stroke={A} strokeWidth="12" />
      <path d="M26 40 L37 51 L56 29" {...line2} strokeWidth="8" />
    </>
  ),
  5: (
    <>
      <path d="M8 88 V68 H28 V50 H48 V32 H68 V88 Z" fill={A} />
      <path d="M78 88 V10" {...line} />
      <path d="M78 10 L54 20 L78 30 Z" fill={B} />
    </>
  ),
  // A table of data with one column picked out.
  6: (
    <>
      {boxes([[8, 8], [8, 30], [8, 52], [8, 74], [52, 8], [52, 30], [52, 52], [52, 74], [74, 8], [74, 30], [74, 52], [74, 74]], 15)}
      {boxes([[30, 8], [30, 30], [30, 52], [30, 74]], 15, B)}
    </>
  ),
  // Practice keeps improving while the real test levels off.
  7: (
    <>
      <path d="M10 6 V86 H92" {...line} />
      <path d="M16 78 Q30 34 54 24 T90 12" {...line} />
      <path d="M16 78 Q32 46 52 46 T90 58" {...line2} strokeWidth="7" />
    </>
  ),
  // Two groups and the line that splits them.
  8: (
    <>
      {dots([[16, 26], [34, 14], [32, 40], [14, 52], [52, 22]], 7)}
      {boxes([[70, 42], [52, 58], [74, 66], [36, 74], [58, 78]], 13, B)}
      <path d="M6 82 L90 14" {...line} />
    </>
  ),
  // Groups found without labels.
  9: (
    <>
      <circle cx="28" cy="28" r="22" {...line} strokeWidth="3.5" />
      <circle cx="72" cy="38" r="19" {...line} strokeWidth="3.5" />
      <circle cx="42" cy="74" r="18" {...line} strokeWidth="3.5" />
      {dots([[20, 22], [36, 24], [26, 38]], 5)}
      {dots([[66, 32], [80, 36], [70, 48]], 5, B)}
      {boxes([[32, 66], [46, 68], [37, 79]], 9)}
    </>
  ),
  // Try, miss, try again, reach the goal.
  10: (
    <>
      <path d="M12 84 V60 H34 V84 M34 60 V36 H60 V62 M60 36 V14 H78" {...line} />
      <path d="M27 77 L41 91 M41 77 L27 91 M53 55 L67 69 M67 55 L53 69" {...line2} strokeWidth="6" />
      <rect x="74" y="4" width="20" height="20" rx="4" fill={B} />
      <circle cx="12" cy="84" r="8" fill={A} />
    </>
  ),
  // Layers of neurons.
  11: (
    <>
      <path d="M12 24 L48 12 M12 24 L48 48 M12 24 L48 84 M12 72 L48 12 M12 72 L48 48 M12 72 L48 84 M48 12 L84 48 M48 48 L84 48 M48 84 L84 48" {...line} strokeWidth="2.5" />
      {dots([[12, 24], [12, 72], [84, 48]], 10)}
      {dots([[48, 12], [48, 48], [48, 84]], 10, B)}
    </>
  ),
  // Each word looks back at earlier words.
  12: (
    <>
      <path d="M80 58 V44 Q80 8 46 8 T14 44 V58 M80 58 V46 Q80 28 63 28 T46 46 V58" {...line} strokeWidth="4" />
      <rect x="4" y="60" width="22" height="22" rx="4" fill={A} />
      <rect x="36" y="60" width="22" height="22" rx="4" fill={A} />
      <rect x="68" y="60" width="24" height="22" rx="4" fill={B} />
    </>
  ),
  // Noise on one side, a picture on the other.
  13: (
    <>
      <rect x="6" y="14" width="84" height="68" rx="4" {...line} />
      {boxes([[14, 22], [32, 22], [23, 31], [14, 40], [32, 40], [23, 49], [14, 58], [32, 58], [23, 67]], 8)}
      <path d="M46 79 L62 50 L87 79 Z" fill={A} />
      <circle cx="72" cy="32" r="8" fill={B} />
    </>
  ),
  // A search tree with the chosen path.
  14: (
    <>
      <path d="M48 16 L20 48 M20 48 L10 80 M20 48 L34 80 M76 48 L90 80" {...line} strokeWidth="4" />
      <path d="M48 16 L76 48 L62 80" {...line2} strokeWidth="8" />
      {dots([[48, 14], [20, 48], [10, 82], [34, 82], [90, 82]], 8)}
      {dots([[76, 48], [62, 82]], 9, B)}
    </>
  ),
  // A car from above, scanning the road.
  15: (
    <>
      <path d="M48 46 L6 4 H90 Z" fill={B} />
      <rect x="32" y="38" width="32" height="54" rx="8" fill={A} />
      <path d="M38 54 H58 M38 80 H58" stroke="var(--art-bg)" strokeWidth="6" />
    </>
  ),
  // A scale that doesn't balance.
  16: (
    <>
      <path d="M48 10 V84 M26 86 H70 M12 34 L84 18" {...line} />
      <path d="M0 60 L12 34 L24 60 Z" {...line} strokeWidth="3.5" />
      <path d="M0 60 H26 Q24 74 13 74 T0 60 Z" fill={B} />
      <path d="M70 44 H96 Q94 58 83 58 T70 44 Z" fill={A} />
      <path d="M71 44 L84 18 L95 44" {...line} strokeWidth="3.5" />
    </>
  ),
  17: (
    <>
      <path d="M26 44 V28 Q26 8 48 8 T70 28 V44" {...line} strokeWidth="9" />
      <rect x="12" y="42" width="72" height="48" rx="4" fill={A} />
      <path d="M48 54 a9 9 0 0 1 5 16 V82 H43 V70 a9 9 0 0 1 5 -16 Z" fill={B} />
    </>
  ),
  18: (
    <>
      <path d="M62 8 L88 34 L36 86 L10 60 Z" fill={A} transform="translate(2 -2)" />
      <path d="M12 58 L38 84 L4 92 Z" fill={B} />
      <path d="M56 14 L82 40" stroke="var(--art-bg)" strokeWidth="5" transform="translate(-2 6)" />
    </>
  ),
  19: (
    <>
      <circle cx="48" cy="48" r="40" {...line} />
      <path d="M48 8 V88 M8 48 H88 M48 8 Q18 48 48 88 M48 8 Q78 48 48 88" {...line} strokeWidth="3.5" />
      <path d="M48 48 H88 Q86 84 48 88 Q70 70 68 48 Z" fill={B} />
    </>
  ),
  20: (
    <>
      <path d="M48 6 L92 32 H4 Z" fill={B} />
      <path d="M18 40 V74 M38 40 V74 M58 40 V74 M78 40 V74" stroke={A} strokeWidth="10" />
      <rect x="6" y="78" width="84" height="12" rx="4" fill={A} />
    </>
  ),
  21: (
    <>
      <path d="M46 24 Q28 10 4 16 V78 Q28 72 46 86 Z" fill={A} />
      <path d="M50 24 Q68 10 92 16 V78 Q68 72 50 86 Z" fill={B} />
      <path d="M14 34 Q26 32 36 38 M14 50 Q26 48 36 54" fill="none" stroke="var(--art-bg)" strokeWidth="5" />
    </>
  ),
  22: (
    <>
      <path d="M34 6 H62 V34 H90 V62 H62 V90 H34 V62 H6 V34 H34 Z" fill={B} />
      <path d="M0 50 H28 L38 28 L54 70 L64 50 H96" {...line} strokeWidth="6" />
    </>
  ),
  // A tic-tac-toe game one move from the end.
  23: (
    <>
      <path d="M34 6 V90 M62 6 V90 M6 34 H90 M6 62 H90" {...line} />
      <path d="M11 11 L27 27 M27 11 L11 27 M40 40 L56 56 M56 40 L40 56" {...line2} strokeWidth="7" />
      <circle cx="77" cy="19" r="8.5" {...line} />
      <circle cx="19" cy="77" r="8.5" {...line} />
      <rect x="69" y="69" width="16" height="16" rx="4" fill={B} />
    </>
  ),
  24: (
    <>
      <path d="M38 8 V38 L10 88 H86 L58 38 V8 M30 8 H66" {...line} />
      <path d="M29 58 H67 L82 85 H14 Z" fill={B} />
      {dots([[40, 72], [56, 68]], 5)}
    </>
  ),
  25: (
    <>
      {dots([[30, 24]], 15)}
      {dots([[68, 32]], 13, B)}
      <path d="M4 88 V72 Q4 46 30 46 T56 72 V88 Z" fill={A} />
      <path d="M62 88 V72 Q62 60 56 53 Q62 50 68 50 Q92 50 92 74 V88 Z" fill={B} />
    </>
  ),
  // Your thinking, the AI's help, and what you do together.
  26: (
    <>
      <circle cx="34" cy="48" r="28" fill={A} />
      <circle cx="62" cy="48" r="28" {...line} />
      <path d="M48 23.8 A28 28 0 0 1 48 72.2 A28 28 0 0 1 48 23.8 Z" fill={B} />
    </>
  ),
  27: (
    <>
      <path d="M48 4 L86 16 V46 Q86 78 48 93 Q10 78 10 46 V16 Z" fill={A} />
      <path d="M28 46 L43 61 L69 32" {...line2} strokeWidth="10" />
    </>
  ),
  28: (
    <>
      <rect x="22" y="4" width="52" height="88" rx="7" fill={A} />
      <path d="M48 66 L31 48 Q27 36 37 33 Q44 32 48 39 Q52 32 59 33 Q69 36 65 48 Z" fill={B} />
      <path d="M40 82 H56" stroke="var(--art-bg)" strokeWidth="4" />
    </>
  ),
  29: (
    <>
      <path d="M22 66 A26 26 0 0 1 74 66 Z" fill={B} />
      <path d="M48 28 V8 M21 39 L7 25 M75 39 L89 25" {...line} strokeWidth="6" />
      <path d="M2 69 H94 M16 84 H80" {...line} strokeWidth="6" />
    </>
  ),
  // The last block going into something you built.
  30: (
    <>
      {boxes([[8, 64], [36, 64], [64, 64], [22, 36]], 25)}
      <rect x="54" y="6" width="25" height="25" rx="4" fill={B} transform="rotate(12 66 18)" />
      <path d="M50 36 H75 V61 H50 Z" {...line} strokeWidth="3" strokeDasharray="6 5" />
    </>
  ),
  modules: (
    <>
      <path d="M48 6 L92 28 L48 50 L4 28 Z" fill={B} />
      <path d="M4 46 L48 68 L92 46 M4 64 L48 86 L92 64" {...line} strokeWidth="7" />
    </>
  ),
  daily: (
    <>
      <path d="M8 18 H88 V88 H8 Z" {...line} />
      <path d="M8 18 H88 V36 H8 Z" fill={A} />
      <path d="M28 6 V24 M68 6 V24" {...line} strokeWidth="7" />
      {boxes([[19, 46], [41, 46], [63, 46], [19, 65]], 13)}
      <rect x="41" y="65" width="13" height="13" rx="4" fill={B} />
    </>
  ),
  glossary: (
    <>
      <path d="M8 6 H74 V90 H8 Z" fill={A} />
      <path d="M74 14 H90 V34 H74 Z M74 40 H90 V60 H74 Z" fill={B} />
      <path d="M24 66 L41 24 L58 66 M30 53 H52" fill="none" stroke="var(--art-bg)" strokeWidth="7" />
    </>
  ),
  badges: (
    <>
      <path d="M28 50 L16 92 L36 82 L48 94 L60 82 L80 92 L68 50 Z" fill={B} />
      <circle cx="48" cy="36" r="31" fill={A} />
      <path d="M34 36 L44 46 L63 26" fill="none" stroke="var(--art-bg)" strokeWidth="7" />
    </>
  ),
  // A game controller.
  games: (
    <>
      <path d="M28 26 H68 Q92 26 92 56 Q92 78 80 78 Q72 78 64 64 H32 Q24 78 16 78 Q4 78 4 56 Q4 26 28 26 Z" fill={A} />
      <path d="M30 36 V54 M21 45 H39" stroke="var(--art-bg)" strokeWidth="7" />
      {dots([[62, 50], [74, 40]], 6, B)}
    </>
  ),
  // A flask with pixels in it.
  lab: (
    <>
      <path d="M31 58 H65 L79 80 Q82 88 74 88 H22 Q14 88 17 80 Z" fill={B} />
      <path d="M38 8 V36 L13 78 Q8 90 21 90 H75 Q88 90 83 78 L58 36 V8 M30 8 H66" {...line} />
      {boxes([[34, 68], [52, 70], [43, 50]], 11)}
    </>
  ),
  // Three meters: how it's going, how much people trust you, how risky it is.
  run: (
    <>
      <path d="M8 20 H88 M8 48 H88 M8 76 H88" {...line2} strokeWidth="12" />
      <path d="M8 20 H66 M8 48 H44 M8 76 H26" {...line} strokeWidth="12" />
    </>
  ),
  // A dial with its needle.
  tune: (
    <>
      <path d="M12 72 A40 40 0 1 1 84 72" {...line2} strokeWidth="12" />
      <path d="M12 72 A40 40 0 0 1 48 14" {...line} strokeWidth="12" />
      <path d="M48 54 L68 32" {...line} strokeWidth="8" />
      <circle cx="48" cy="54" r="9" fill={A} />
    </>
  ),
  // Stacks of examples, uneven on purpose.
  train: (
    <>
      {boxes([[6, 68], [6, 46], [6, 24], [38, 68], [70, 68], [70, 46]], 19)}
      {boxes([[38, 46], [38, 24], [70, 24]], 19, B)}
    </>
  ),
  rush: (
    <>
      <circle cx="48" cy="54" r="36" {...line} strokeWidth="7" />
      <path d="M48 54 V26 A28 28 0 0 1 72 68 Z" fill={B} />
      <path d="M38 6 H58 M48 6 V18" {...line} strokeWidth="8" />
    </>
  ),
  // An answer, and your doubt about it.
  trust: (
    <>
      <path d="M6 10 H66 V52 H30 L16 66 V52 H6 Z" fill={A} />
      <path d="M36 62 H90 V34 H74 M90 62 V78 H80 V90 L66 78 H46 V68" fill={B} />
      <path d="M24 31 L33 40 L49 22" fill="none" stroke="var(--art-bg)" strokeWidth="7" />
    </>
  ),
  // A page of evidence under a magnifying glass.
  case: (
    <>
      <path d="M8 6 H62 V90 H8 Z" fill={B} />
      <path d="M20 24 H50 M20 40 H36" stroke="var(--art-bg)" strokeWidth="6" />
      <circle cx="58" cy="54" r="21" fill="var(--art-bg)" />
      <circle cx="58" cy="54" r="21" {...line} strokeWidth="7" />
      <path d="M74 70 L90 88" stroke={A} strokeWidth="11" />
    </>
  ),
  // A path that never reaches its square.
  lost: (
    <>
      <path d="M10 86 V52 H38 V22 H52" {...line} />
      <path d="M60 22 H64 M70 22 H74" {...line} />
      <circle cx="10" cy="86" r="8" fill={A} />
      <path d="M64 58 L88 82 M88 58 L64 82" {...line2} strokeWidth="9" />
    </>
  ),
};

export default function ModuleArt({ name, className = "" }: { name: ArtName; className?: string }) {
  return (
    <svg viewBox="0 0 96 96" className={`module-art shrink-0 overflow-visible ${className}`} aria-hidden>
      {ART[String(name)]}
    </svg>
  );
}

/** Which unit (1-6) a module belongs to: five modules per unit. */
export const unitOfModule = (n: number) => Math.min(6, Math.ceil(n / 5));
