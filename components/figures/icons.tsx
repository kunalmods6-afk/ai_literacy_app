// The small drawings used in lesson pictures. Flat, in two shades of the unit's color, like the
// module drawings (components/art/ModuleArt.tsx). Always beside a written label, so they are hidden
// from screen readers.

import type { CSSProperties, ReactNode } from "react";
import type { IconName, Tint } from "@/core/figures/types";

const A = "currentColor";
const B = "var(--art2)";
/** Cut-outs show the card behind the drawing. */
const W = "var(--art-bg)";
const pen = (stroke: string, strokeWidth: number) => ({ fill: "none", stroke, strokeWidth, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
const spin = (n: number, shape: ReactNode, cx = 24, cy = 24) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(360 / n) * i} ${cx} ${cy})`}>{shape}</g>);
const spots = (points: number[][], r: number, fill: string) => points.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />);

const THUMB = (
  <>
    <path d="M17 21 L23.5 6.5 Q24.5 4.5 27 5.5 Q30.5 7.5 29.6 12 L28 19 H39 Q44 19.5 43 24.5 L39.6 39 Q38.6 43 34.5 43 H17 Z" fill={A} />
    <rect x="4.5" y="20.5" width="9" height="23" rx="2.5" fill={B} />
  </>
);

const ICONS: Record<IconName, ReactNode> = {
  apple: (
    <>
      <path d="M24 15.5 C17 9.5 6 13 6 25.5 C6 36 13.5 44 19 44 C21.8 44 22 42.5 24 42.5 C26 42.5 26.2 44 29 44 C34.5 44 42 36 42 25.5 C42 13 31 9.5 24 15.5 Z" fill={A} />
      <path d="M24 15 C24 10 25 7 27 5" {...pen(A, 3)} />
      <path d="M27.5 9.5 C29.5 4 35 3 39 4 C38 9.5 33 12.5 27.5 9.5 Z" fill={B} />
    </>
  ),
  axe: (
    <>
      <path d="M13 43 L32 13" {...pen(B, 5.5)} />
      <path d="M25 6 C34 3 43 9 45 20 C39 19.5 34.5 22 32 26.5 L21.5 15.5 Z" fill={A} />
    </>
  ),
  balloon: (
    <>
      <path d="M24 34 C20 38 28 40 24 46" {...pen(B, 2.5)} />
      <ellipse cx="24" cy="18" rx="13.5" ry="15.5" fill={A} />
      <path d="M20.5 36.5 L24 32 L27.5 36.5 Z" fill={A} />
      <path d="M16 16 Q17 10 22 8.5" {...pen(W, 2.5)} />
    </>
  ),
  banana: (
    <>
      <path d="M11 9 C8 27 20 42 40 39.5 C43.5 39 43.5 35.5 41 34.5 C28 32 20.5 22 18.5 8.5 Z" fill={A} />
      <path d="M11 9.5 L12 4 H17.5 L18.5 9 Z" fill={B} />
      <path d="M14.5 14 C15 25 23 34.5 33.5 36.5" {...pen(B, 2.2)} />
    </>
  ),
  bell: (
    <>
      <path d="M24 4 C15.5 4 11.5 10.5 11.5 18 C11.5 28 8 30.5 6.5 35.5 H41.5 C40 30.5 36.5 28 36.5 18 C36.5 10.5 32.5 4 24 4 Z" fill={A} />
      <path d="M18 39 a6 5.5 0 0 0 12 0 Z" fill={B} />
    </>
  ),
  bike: (
    <>
      <circle cx="11.5" cy="32" r="8" {...pen(A, 3.5)} />
      <circle cx="36.5" cy="32" r="8" {...pen(A, 3.5)} />
      <path d="M11.5 32 L18.5 17 H31.5 L36.5 32 M18.5 17 L24 32 L31.5 17 M24 32 H11.5" {...pen(B, 3)} />
      <path d="M15 14 H21 M30 11 H35.5 L36.5 14 M31.5 17 L30 11" {...pen(A, 3)} />
    </>
  ),
  bird: (
    <>
      <path d="M4 40 L15 25 C18 20 21 18 23 14 C27 6 40 7 41 17 C42 30 32 39 19 38 Z" fill={A} />
      <path d="M15 33 C17 24 25 21.5 31 22 C31 30 24 35.5 15 33 Z" fill={B} />
      <path d="M40 13 L47 17 L40.5 20 Z" fill={B} />
      <circle cx="33.5" cy="15.5" r="2.3" fill={W} />
    </>
  ),
  blackbox: (
    <>
      <rect x="5" y="9" width="38" height="30" rx="6" fill={A} />
      <path d="M19 19.5 C19 15.5 21.5 14 24.2 14 C27.5 14 29.5 16 29.5 18.7 C29.5 22.5 24.3 22.8 24.3 27" {...pen(W, 3.5)} />
      <circle cx="24.3" cy="33" r="2.2" fill={W} />
    </>
  ),
  bolt: <path d="M28 3 L8 27.5 H21.5 L18.5 45 L40 19.5 H26 Z" fill={A} stroke={A} strokeWidth="2" strokeLinejoin="round" />,
  book: (
    <>
      <path d="M8 9 a5 5 0 0 1 5 -5 H40 V38 H13 a5 5 0 0 0 -5 5 Z" fill={A} />
      <path d="M8 41 a5 5 0 0 1 5 -5 H40 V45 H12 a4 4 0 0 1 -4 -4 Z" fill={B} />
      <path d="M18 13 H31 M18 20 H27" {...pen(W, 3)} />
    </>
  ),
  books: (
    <>
      <rect x="5" y="9" width="10" height="34" rx="2" fill={A} />
      <rect x="17" y="5" width="10" height="38" rx="2" fill={B} />
      <rect x="31" y="9" width="9.5" height="34" rx="2" fill={A} transform="rotate(-10 36 43)" />
      <path d="M10 15 V20 M22 12 V19" {...pen(W, 2.5)} />
    </>
  ),
  bottle: (
    <>
      <path d="M19.5 7 H28.5 V13 C28.5 17 34 18.5 34 25 V40.5 a4 4 0 0 1 -4 4 H18 a4 4 0 0 1 -4 -4 V25 C14 18.5 19.5 17 19.5 13 Z" fill={A} />
      <rect x="18.5" y="3" width="11" height="5" rx="1.5" fill={B} />
      <rect x="14" y="26" width="20" height="10" fill={B} />
    </>
  ),
  building: (
    <>
      <path d="M24 4 L44 16 V18.5 H4 V16 Z" fill={A} />
      <path d="M11 22 V36 M20 22 V36 M28.5 22 V36 M37 22 V36" stroke={B} strokeWidth="5" />
      <rect x="4" y="38" width="40" height="6" rx="1.5" fill={A} />
    </>
  ),
  bulb: (
    <>
      <path d="M24 3 C15 3 8.5 9.5 8.5 18 C8.5 25.5 14.5 28 16 34 H32 C33.5 28 39.5 25.5 39.5 18 C39.5 9.5 33 3 24 3 Z" fill={A} />
      <path d="M18.5 18.5 L24 23 L29.5 18.5 M24 23 V33" {...pen(W, 2.6)} />
      <path d="M18 38.5 H30 M20 43.5 H28" {...pen(B, 3.6)} />
    </>
  ),
  calculator: (
    <>
      <rect x="9" y="3" width="30" height="42" rx="5" fill={A} />
      <rect x="14" y="8.5" width="20" height="8.5" rx="1.5" fill={B} />
      {spots([[16.5, 24], [24, 24], [31.5, 24], [16.5, 31], [24, 31], [31.5, 31], [16.5, 38], [24, 38], [31.5, 38]], 2.3, W)}
    </>
  ),
  calendar: (
    <>
      <rect x="5" y="8" width="38" height="36" rx="5" fill={B} />
      <path d="M5 13 a5 5 0 0 1 5 -5 H38 a5 5 0 0 1 5 5 V19 H5 Z" fill={A} />
      <path d="M15 4 V11 M33 4 V11" {...pen(A, 4)} />
      {[[12, 24], [21, 24], [30, 24], [12, 33]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="6" height="6" rx="1.5" fill={W} />)}
      <rect x="21" y="33" width="6" height="6" rx="1.5" fill={A} />
    </>
  ),
  camera: (
    <>
      <path d="M15.5 11 L18.5 6.5 H29.5 L32.5 11 H39.5 a4 4 0 0 1 4 4 V37.5 a4 4 0 0 1 -4 4 H8.5 a4 4 0 0 1 -4 -4 V15 a4 4 0 0 1 4 -4 Z" fill={A} />
      <circle cx="24" cy="26" r="9.5" fill={W} />
      <circle cx="24" cy="26" r="5.5" fill={B} />
    </>
  ),
  can: (
    <>
      <path d="M11 9 H37 V39 Q37 44 24 44 T11 39 Z" fill={A} />
      <rect x="11" y="18" width="26" height="14" fill={B} />
      <ellipse cx="24" cy="9" rx="13" ry="4.5" fill={B} />
      <path d="M22 9 H27" {...pen(A, 2.5)} />
    </>
  ),
  car: (
    <>
      <path d="M4 34 V28 Q4 24 9 23 L12 22.5 L16.5 13 Q18 10 21.5 10 H30 Q33.5 10 35 13 L39.5 22.5 Q44 23.5 44 28 V34 Q44 36 42 36 H6 Q4 36 4 34 Z" fill={A} />
      <path d="M17 22 L20 15 H23 V22 Z M26 22 V15 H30.5 L34 22 Z" fill={B} />
      {spots([[14, 36], [34.5, 36]], 6.5, W)}
      {spots([[14, 36], [34.5, 36]], 4.5, A)}
    </>
  ),
  cart: (
    <>
      <path d="M12.5 14 H43 L38.5 30 H16 Z" fill={B} />
      <path d="M3.5 7 H10 L16 31.5 H38.5" {...pen(A, 4)} />
      {spots([[19, 40], [35, 40]], 4, A)}
    </>
  ),
  cat: (
    <>
      <path d="M7 6 Q7.5 4.5 9 5.5 L18 12.5 H30 L39 5.5 Q40.5 4.5 41 6 V26 C41 37 33.5 43 24 43 C14.5 43 7 37 7 26 Z" fill={A} />
      <path d="M11.5 11.5 L16 15 L11.5 19 Z M36.5 11.5 L32 15 L36.5 19 Z" fill={B} />
      {spots([[16.5, 25], [31.5, 25]], 2.8, W)}
      <path d="M21.5 30.5 H26.5 L24 33.5 Z" fill={W} />
      <path d="M24 33.5 Q23 37 19.5 36.5 M24 33.5 Q25 37 28.5 36.5" {...pen(W, 1.8)} />
    </>
  ),
  chart: (
    <>
      <rect x="6" y="27" width="10" height="16" rx="2" fill={B} />
      <rect x="19" y="17" width="10" height="26" rx="2" fill={A} />
      <rect x="32" y="6" width="10" height="37" rx="2" fill={A} />
    </>
  ),
  chat: (
    <>
      <path d="M8.5 6 H39.5 a4.5 4.5 0 0 1 4.5 4.5 V29 a4.5 4.5 0 0 1 -4.5 4.5 H23.5 L12.5 43 V33.5 H8.5 a4.5 4.5 0 0 1 -4.5 -4.5 V10.5 a4.5 4.5 0 0 1 4.5 -4.5 Z" fill={A} />
      <path d="M12.5 15.5 H35.5 M12.5 24 H27" {...pen(W, 3.2)} />
    </>
  ),
  check: (
    <>
      <circle cx="24" cy="24" r="20" fill={A} />
      <path d="M14.5 24.5 L21.5 31.5 L34 17.5" {...pen(W, 4.5)} />
    </>
  ),
  chess: (
    <>
      <circle cx="24" cy="11.5" r="7.5" fill={A} />
      <path d="M16 20 H32 L29 24 C29 31 33.5 33.5 34.5 38 H13.5 C14.5 33.5 19 31 19 24 Z" fill={A} />
      <rect x="9.5" y="38.5" width="29" height="6" rx="2" fill={B} />
    </>
  ),
  child: (
    <>
      <circle cx="24" cy="17" r="8.5" fill={B} />
      <path d="M11 44 V40 C11 32 16.5 28.5 24 28.5 C31.5 28.5 37 32 37 40 V44 Z" fill={A} />
    </>
  ),
  clock: (
    <>
      <circle cx="24" cy="24" r="18" fill={B} stroke={A} strokeWidth="4.5" />
      <path d="M24 13.5 V24 L31 28.5" {...pen(A, 4)} />
    </>
  ),
  clusters: (
    <>
      {spots([[10, 10], [19, 7.5], [15, 18]], 4.2, A)}
      {spots([[36, 14], [43, 22], [33, 24]], 4.2, B)}
      {spots([[14, 36], [24, 32], [22, 42]], 4.2, A)}
      <path d="M27 3.5 L25 26 L4 27.5 M25 26 L44 35" {...pen(B, 2)} />
    </>
  ),
  cross: (
    <>
      <circle cx="24" cy="24" r="20" fill={A} />
      <path d="M16.5 16.5 L31.5 31.5 M31.5 16.5 L16.5 31.5" {...pen(W, 4.5)} />
    </>
  ),
  dial: (
    <>
      <path d="M8 37 A20 20 0 1 1 40 37" {...pen(B, 6.5)} />
      <path d="M8 37 A20 20 0 0 1 24 5" {...pen(A, 6.5)} />
      <path d="M24 27 L33 15.5" {...pen(A, 4.5)} />
      <circle cx="24" cy="27" r="5" fill={A} />
    </>
  ),
  dice: (
    <>
      <rect x="7" y="7" width="34" height="34" rx="8" fill={A} transform="rotate(-8 24 24)" />
      <g transform="rotate(-8 24 24)">{spots([[16, 16], [32, 16], [24, 24], [16, 32], [32, 32]], 3, W)}</g>
    </>
  ),
  doc: (
    <>
      <path d="M13 4 H28 L39 15 V40 a4 4 0 0 1 -4 4 H13 a4 4 0 0 1 -4 -4 V8 a4 4 0 0 1 4 -4 Z" fill={A} />
      <path d="M28 4 L39 15 H30 a2 2 0 0 1 -2 -2 Z" fill={B} />
      <path d="M16 22 H32 M16 29 H32 M16 36 H25" {...pen(W, 2.8)} />
    </>
  ),
  doctor: (
    <>
      <circle cx="24" cy="13" r="9" fill={B} />
      <path d="M6 44 V39 C6 30 13 26 24 26 C35 26 42 30 42 39 V44 Z" fill={A} />
      <path d="M24 30 V40 M19 35 H29" {...pen(W, 3.6)} />
    </>
  ),
  dog: (
    <>
      <path d="M12 9 H36 Q40 12 40 19 V27 C40 37 33 43 24 43 C15 43 8 37 8 27 V19 Q8 12 12 9 Z" fill={A} />
      <path d="M13 7.5 C5 5.5 1.5 14 3 27.5 C8.5 30 13.5 26 14 18 Z M35 7.5 C43 5.5 46.5 14 45 27.5 C39.5 30 34.5 26 34 18 Z" fill={B} />
      {spots([[18, 22], [30, 22]], 2.6, W)}
      <path d="M19.5 28.5 H28.5 Q28 33 24 33 T19.5 28.5 Z" fill={W} />
      <path d="M24 33 V36.5" {...pen(W, 2)} />
    </>
  ),
  drop: (
    <>
      <path d="M24 3 C24 3 9 19.5 9 30 a15 14.5 0 0 0 30 0 C39 19.5 24 3 24 3 Z" fill={A} />
      <path d="M16 30.5 Q17 37 23.5 38" {...pen(W, 3)} />
    </>
  ),
  dumbbell: (
    <>
      <path d="M12 24 H36" {...pen(A, 5)} />
      <rect x="8.5" y="11" width="8" height="26" rx="3" fill={A} />
      <rect x="31.5" y="11" width="8" height="26" rx="3" fill={A} />
      <rect x="2.5" y="16.5" width="5.5" height="15" rx="2" fill={B} />
      <rect x="40" y="16.5" width="5.5" height="15" rx="2" fill={B} />
    </>
  ),
  ear: (
    <>
      <path d="M11.5 20 C11.5 10 18 4.5 26 4.5 C35 4.5 40.5 11 40.5 19 C40.5 28 32 28.5 31 36 C30 42 25.5 44.5 20.5 43 C16.5 42 14.5 38.5 14.5 35" {...pen(A, 4.5)} />
      <path d="M19.5 20 C19.5 15 22.5 12 26.5 12 C30.5 12 33 15 33 19 C33 23.5 27 23.5 25.5 29" {...pen(B, 4)} />
    </>
  ),
  // A light half and a dark half: the line between them is an edge.
  edges: (
    <>
      <rect x="5" y="5" width="38" height="38" rx="5" fill={B} />
      <path d="M29 5 H38 a5 5 0 0 1 5 5 V38 a5 5 0 0 1 -5 5 H15 Z" fill={A} />
    </>
  ),
  eye: (
    <>
      <path d="M3 24 C9.5 12.5 16.5 8.5 24 8.5 C31.5 8.5 38.5 12.5 45 24 C38.5 35.5 31.5 39.5 24 39.5 C16.5 39.5 9.5 35.5 3 24 Z" fill={A} />
      <circle cx="24" cy="24" r="9.5" fill={W} />
      <circle cx="24" cy="24" r="5" fill={A} />
    </>
  ),
  face: (
    <>
      <circle cx="24" cy="24" r="20" fill={A} />
      {spots([[17, 20], [31, 20]], 2.8, W)}
      <path d="M15.5 29 Q24 38 32.5 29" {...pen(W, 3.2)} />
    </>
  ),
  factory: (
    <>
      <path d="M31 8 C31 3.5 36 2.5 38 5 C41 4 44 6 43.5 9" {...pen(B, 3.5)} />
      <path d="M4 44 V23 L16 30 V23 L28 30 V13 H37.5 L41 44 Z" fill={A} />
      <path d="M11 37.5 H15 M20.5 37.5 H24.5 M30 37.5 H34" {...pen(W, 3.6)} />
    </>
  ),
  film: (
    <>
      <rect x="4" y="8" width="40" height="32" rx="5" fill={A} />
      <path d="M20 17.5 L31 24 L20 30.5 Z" fill={W} stroke={W} strokeWidth="2" strokeLinejoin="round" />
      <path d="M11 14 V14.1 M11 24 V24.1 M11 34 V34.1 M37.5 14 V14.1 M37.5 24 V24.1 M37.5 34 V34.1" {...pen(B, 4)} />
    </>
  ),
  fish: (
    <>
      <path d="M2.5 24 C9 12.5 24 10 34 21 L43 12.5 Q45 11 45 13.5 V34.5 Q45 37 43 35.5 L34 27 C24 38 9 35.5 2.5 24 Z" fill={A} />
      <path d="M21 15.5 Q25.5 24 21 32.5" {...pen(B, 3.2)} />
      <circle cx="12.5" cy="22" r="2.5" fill={W} />
    </>
  ),
  flag: (
    <>
      <path d="M12 7 C20 2.5 28 12 40 7 V26.5 C28 31.5 20 22 12 26.5 Z" fill={B} />
      <path d="M10.5 4.5 V44" {...pen(A, 5)} />
    </>
  ),
  flame: (
    <>
      <path d="M25 2.5 C26.5 12 38.5 17 38.5 29.5 C38.5 39 32 45.5 24 45.5 C16 45.5 9.5 39 9.5 30.5 C9.5 24.5 12.5 20 16 16.5 C16.5 20.5 18.5 23 21 23 C20.5 15.5 21 8.5 25 2.5 Z" fill={A} />
      <path d="M24.5 26 C26.5 31 31 33 31 37.5 C31 42 28 45.5 24 45.5 C20 45.5 17 42 17 37.5 C17 33 22.5 31 24.5 26 Z" fill={B} />
    </>
  ),
  flask: (
    <>
      <path d="M15 29 H33 L40 40 Q41 43.5 37.5 43.5 H10.5 Q7 43.5 8 40 Z" fill={B} />
      <path d="M19 4.5 V18.5 L7 39 Q5.5 44 11 44 H37 Q42.5 44 41 39 L29 18.5 V4.5 M15.5 4.5 H32.5" {...pen(A, 4)} />
    </>
  ),
  folder: (
    <>
      <path d="M4 12 a4 4 0 0 1 4 -4 H18 L23 13 H40 a4 4 0 0 1 4 4 V24 H4 Z" fill={A} />
      <path d="M4 20 H44 V37 a4 4 0 0 1 -4 4 H8 a4 4 0 0 1 -4 -4 Z" fill={B} />
    </>
  ),
  game: (
    <>
      <path d="M14 12 H34 Q46 12 46 27.5 Q46 39 40 39 Q36 39 32 32 H16 Q12 39 8 39 Q2 39 2 27.5 Q2 12 14 12 Z" fill={A} />
      <path d="M15 17.5 V26.5 M10.5 22 H19.5" {...pen(W, 3.4)} />
      {spots([[30.5, 25], [37, 19.5]], 3, B)}
    </>
  ),
  gear: (
    <>
      {spin(8, <rect x="19.5" y="2.5" width="9" height="11" rx="2.5" fill={A} />)}
      <circle cx="24" cy="24" r="15" fill={A} />
      <circle cx="24" cy="24" r="6.5" fill={W} />
    </>
  ),
  gift: (
    <>
      <path d="M24 13 C16 0 8 5.5 13 12.5 M24 13 C32 0 40 5.5 35 12.5" {...pen(A, 3.6)} />
      <rect x="7" y="22" width="34" height="22" rx="3" fill={A} />
      <rect x="4" y="13" width="40" height="9.5" rx="2.5" fill={A} />
      <path d="M24 13 V44" stroke={B} strokeWidth="6.5" />
      <path d="M4 22.5 H44" stroke={W} strokeWidth="1.6" />
    </>
  ),
  globe: (
    <>
      <circle cx="24" cy="24" r="19" fill={B} stroke={A} strokeWidth="3.6" />
      <path d="M24 5 V43 M5 24 H43 M24 5 Q8 24 24 43 M24 5 Q40 24 24 43" {...pen(A, 2.8)} />
    </>
  ),
  grid: (
    <>
      {[0, 1, 2, 3].flatMap((y) => [0, 1, 2, 3].map((x) => <rect key={`${x}${y}`} x={5 + x * 9.8} y={5 + y * 9.8} width="8.6" height="8.6" rx="1.5" fill={[1, 2, 4, 7, 9, 10, 12, 15].includes(x + y * 4) ? A : B} />))}
    </>
  ),
  hand: (
    <>
      <path d="M13.5 14 A10.5 10.5 0 0 1 33 14" {...pen(B, 3.6)} />
      <path d="M19 25 V14 a4 4 0 0 1 8 0 V22.5 L37 25 Q41 26.5 40.3 30.5 L38.3 40.5 Q37.5 44.5 33.5 44.5 H24 Q21 44.5 19 42 L10.5 31.5 Q8 27.5 11.5 26 Q14 25 16.5 27.5 L19 30 Z" fill={A} />
    </>
  ),
  hash: (
    <>
      <rect x="3" y="10" width="42" height="28" rx="6" fill={A} />
      <path d="M10.5 20 L13.5 18 V30 M20 20.5 Q20.5 18 23.2 18 Q26.5 18 26.5 21 Q26.5 23.5 20.3 30 H27 M32.5 18.5 H38 L34.8 22.8 Q38.5 23 38.5 26.3 Q38.5 30 34.8 30 Q32.5 30 31.8 28.5" {...pen(W, 2.7)} />
    </>
  ),
  heart: (
    <>
      <path d="M24 43 C8 32 3.5 24 3.5 16.5 C3.5 9.5 8.5 5 14.5 5 C19 5 22 7.5 24 11 C26 7.5 29 5 33.5 5 C39.5 5 44.5 9.5 44.5 16.5 C44.5 24 40 32 24 43 Z" fill={A} />
      <path d="M9 22 H17 L20.5 15.5 L26 28 L29 22 H39" {...pen(W, 2.8)} />
    </>
  ),
  house: (
    <>
      <path d="M24 4 L45 22 H38.5 V41 a3 3 0 0 1 -3 3 H12.5 a3 3 0 0 1 -3 -3 V22 H3 Z" fill={A} stroke={A} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M19 44 V30 a2 2 0 0 1 2 -2 H27 a2 2 0 0 1 2 2 V44 Z" fill={B} />
    </>
  ),
  ice: (
    <>
      <path d="M13.5 23.5 H34.5 L25.5 44 Q24 46.5 22.5 44 Z" fill={B} />
      <path d="M12 21 A12 12 0 1 1 36 21 Q36 25.5 32 25.5 Q30 25.5 29 24 Q27 28 24 28 T19 24 Q18 25.5 16 25.5 Q12 25.5 12 21 Z" fill={A} />
    </>
  ),
  id: (
    <>
      <rect x="3" y="8" width="42" height="32" rx="5" fill={A} />
      <circle cx="15" cy="19.5" r="4.8" fill={W} />
      <path d="M7.5 33.5 Q8 26.5 15 26.5 T22.5 33.5 Z" fill={W} />
      <path d="M28 18 H39 M28 25 H39 M28 32 H34" {...pen(B, 3)} />
    </>
  ),
  jar: (
    <>
      <path d="M13 13 H35 Q38.5 15 38.5 20 V38 a6 6 0 0 1 -6 6 H15.5 a6 6 0 0 1 -6 -6 V20 Q9.5 15 13 13 Z" fill={A} />
      <rect x="12" y="4" width="24" height="7.5" rx="2" fill={B} />
      <rect x="15" y="23" width="18" height="12" rx="2" fill={B} />
    </>
  ),
  key: (
    <>
      <circle cx="14" cy="24" r="9" {...pen(A, 5.5)} />
      <path d="M24 24 H44 M36 24 V32 M43.5 24 V30" {...pen(A, 5)} />
      <circle cx="14" cy="24" r="3" fill={B} />
    </>
  ),
  laptop: (
    <>
      <rect x="8" y="8" width="32" height="25" rx="4" fill={A} />
      <rect x="12.5" y="12.5" width="23" height="16" rx="1.5" fill={B} />
      <path d="M3 36 H45 L43 40.5 Q42.5 41.5 41 41.5 H7 Q5.5 41.5 5 40.5 Z" fill={A} />
    </>
  ),
  leaf: (
    <>
      <path d="M43 5 C44 30 35 42 20.5 42 C11 42 5.5 36 5.5 28 C5.5 14 20 7 43 5 Z" fill={A} />
      <path d="M6.5 45 C12 33 21 24 33 16" {...pen(B, 3.4)} />
    </>
  ),
  lizard: (
    <>
      <path d="M18 17 L9 15 L7 9 M30 17 L39 15 L41 9 M19 29 L10 31 L8 37 M29 29 L38 31 L40 37" {...pen(B, 3.8)} />
      <path d="M24 34 C24 41 30 38 32 41 C33 43.5 31 45 29 45" {...pen(A, 4.5)} />
      <path d="M24 3 C28.5 3 31 6.5 31 10 C31 13.5 29.5 14.5 30.5 19 C31.5 25 29 36 24 36 C19 36 16.5 25 17.5 19 C18.5 14.5 17 13.5 17 10 C17 6.5 19.5 3 24 3 Z" fill={A} />
      {spots([[21, 9], [27, 9]], 1.8, W)}
    </>
  ),
  link: (
    <g transform="rotate(-38 24 24)">
      <rect x="2.5" y="16.5" width="24" height="15" rx="7.5" {...pen(A, 5)} />
      <rect x="21.5" y="16.5" width="24" height="15" rx="7.5" {...pen(B, 5)} />
      <path d="M14 16.5 H19 Q26.5 16.5 26.5 24" {...pen(A, 5)} />
    </g>
  ),
  lock: (
    <>
      <path d="M13.5 22 V14.5 a10.5 10.5 0 0 1 21 0 V22" {...pen(A, 5)} />
      <rect x="6" y="20" width="36" height="25" rx="5" fill={A} />
      <path d="M24 28 a4 4 0 0 1 2.3 7.2 V40 H21.7 V35.2 A4 4 0 0 1 24 28 Z" fill={W} />
    </>
  ),
  magnifier: (
    <>
      <circle cx="20" cy="20" r="14" fill={B} stroke={A} strokeWidth="4.8" />
      <path d="M31 31 L42 42" {...pen(A, 7.5)} />
      <path d="M13 19 Q14 13.5 19.5 12.5" {...pen(W, 2.8)} />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="9" width="42" height="31" rx="5" fill={A} />
      <path d="M8 15.5 L24 28 L40 15.5" {...pen(W, 3.6)} />
    </>
  ),
  map: (
    <>
      <path d="M4 12 L16.5 6 V36.5 L4 42.5 Z M31.5 11.5 L44 5.5 V36 L31.5 42 Z" fill={A} />
      <path d="M16.5 6 L31.5 11.5 V42 L16.5 36.5 Z" fill={B} />
      <path d="M9 32 L20 24 L27.5 27.5 L38 15.5" {...pen(W, 2.6)} strokeDasharray="0.5 5" />
    </>
  ),
  megaphone: (
    <>
      <path d="M13 29 L17 43 H24 L20.5 30 Z" fill={B} />
      <path d="M7 17.5 H15 L36 6.5 V40 L15 30.5 H7 a3 3 0 0 1 -3 -3 V20.5 a3 3 0 0 1 3 -3 Z" fill={A} />
      <path d="M41 17 Q45 23.5 41 30" {...pen(B, 3.6)} />
    </>
  ),
  mic: (
    <>
      <rect x="16.5" y="3" width="15" height="26" rx="7.5" fill={A} />
      <path d="M9.5 21.5 a14.5 14.5 0 0 0 29 0 M24 36 V43.5 M16 44 H32" {...pen(B, 4.2)} />
    </>
  ),
  money: (
    <>
      <rect x="2.5" y="10" width="43" height="28" rx="5" fill={A} />
      <circle cx="24" cy="24" r="8.5" fill={W} />
      <path d="M27 21 Q26 19.5 24 19.5 Q21 19.5 21 21.7 Q21 23.6 24 24 Q27 24.4 27 26.4 Q27 28.5 24 28.5 Q21.8 28.5 21 27 M24 17.8 V30.2" {...pen(A, 1.9)} />
      {spots([[9, 16], [39, 16], [9, 32], [39, 32]], 2.2, B)}
    </>
  ),
  moon: (
    <>
      <path d="M21 4 A20.5 20.5 0 1 0 44 28 A16.5 16.5 0 0 1 21 4 Z" fill={A} />
      <path d="M36.5 6 V14 M32.5 10 H40.5" {...pen(B, 3)} />
    </>
  ),
  music: (
    <>
      <path d="M18 36.5 V10 L41 5 V31.5" {...pen(A, 4.2)} />
      <path d="M18 10 L41 5 V13.5 L18 18.5 Z" fill={B} />
      <ellipse cx="12.5" cy="37.5" rx="7" ry="5.8" fill={A} />
      <ellipse cx="35.5" cy="32.5" rx="7" ry="5.8" fill={A} />
    </>
  ),
  net: (
    <>
      <path d="M8 13 L24 7 M8 13 L24 24 M8 13 L24 41 M8 35 L24 7 M8 35 L24 24 M8 35 L24 41 M24 7 L40.5 24 M24 24 H40.5 M24 41 L40.5 24" {...pen(B, 2.2)} />
      {spots([[8, 13], [8, 35], [24, 7], [24, 24], [24, 41], [40.5, 24]], 5.2, A)}
    </>
  ),
  ocean: (
    <>
      <path d="M3 36 C3 19 13 6.5 28 6.5 C37 6.5 43.5 12 43.5 19 C43.5 24.5 39.5 28 35 28 C31.5 28 29 25.8 29 22.8 C29 20.3 30.8 18.6 33 18.4 C30.5 15.4 25.5 16 22.8 20 C19.2 25.5 23 33 45 33 V36 Z" fill={A} />
      <path d="M3 42.5 Q8.2 38.5 13.5 42.5 T24 42.5 T34.5 42.5 T45 42.5" {...pen(B, 4)} />
    </>
  ),
  oldphone: (
    <>
      <path d="M33 2.5 V8" {...pen(A, 4)} />
      <rect x="12" y="5" width="24" height="40" rx="5" fill={A} />
      <rect x="16" y="10" width="16" height="11" rx="1.5" fill={B} />
      {spots([[18, 27.5], [24, 27.5], [30, 27.5], [18, 33.5], [24, 33.5], [30, 33.5], [18, 39.5], [24, 39.5], [30, 39.5]], 1.9, W)}
    </>
  ),
  orange: (
    <>
      <circle cx="24" cy="27" r="17.5" fill={A} />
      <path d="M24 11 C26 4.5 33 3.5 37.5 5 C35.5 11 30 13.5 24 11 Z" fill={B} />
      {spots([[18, 24], [25, 32], [32, 25], [17, 33]], 1.3, B)}
    </>
  ),
  palette: (
    <>
      <path d="M24 4 C12 4 3.5 12.5 3.5 24 C3.5 35.5 12.5 44 23.5 44 C28.5 44 29.5 40 28 36.5 C26.5 32.5 29 29.5 33 29.5 H38.5 C43 29.5 44.5 26.5 44.5 22.5 C43.5 11.5 35 4 24 4 Z" fill={A} />
      {spots([[13, 25], [16.5, 15], [27, 11.5]], 3.3, W)}
      <circle cx="36" cy="18" r="3.3" fill={B} />
    </>
  ),
  paper: (
    <>
      <path d="M7 6 H35 V38 Q35 43 40 43 H13 Q7 43 7 37 Z" fill={A} />
      <path d="M35 16 H43 V38.5 Q43 43 39 43 T35 38.5 Z" fill={B} />
      <rect x="12.5" y="12" width="9" height="9" rx="1.5" fill={W} />
      <path d="M26 13.5 H29.5 M26 19.5 H29.5 M13.5 27.5 H29.5 M13.5 34 H25" {...pen(W, 2.6)} />
    </>
  ),
  pause: (
    <>
      <circle cx="24" cy="24" r="20" fill={A} />
      <path d="M18.5 17 V31 M29.5 17 V31" {...pen(W, 5)} />
    </>
  ),
  pencil: (
    <>
      <path d="M32.5 5.5 Q34.5 3.5 36.5 5.5 L42.5 11.5 Q44.5 13.5 42.5 15.5 L17.5 40.5 L7.5 30.5 Z" fill={A} />
      <path d="M7.5 30.5 L17.5 40.5 L4 44 Z" fill={B} />
      <path d="M28.5 9.5 L38.5 19.5" stroke={W} strokeWidth="2.6" />
    </>
  ),
  penguin: (
    <>
      <path d="M24 3 C33 3 35 10 35 17 C35 22 39 25 39 33 C39 40 33 43 24 43 C15 43 9 40 9 33 C9 25 13 22 13 17 C13 10 15 3 24 3 Z" fill={A} />
      <path d="M24 17 C31 17 33 25 33 31.5 C33 38 29.5 41 24 41 C18.5 41 15 38 15 31.5 C15 25 17 17 24 17 Z" fill={W} />
      <path d="M20.5 14.5 H27.5 L24 19.5 Z" fill={B} />
      <path d="M15 45 H21 M27 45 H33" {...pen(B, 4)} />
      {spots([[19.5, 10.5], [28.5, 10.5]], 1.9, W)}
    </>
  ),
  people: (
    <>
      <circle cx="33" cy="16" r="7" fill={B} />
      <path d="M30 43 V37 Q30 30 26.5 26.5 Q29.5 25.5 33 25.5 Q45.5 25.5 45.5 37 V43 Z" fill={B} />
      <circle cx="15.5" cy="12.5" r="8" fill={A} />
      <path d="M2 43 V36.5 Q2 23.5 15.5 23.5 T28.5 36.5 V43 Z" fill={A} />
    </>
  ),
  person: (
    <>
      <circle cx="24" cy="13" r="9.5" fill={B} />
      <path d="M6 44 V39.5 C6 30 13 26 24 26 C35 26 42 30 42 39.5 V44 Z" fill={A} />
    </>
  ),
  phone: (
    <>
      <rect x="11.5" y="2.5" width="25" height="43" rx="5.5" fill={A} />
      <rect x="15.5" y="8" width="17" height="28.5" rx="1.5" fill={B} />
      <circle cx="24" cy="41" r="2" fill={W} />
    </>
  ),
  photo: (
    <>
      <rect x="3.5" y="7" width="41" height="34" rx="5" fill={A} />
      <path d="M8 35.5 L18.5 20.5 L26.5 31 L31 26 L40 35.5 Z" fill={W} />
      <circle cx="32.5" cy="17" r="4" fill={B} />
    </>
  ),
  pill: (
    <g transform="rotate(-42 24 24)">
      <path d="M24 14.5 H12.5 a9.5 9.5 0 0 0 0 19 H24 Z" fill={A} />
      <path d="M24 14.5 H35.5 a9.5 9.5 0 0 1 0 19 H24 Z" fill={B} />
    </g>
  ),
  pin: (
    <>
      <path d="M24 46 C24 46 40 31 40 18.5 A16 16 0 1 0 8 18.5 C8 31 24 46 24 46 Z" fill={A} />
      <circle cx="24" cy="18.5" r="6.5" fill={W} />
    </>
  ),
  play: (
    <>
      <circle cx="24" cy="24" r="20" fill={A} />
      <path d="M19.5 16 L33 24 L19.5 32 Z" fill={W} stroke={W} strokeWidth="2.5" strokeLinejoin="round" />
    </>
  ),
  question: (
    <>
      <circle cx="24" cy="24" r="20" fill={A} />
      <path d="M18 19 C18 14.5 21 12.5 24.3 12.5 C28.5 12.5 31 15 31 18.3 C31 23 24.4 23.4 24.4 28.5" {...pen(W, 4)} />
      <circle cx="24.4" cy="35.5" r="2.6" fill={W} />
    </>
  ),
  quote: (
    <>
      <path d="M5 25 C5 15 10 10 19 9 V16 C15.5 17 14 19 13.8 22 H20 V38 H5 Z" fill={A} />
      <path d="M27 25 C27 15 32 10 41 9 V16 C37.5 17 36 19 35.8 22 H42 V38 H27 Z" fill={B} />
    </>
  ),
  ramp: (
    <>
      <path d="M3 41 L32 23 H45 V41 Z" fill={A} />
      <path d="M8 27 L25 16.5 M17.5 15.5 L25.5 16 L22 23.5" {...pen(B, 3.6)} />
    </>
  ),
  record: (
    <>
      <circle cx="24" cy="24" r="18.5" {...pen(B, 5)} />
      <circle cx="24" cy="24" r="10.5" fill={A} />
    </>
  ),
  recycle: (
    <>
      {spin(3, <><path d="M13 16 Q17 7.5 24 7.5 Q30 7.5 33 13" {...pen(A, 5)} /><path d="M37.5 9.5 L35 18.5 L27 14.5 Z" fill={A} /></>, 24, 26)}
    </>
  ),
  robot: (
    <>
      <path d="M24 14 V8" {...pen(A, 3.6)} />
      <circle cx="24" cy="6" r="3.6" fill={B} />
      <rect x="2" y="23" width="5" height="11" rx="2.5" fill={B} />
      <rect x="41" y="23" width="5" height="11" rx="2.5" fill={B} />
      <rect x="8" y="13" width="32" height="29" rx="8" fill={A} />
      {spots([[17.5, 25], [30.5, 25]], 3.6, W)}
      <path d="M19 34.5 H29" {...pen(W, 3)} />
    </>
  ),
  scale: (
    <>
      <path d="M24 7 V41 M15 43 H33 M9 13 H39" {...pen(A, 3.8)} />
      <path d="M9 13 L3 28 M9 13 L15 28 M39 13 L33 28 M39 13 L45 28" {...pen(A, 2)} />
      <path d="M1.5 28 H16.5 Q15.5 35 9 35 T1.5 28 Z M31.5 28 H46.5 Q45.5 35 39 35 T31.5 28 Z" fill={B} />
    </>
  ),
  scan: (
    <>
      <circle cx="24" cy="24" r="10" fill={B} />
      <path d="M5.5 15 V9.5 a4 4 0 0 1 4 -4 H15 M33 5.5 H38.5 a4 4 0 0 1 4 4 V15 M42.5 33 V38.5 a4 4 0 0 1 -4 4 H33 M15 42.5 H9.5 a4 4 0 0 1 -4 -4 V33" {...pen(A, 4.2)} />
      <path d="M8 24 H40" {...pen(A, 3.6)} />
    </>
  ),
  school: (
    <>
      <path d="M24 12 V3.5 H32 V8 H24" fill={B} stroke={B} strokeWidth="2" strokeLinejoin="round" />
      <path d="M3 44 V26 a2 2 0 0 1 2 -2 H13 V19.5 L24 11.5 L35 19.5 V24 H43 a2 2 0 0 1 2 2 V44 Z" fill={A} />
      <path d="M20 44 V35 a4 4 0 0 1 8 0 V44 Z" fill={B} />
      <circle cx="24" cy="22.5" r="3" fill={W} />
      <path d="M8.5 32.5 H11 M37 32.5 H39.5" {...pen(W, 4)} />
    </>
  ),
  scroll: (
    <>
      <rect x="8" y="2.5" width="32" height="12.5" rx="3.5" fill={A} />
      <rect x="8" y="18" width="32" height="12.5" rx="3.5" fill={A} />
      <path d="M8 45.5 V37 a3.5 3.5 0 0 1 3.5 -3.5 H36.5 a3.5 3.5 0 0 1 3.5 3.5 V45.5" fill={B} />
      <path d="M14 8.7 H27 M14 24.2 H31" {...pen(W, 2.8)} />
    </>
  ),
  server: (
    <>
      <rect x="5" y="5" width="38" height="17" rx="4" fill={A} />
      <rect x="5" y="26" width="38" height="17" rx="4" fill={A} />
      {spots([[13, 13.5], [13, 34.5]], 2.6, W)}
      <path d="M22 13.5 H36 M22 34.5 H36" {...pen(B, 3.6)} />
    </>
  ),
  shapes: (
    <>
      <circle cx="14.5" cy="14.5" r="10.5" fill={A} />
      <rect x="28" y="5" width="16" height="16" rx="3" fill={B} />
      <path d="M24.5 25 L39 43.5 H10 Z" fill={A} stroke={A} strokeWidth="2.5" strokeLinejoin="round" />
    </>
  ),
  share: (
    <>
      <path d="M12 24 L36 10 M12 24 L36 38" {...pen(B, 4)} />
      {spots([[36, 10], [11, 24], [36, 38]], 7, A)}
    </>
  ),
  shield: (
    <>
      <path d="M24 2.5 L43 8.5 V23 Q43 39 24 46 Q5 39 5 23 V8.5 Z" fill={A} />
      <path d="M14.5 23.5 L21.5 30.5 L34 16.5" {...pen(W, 4.5)} />
    </>
  ),
  shoe: (
    <>
      <path d="M4 36 V15.5 Q10 20 17 13.5 L26.5 25 Q30 28 36 28.5 Q44 29.5 44 36 Z" fill={A} />
      <path d="M4 38.5 H44 V40 a4 4 0 0 1 -4 4 H8 a4 4 0 0 1 -4 -4 Z" fill={B} />
      <path d="M20 23.5 L24 20.5 M24 28 L28 25" {...pen(W, 2.6)} />
    </>
  ),
  sign: (
    <>
      <path d="M24 28 V45" {...pen(B, 6)} />
      <rect x="4" y="5" width="40" height="25" rx="4" fill={A} />
      <path d="M12 13.5 H36 M12 21.5 H28" {...pen(W, 3.2)} />
    </>
  ),
  sixfingers: (
    <>
      <path d="M8.5 24 V13 M15 22 V7.5 M21.5 21 V5 M28 21 V6 M34.5 23 V11" {...pen(A, 5.2)} />
      <path d="M42.5 24 L37 31" {...pen(B, 5.2)} />
      <path d="M6 24 H37 V32 Q37 45 23 45 Q6 45 6 31 Z" fill={A} />
    </>
  ),
  sliders: (
    <>
      <path d="M5 11 H43 M5 24 H43 M5 37 H43" {...pen(B, 4.2)} />
      {spots([[31, 11], [15, 24], [35, 37]], 6, A)}
    </>
  ),
  speaker: (
    <>
      <path d="M7 17 H13.5 L24.5 7.5 Q26.5 6 26.5 8.5 V39.5 Q26.5 42 24.5 40.5 L13.5 31 H7 a3 3 0 0 1 -3 -3 V20 a3 3 0 0 1 3 -3 Z" fill={A} />
      <path d="M32 17.5 Q36 24 32 30.5 M38 11 Q46 24 38 37" {...pen(B, 4)} />
    </>
  ),
  star: <path d="M24 4.5 L30 17.5 L44 19 L33.5 28.5 L36.5 42.5 L24 35.5 L11.5 42.5 L14.5 28.5 L4 19 L18 17.5 Z" fill={A} stroke={A} strokeWidth="2.5" strokeLinejoin="round" />,
  stop: (
    <>
      <path d="M16 4 H32 L44 16 V32 L32 44 H16 L4 32 V16 Z" fill={A} stroke={A} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M15 24 H33" {...pen(W, 6)} />
    </>
  ),
  storm: (
    <>
      <path d="M13 30 Q3 29.5 3 21.5 Q3 14.5 10.5 13 Q12.5 4 22.5 4 Q32.5 4 35 13 Q45 13.5 45 21.5 T35 30 Z" fill={A} />
      <path d="M26 22 L15.5 36 H22 L19.5 46 L32 31 H25.5 L29 22 Z" fill={B} stroke={W} strokeWidth="1.8" strokeLinejoin="round" />
    </>
  ),
  stroller: (
    <>
      <path d="M25 6 A18 18 0 0 1 43 24 H25 Z" fill={B} />
      <path d="M12 24 H43 Q42 36 30 36 H23.5 Q13.5 36 12 24 Z" fill={A} />
      <path d="M12 24 L9 12 H3.5" {...pen(A, 4)} />
      {spots([[20, 42], [35, 42]], 4, A)}
    </>
  ),
  suitcase: (
    <>
      <path d="M17 13 V8.5 a4 4 0 0 1 4 -4 H27 a4 4 0 0 1 4 4 V13" {...pen(A, 4)} />
      <rect x="4" y="13" width="40" height="29" rx="5" fill={A} />
      <path d="M14 13 V42 M34 13 V42" stroke={B} strokeWidth="4.5" />
    </>
  ),
  sun: (
    <>
      <circle cx="24" cy="24" r="10" fill={A} />
      {spin(8, <path d="M24 3.5 V8" {...pen(B, 4)} />)}
    </>
  ),
  table: (
    <>
      <rect x="4" y="6" width="40" height="36" rx="5" fill={A} />
      <path d="M4 17.5 H44 M4 30 H44 M17.5 17.5 V42 M31 17.5 V42" stroke={W} strokeWidth="2.6" />
    </>
  ),
  tag: (
    <>
      <path d="M5 9 a4 4 0 0 1 4 -4 H22 Q23.5 5 24.5 6 L43 24.5 Q45.5 27.5 43 30 L30 43 Q27.5 45.5 24.5 43 L6 24.5 Q5 23.5 5 22 Z" fill={A} />
      <circle cx="15" cy="15" r="3.8" fill={W} />
    </>
  ),
  target: (
    <>
      <circle cx="24" cy="24" r="20" fill={B} />
      <circle cx="24" cy="24" r="13" fill={W} />
      <circle cx="24" cy="24" r="7" fill={A} />
    </>
  ),
  thumbdown: <g transform="rotate(180 24 24)">{THUMB}</g>,
  thumbup: THUMB,
  tictactoe: (
    <>
      <path d="M17.5 4 V44 M30.5 4 V44 M4 17.5 H44 M4 30.5 H44" {...pen(B, 3)} />
      <path d="M6.5 6.5 L13 13 M13 6.5 L6.5 13 M20.7 20.7 L27.3 27.3 M27.3 20.7 L20.7 27.3 M35 35 L41.5 41.5 M41.5 35 L35 41.5" {...pen(A, 3.4)} />
      {[[38, 10], [10, 38]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.8" {...pen(A, 3.2)} />)}
    </>
  ),
  trash: (
    <>
      <path d="M17.5 9 V7 a3 3 0 0 1 3 -3 H27.5 a3 3 0 0 1 3 3 V9" {...pen(A, 3.6)} />
      <rect x="5" y="9" width="38" height="6" rx="2.5" fill={A} />
      <path d="M9 18.5 H39 L36.5 41 a4 4 0 0 1 -4 3.5 H15.5 a4 4 0 0 1 -4 -3.5 Z" fill={A} />
      <path d="M19.5 25 V37.5 M28.5 25 V37.5" {...pen(B, 3.4)} />
    </>
  ),
  tree: (
    <>
      <path d="M24 28 V45" {...pen(B, 6)} />
      <path d="M24 3 C32 3 38 8.5 37.5 15.5 C44.5 18 45.5 27.5 39.5 31.5 C35.5 34.5 31 34 24 34 C17 34 12.5 34.5 8.5 31.5 C2.5 27.5 3.5 18 10.5 15.5 C10 8.5 16 3 24 3 Z" fill={A} />
    </>
  ),
  turbine: (
    <>
      <path d="M22.8 20 L21 45.5 H27 L25.2 20 Z" fill={B} />
      {spin(3, <path d="M24 18.5 C20.5 13 21.5 5 24 1 C27.5 6.5 27.5 13 24 18.5 Z" fill={A} />, 24, 19)}
      <circle cx="24" cy="19" r="3.4" fill={A} />
    </>
  ),
  wave: <path d="M5 21 V27 M12.5 15 V33 M20.2 6 V42 M27.8 13 V35 M35.5 18 V30 M43 21.5 V26.5" {...pen(A, 4.5)} />,
  wheel: (
    <>
      <circle cx="24" cy="24" r="17.5" {...pen(A, 7)} />
      {spin(5, <path d="M24 24 V10" {...pen(B, 4)} />)}
      <circle cx="24" cy="24" r="4.8" fill={A} />
    </>
  ),
  wheelchair: (
    <>
      <path d="M14.5 23 A11 11 0 1 0 30.5 36" {...pen(B, 4.2)} />
      <circle cx="19" cy="7" r="4.8" fill={A} />
      <path d="M19 15.5 V28 H30.5 L36.5 40 H42 M19 21 H28.5" {...pen(A, 4.6)} />
    </>
  ),
  wolf: (
    <>
      <path d="M7 4 L17.5 11 H30.5 L41 4 L43 22 L35.5 34 L27 43 Q24 45.5 21 43 L12.5 34 L5 22 Z" fill={A} stroke={A} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10.5 10 L15.5 14 L10.5 18 Z M37.5 10 L32.5 14 L37.5 18 Z M18 28 L24 24 L30 28 L27 41 Q24 43.5 21 41 Z" fill={B} />
      <path d="M13.5 21.5 L19 24 M34.5 21.5 L29 24" {...pen(W, 3)} />
      <path d="M21.5 36.5 H26.5 L24 39.5 Z" fill={W} />
    </>
  ),
  words: (
    <>
      <rect x="3" y="9" width="17" height="12.5" rx="3.5" fill={A} />
      <rect x="23.5" y="9" width="21.5" height="12.5" rx="3.5" fill={B} />
      <rect x="3" y="26.5" width="25" height="12.5" rx="3.5" fill={B} />
      <path d="M33 39 H44" {...pen(A, 4)} />
    </>
  ),
  wrench: <path d="M42.5 11.5 L34.5 19.5 L28.5 18.5 L27.5 12.5 L35.5 4.5 C28 1.5 19 6.5 18.5 15 C18.4 17.5 18.8 19.5 19.5 21 L5.5 35 C1.5 39 8 46 12.5 42 L26.5 28 C28 28.8 30.5 29.2 33 29 C41.5 28 46 19 42.5 11.5 Z" fill={A} />,
};

const TINTS: Record<Tint, string> = { red: "#d9483b", green: "#5ea63a", yellow: "#eab308", orange: "#ee8425", gray: "#76808f" };

/** `size` is for a drawing placed inside another drawing, where class names for size don't work. */
export default function Icon({ name, className = "h-10 w-10", tint, style, size }: { name: IconName; className?: string; tint?: Tint; style?: CSSProperties; size?: number }) {
  const paint = tint ? ({ color: TINTS[tint], "--art2": `color-mix(in srgb, ${TINTS[tint]} 62%, #20150a)`, ...style } as CSSProperties) : style;
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={`module-art shrink-0 ${className}`} style={paint} aria-hidden>
      {ICONS[name]}
    </svg>
  );
}

export const ICON_NAMES = Object.keys(ICONS) as IconName[];
