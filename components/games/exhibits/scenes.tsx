// The photos and video stills in the "Crack the case" games, 160 by 100. They keep their own colors
// in both themes, like real photos. Many hide a clue the game's checks talk about: a sign in no
// language, a clock with no hands, stairs that end at a wall.

import type { ReactNode } from "react";

const round = { strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Marks that look like writing and aren't. */
const Nonsense = ({ x, y, size, color, rows = 1 }: { x: number; y: number; size: number; color: string; rows?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} fill="none" stroke={color} strokeWidth="1.5" {...round}>
    {Array.from({ length: rows }, (_, r) => (
      <path key={r} d="M0 0 V7 M0 3 H4 L4 7 M8 7 V2 L11 0 V7 M8 4 H13 M16 0 H20 M18 0 V4 L15 7 M23 7 L25 0 L27 5 H23 M31 0 V7 H34 M31 3 L35 1" transform={`translate(${r % 2 ? 3 : 0} ${r * 12})`} />
    ))}
  </g>
);

/** Head and shoulders, for people in photos. */
function Person({ x, y, size = 1, skin, hair, top, children }: { x: number; y: number; size?: number; skin: string; hair: string; top: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M-22 46 V38 C-22 27 -13 23 0 23 C13 23 22 27 22 38 V46 Z" fill={top} />
      <path d="M-5 14 H5 V24 Q0 29 -5 24 Z" fill={skin} />
      <ellipse cx="0" cy="4" rx="11.5" ry="13.5" fill={skin} />
      <path d="M-12.5 4 C-14.5 -14 14.5 -14 12.5 4 C10 -2 6 -4.5 0 -4.5 C-6 -4.5 -10 -2 -12.5 4 Z" fill={hair} />
      <circle cx="-4.3" cy="5" r="1.3" fill="#2a2320" />
      <circle cx="4.3" cy="5" r="1.3" fill="#2a2320" />
      <path d="M-3.6 11 Q0 13.6 3.6 11" fill="none" stroke="#2a2320" strokeWidth="1.3" {...round} />
      {children}
    </g>
  );
}

const Lake = () => (
  <>
    <rect width="160" height="100" fill="#bfe0f3" />
    <path d="M0 40 Q28 20 58 34 T116 28 T160 34 V52 H0 Z" fill="#9bb295" />
    <path d="M0 45 Q40 37 84 42 T160 41 V52 H0 Z" fill="#7f9a79" />
    <path d="M0 47 H160 V80 H0 Z" fill="#ee8fb0" />
    <path d="M14 54 H50 M72 51 H104 M94 61 H146 M28 64 H64 M110 69 H134 M44 72 H76" fill="none" stroke="#fbd3e0" strokeWidth="1.7" {...round} />
    <path d="M0 80 Q20 82 60 78 T160 77 V100 H0 Z" fill="#eedca8" />
    {[[22, 93, 20], [30, 88, 14], [39, 92, 16], [47, 87, 12], [56, 91, 14], [64, 86, 10]].map(([x, y, turn]) => <ellipse key={x} cx={x} cy={y} rx="3.1" ry="1.6" fill="#cfb97c" transform={`rotate(${turn} ${x} ${y})`} />)}
    <rect x="124" y="86" width="9" height="5" rx="1.4" fill="#c6493f" transform="rotate(14 128 88)" />
    <path d="M126 86.4 V91" stroke="#f3d9d5" strokeWidth="1" transform="rotate(14 128 88)" />
  </>
);

const Bear = () => (
  <>
    <rect width="160" height="100" fill="#dfe3e9" />
    <rect width="160" height="15" fill="#c6cdd7" />
    {[8, 60, 112].map((x) => <rect key={x} x={x} y="22" width="42" height="30" rx="5" fill="#2b3348" />)}
    <path d="M14 46 L24 26 M70 48 L82 26 M122 44 L131 26" stroke="#46506b" strokeWidth="3" {...round} />
    <rect x="51" y="2" width="46" height="13" rx="2" fill="#2f7d4f" />
    <Nonsense x={56} y={5} size={1} color="#ffffff" />
    <rect y="72" width="160" height="28" fill="#3b70b8" />
    <rect y="70" width="160" height="5" fill="#5f94d8" />
    <g fill="#fbfaf6">
      <path d="M42 90 V70 C42 54 56 47 74 47 C92 47 106 54 106 70 V90 Z" />
      <circle cx="57" cy="25" r="7" />
      <circle cx="91" cy="25" r="7" />
      <ellipse cx="74" cy="39" rx="21" ry="19" />
    </g>
    <g fill="#e4dfd3">
      <circle cx="57" cy="25" r="3.4" />
      <circle cx="91" cy="25" r="3.4" />
      <ellipse cx="74" cy="47" rx="10.5" ry="8" />
      <path d="M50 78 q8 -7 16 0 v8 h-16 Z M82 78 q8 -7 16 0 v8 h-16 Z" />
    </g>
    <g fill="#232733">
      <circle cx="66" cy="36" r="2.3" />
      <circle cx="82" cy="36" r="2.3" />
      <ellipse cx="74" cy="43.5" rx="4" ry="2.8" />
    </g>
    <path d="M74 46 V50 M70 51.5 Q74 54 78 51.5" fill="none" stroke="#232733" strokeWidth="1.4" {...round} />
    <path d="M124 0 V100" stroke="#f2b632" strokeWidth="3.6" />
  </>
);

const HAIR = ["#3b2a20", "#6b4a30", "#23242c", "#a06a3c", "#d5a55a", "#4a3a5c"];
const SHIRTS = ["#d9573f", "#f0b429", "#3a7bd5", "#58a860", "#a25cc4", "#f4f1ea"];
/** A sunny outdoor show. The game says it rained all day. */
const Concert = () => (
  <>
    <rect width="160" height="100" fill="#9fd3f2" />
    <circle cx="140" cy="16" r="9" fill="#ffd95a" />
    <path d="M0 56 Q22 42 46 54 T110 50 T160 54 V70 H0 Z" fill="#7fb35d" />
    <path d="M42 20 L80 9 L118 20 V26 H42 Z" fill="#383d56" />
    <path d="M47 26 V62 M113 26 V62" stroke="#383d56" strokeWidth="4" />
    <rect x="53" y="28" width="54" height="24" fill="#7a5bd0" />
    <path d="M58 48 L70 32 L80 44 L90 34 L102 48 Z" fill="#a78be8" />
    <rect x="42" y="56" width="76" height="8" fill="#262a3c" />
    {[66, 80, 94].map((x) => <path key={x} d={`M${x} 56 V48 M${x - 3} 50 L${x + 3} 48`} stroke="#fdf3dc" strokeWidth="2.6" {...round} />)}
    {[66, 80, 94].map((x) => <circle key={x} cx={x} cy="44.6" r="2.4" fill="#fdf3dc" />)}
    {[[66, 3.6, 9, 0], [75, 5, 12.5, 4], [87, 7, 17, 9]].map(([y, r, gap, shift], row) =>
      Array.from({ length: Math.ceil(170 / gap) }, (_, i) => {
        const x = i * gap - 4 + shift / 2;
        const c = (i * 5 + row * 2) % 6;
        return (
          <g key={`${row}-${i}`}>
            {i % 3 === row && <path d={`M${x + r * 0.9} ${y + r} L${x + r * 1.7} ${y - r * 1.9}`} stroke={["#e8b996", "#9a6442", "#c98d66"][i % 3]} strokeWidth={r * 0.55} {...round} />}
            <path d={`M${x - r * 1.5} ${y + r * 3.4} V${y + r * 1.9} Q${x} ${y + r * 0.4} ${x + r * 1.5} ${y + r * 1.9} V${y + r * 3.4} Z`} fill={SHIRTS[(c + row) % 6]} />
            <circle cx={x} cy={y} r={r} fill={HAIR[c]} />
          </g>
        );
      }),
    )}
  </>
);

const Classroom = () => (
  <>
    <rect width="160" height="100" fill="#f3ead9" />
    <rect y="84" width="160" height="16" fill="#cfae85" />
    <rect x="42" y="9" width="62" height="34" rx="2" fill="#3e6b57" stroke="#b08a5c" strokeWidth="3" />
    <path d="M52 18 H72 M52 25 H88 M52 32 H66" stroke="#dbe9e1" strokeWidth="1.8" {...round} />
    {/* A clock with no hands, and a poster in no language. */}
    <circle cx="21" cy="23" r="10.5" fill="#ffffff" stroke="#4a4f5e" strokeWidth="2.4" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M21 14.8 V16.6" stroke="#4a4f5e" strokeWidth="1.2" transform={`rotate(${i * 30} 21 23)`} />)}
    <rect x="116" y="8" width="34" height="40" rx="1.5" fill="#ffffff" stroke="#dccfb8" strokeWidth="1" />
    <circle cx="133" cy="19" r="6.5" fill="#f0b429" />
    <Nonsense x={120} y={30} size={0.72} color="#c8503f" rows={2} />
    <Person x={74} y={48} size={0.86} skin="#c98d66" hair="#33261f" top="#4d79c7" />
    <rect x="40" y="82" width="72" height="6" rx="1.5" fill="#a8794d" />
    <path d="M46 88 V100 M106 88 V100" stroke="#8b623c" strokeWidth="4" />
    <path d="M52 80.5 H74 L72 83 H50 Z" fill="#ffffff" />
    <g transform="rotate(12 95 72)">
      <rect x="90.5" y="64" width="10" height="17" rx="2" fill="#20242e" />
      <rect x="92" y="66.5" width="7" height="11.5" rx="0.6" fill="#7fc3f2" />
    </g>
    <circle cx="93" cy="80" r="3.6" fill="#c98d66" />
    <rect x="124" y="66" width="28" height="18" rx="2" fill="#7c8698" />
    <rect x="124" y="66" width="28" height="5" rx="2" fill="#97a1b2" />
    <path d="M135.5 74 V72.5 a2.5 2.5 0 0 1 5 0 V74" fill="none" stroke="#f0c24b" strokeWidth="1.6" />
    <rect x="134" y="74" width="8" height="6.4" rx="1.2" fill="#f0c24b" />
  </>
);

const Octopus = () => (
  <>
    <rect width="160" height="100" fill="#1f6f95" />
    <path d="M30 0 L4 82 H34 L56 0 Z M92 0 L78 80 H110 L112 0 Z" fill="#3d8fb3" opacity="0.5" />
    <path d="M0 84 Q30 76 70 82 T160 77 V100 H0 Z" fill="#cdb780" />
    <path d="M104 84 Q106 58 128 60 Q150 62 154 82 Z" fill="#6d7f79" />
    <path d="M113 72 q5 -6 10 0 M132 70 q5 -5 9 1" fill="none" stroke="#566761" strokeWidth="2.4" {...round} />
    <g fill="none" stroke="#dc6a45" strokeWidth="7" {...round}>
      <path d="M54 58 Q38 62 40 74 Q42 85 27 85" />
      <path d="M61 61 Q53 72 57 81 Q59 90 47 92" />
      <path d="M71 62 Q71 74 74 82 Q77 91 69 94" />
    </g>
    <g fill="none" stroke="#6d7f79" strokeWidth="7" {...round}>
      <path d="M81 61 Q88 70 85 79 Q82 88 95 91" />
      <path d="M88 58 Q103 60 101 72 Q99 81 113 82" />
    </g>
    <path d="M50 58 C38 20 104 20 92 58 C94 66 48 66 50 58 Z" fill="#dc6a45" />
    {/* Half of it has already turned the color of the rock. */}
    <path d="M74 29.8 C95 30 98 44 92 58 C93 63 84 64 74 64 L78 54 L72 46 L79 38 Z" fill="#6d7f79" />
    <path d="M56 40 h0.1 M63 34 h0.1 M55 50 h0.1" stroke="#ee9270" strokeWidth="4" {...round} />
    <path d="M86 40 h0.1 M83 33.5 h0.1 M89 50 h0.1" stroke="#8d9f98" strokeWidth="4" {...round} />
    {[62, 81].map((x) => (
      <g key={x}>
        <circle cx={x} cy="53" r="4.8" fill="#fbf6e6" />
        <rect x={x - 3} y="51.9" width="6" height="2.2" rx="1.1" fill="#1b1d25" />
      </g>
    ))}
  </>
);

function Rabbit({ x, y, turn, size = 1, flip }: { x: number; y: number; turn: number; size?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size}) rotate(${turn})`}>
      <path d="M7 -15 C0 -31 7 -35 11 -17 Z M12 -16 C10 -33 18 -33 16 -15 Z" fill="#cfd9d1" />
      <path d="M-10 6 q-7 5 -4 9 M6 8 q2 6 8 6" fill="none" stroke="#e3ebe4" strokeWidth="4.4" {...round} />
      <ellipse cx="-1" cy="0" rx="13" ry="9.6" fill="#e3ebe4" transform="rotate(-18)" />
      <circle cx="11" cy="-9" r="7.4" fill="#e3ebe4" />
      <circle cx="-13" cy="4" r="3.6" fill="#ffffff" />
      <circle cx="13.6" cy="-10" r="1.3" fill="#1b2320" />
    </g>
  );
}
/** Look at the clock: no camera says 31:78. */
const Rabbits = () => (
  <>
    <rect width="160" height="100" fill="#313c36" />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 16} 12 V64`} stroke="#27302b" strokeWidth="1.4" />)}
    <rect y="62" width="160" height="38" fill="#45544a" />
    <path d="M36 78 L30 96 M124 78 L130 96 M80 84 V99" stroke="#8fa096" strokeWidth="3" {...round} />
    <ellipse cx="80" cy="77" rx="58" ry="11" fill="#1b2320" stroke="#a9baaf" strokeWidth="3" />
    <Rabbit x={41} y={49} turn={-14} />
    <Rabbit x={84} y={38} turn={10} size={0.94} />
    <Rabbit x={119} y={56} turn={-6} size={1.04} flip />
    <text x="154" y="10" textAnchor="end" fontSize="7" fontWeight="600" fill="#e3ebe4" style={{ fontVariantNumeric: "tabular-nums" }}>
      YARD 31:78
    </text>
  </>
);

const Owl = () => (
  <>
    <rect width="160" height="100" fill="#cde4d2" />
    {[[18, 20, 15], [44, 58, 11], [134, 26, 18], [120, 66, 12], [148, 84, 13], [8, 82, 12]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#b3d6b8" />)}
    <path d="M0 86 Q60 78 160 87" fill="none" stroke="#7a5a3c" strokeWidth="8" />
    <path d="M56 24 L64 34 L52 38 Z M104 24 L96 34 L108 38 Z" fill="#2a6fd6" />
    <path d="M52 58 C52 30 62 24 80 24 C98 24 108 30 108 58 C108 76 96 85 80 85 C64 85 52 76 52 58 Z" fill="#2f7fe6" />
    <ellipse cx="80" cy="66" rx="17" ry="17" fill="#a9dcff" />
    {[["#e5484d", 0], ["#f2a33a", 5], ["#f6d84a", 10], ["#4fb36a", 15]].map(([c, d]) => (
      <path key={c} d={`M${53 + Number(d) * 0.35} ${50 + Number(d)} q4 6 9 4 M${107 - Number(d) * 0.35} ${50 + Number(d)} q-4 6 -9 4`} fill="none" stroke={String(c)} strokeWidth="3.4" {...round} />
    ))}
    <path d="M72 60 l3.5 3 l3.5 -3 M82 60 l3.5 3 l3.5 -3 M77 69 l3.5 3 l3.5 -3" fill="none" stroke="#5fa9ea" strokeWidth="1.8" {...round} />
    {[69.5, 90.5].map((x) => (
      <g key={x}>
        <circle cx={x} cy="41" r="10.5" fill="#eaf5ff" />
        <circle cx={x} cy="41" r="6.2" fill="#f5b820" />
        <circle cx={x} cy="41" r="3.2" fill="#1c1f29" />
        <circle cx={x + 1.4} cy="39.6" r="1" fill="#ffffff" />
      </g>
    ))}
    <path d="M77 47 H83 L80 53 Z" fill="#e8892b" />
    <path d="M70 84 V88 M74 85 V89 M86 85 V89 M90 84 V88" stroke="#e8892b" strokeWidth="2.6" {...round} />
  </>
);

/** The stairs on the right climb to a blank wall. */
const Palace = () => (
  <>
    <rect width="160" height="100" fill="#8fd0f0" />
    <circle cx="20" cy="17" r="8" fill="#ffe08a" />
    <rect y="56" width="160" height="20" fill="#3fa3c9" />
    <path d="M0 74 Q80 67 160 73 V100 H0 Z" fill="#f2dfb2" />
    <rect x="44" y="36" width="82" height="42" fill="#fff6e6" />
    <path d="M50 36 a11 11 0 0 1 22 0 Z M98 36 a11 11 0 0 1 22 0 Z" fill="#efb54a" />
    <path d="M72 36 V28 a13 13 0 0 1 26 0 V36 Z" fill="#fff6e6" />
    <path d="M71 28 a14 14 0 0 1 28 0 Z" fill="#efb54a" />
    <path d="M61 25 V20 M85 14 V8 M109 25 V20" stroke="#efb54a" strokeWidth="2" {...round} />
    <path d="M52 58 v-8 a5 5 0 0 1 10 0 v8 Z M66 58 v-8 a5 5 0 0 1 10 0 v8 Z" fill="#6fb6d6" />
    <path d="M80 78 V60 a7 7 0 0 1 14 0 V78 Z" fill="#c98b4e" />
    <path d="M97 78 V73 H102 V68 H107 V63 H112 V58 H117 V53 H122 V78 Z" fill="#d9c7a4" />
    <path d="M97 73 H102 V68 H107 V63 H112 V58 H117 V53 H122" fill="none" stroke="#b7a27a" strokeWidth="1.2" />
    <path d="M142 86 Q146 66 141 48" fill="none" stroke="#9c6b3f" strokeWidth="4.4" {...round} />
    <path d="M141 48 Q128 42 122 52 M141 48 Q136 34 124 38 M141 48 Q146 34 156 40 M141 48 Q154 44 158 55" fill="none" stroke="#3f9a55" strokeWidth="4.4" {...round} />
    <ellipse cx="30" cy="89" rx="20" ry="6" fill="#61c6e2" />
  </>
);

/** Dark and crooked, like an honest photo taken in a hurry. */
const Cabin = () => (
  <>
    <rect width="160" height="100" fill="#232c42" />
    {[[14, 12], [34, 24], [52, 9], [96, 12], [122, 22], [146, 10], [110, 6], [150, 32], [8, 34]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1" fill="#f4f0d8" />)}
    <g transform="rotate(-6 80 50)">
      <rect x="-20" y="74" width="200" height="60" fill="#2b3b31" />
      <path d="M22 76 L34 34 L46 76 Z M122 76 L136 28 L150 76 Z M8 78 L16 50 L25 78 Z" fill="#1b2a23" />
      <rect x="54" y="44" width="54" height="33" fill="#6d4e36" />
      <path d="M54 52 H108 M54 60 H108 M54 68 H108" stroke="#583e2a" strokeWidth="1.4" />
      <path d="M46 46 L81 22 L116 46 Z" fill="#3d2e25" />
      <rect x="94" y="20" width="6" height="13" fill="#4f4038" />
      <rect x="62" y="52" width="13" height="11" fill="#f3c667" />
      <path d="M68.5 52 V63 M62 57.5 H75" stroke="#583e2a" strokeWidth="1.2" />
      <rect x="86" y="54" width="12" height="23" fill="#3d2e25" />
      <circle cx="95" cy="66" r="0.9" fill="#f3c667" />
    </g>
  </>
);

const DrGlow = () => (
  <>
    <rect width="160" height="100" fill="#dce9f1" />
    <path d="M0 30 H48 M112 30 H160 M0 58 H40 M120 58 H160" stroke="#b9cdd9" strokeWidth="2.6" />
    {[[8, 17, "#8fbfae"], [20, 20, "#d9a65b"], [31, 15, "#c9d6df"], [120, 18, "#d98b7a"], [133, 15, "#8fbfae"], [146, 20, "#d9a65b"]].map(([x, y, c]) => <rect key={x} x={x} y={y} width="8" height={30 - Number(y)} rx="1.5" fill={String(c)} />)}
    <Person x={70} y={42} size={1.28} skin="#e8b996" hair="#8a5a34" top="#ffffff">
      <path d="M-6 23 L0 34 L6 23 M-6 23 L-11 36 L-3 46 M6 23 L11 36 L3 46" fill="none" stroke="#c8d3dc" strokeWidth="1.4" {...round} />
      <path d="M-3.4 24.6 L0 32 L3.4 24.6 Z" fill="#5b8fc4" />
    </Person>
    <path d="M112 100 L108 84 L104 72" fill="none" stroke="#ffffff" strokeWidth="13" {...round} />
    <circle cx="107" cy="67" r="6.6" fill="#e8b996" />
    <path d="M98 38 H118 L115.4 68 H100.6 Z" fill="#eef7fb" opacity="0.9" />
    <path d="M98.7 46 H117.3 L115.4 68 H100.6 Z" fill="#8d4fd0" />
    <path d="M110 40 L115 28" stroke="#e5788f" strokeWidth="2.6" {...round} />
    <path d="M116.6 54 H109 M116.2 59.2 H107.6 M115.8 64.4 H108.6" fill="none" stroke="#e8b996" strokeWidth="4.6" {...round} />
  </>
);

const Hands = () => (
  <>
    <rect width="160" height="100" fill="#d8edf5" />
    {[0, 1, 2, 3].map((r) => <path key={r} d={`M0 ${r * 18 + 10} H160`} stroke="#c3dfeb" strokeWidth="1.4" />)}
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 24 + 6} 0 V66`} stroke="#c3dfeb" strokeWidth="1.4" />)}
    <path d="M74 28 V24 Q74 10 92 10 H112 V20 H94 Q86 20 86 26 V28 Z" fill="#9aa8b5" />
    <rect x="100" y="4" width="20" height="6" rx="3" fill="#7f8e9c" />
    <rect x="76" y="28" width="8" height="54" fill="#8fd0ee" />
    <path d="M6 82 Q8 100 40 100 H120 Q152 100 154 82 Z" fill="#ffffff" />
    <path d="M6 82 H154" stroke="#c9d6df" strokeWidth="3" {...round} />
    <path d="M22 70 L58 56 Q74 48 92 54 Q100 58 92 62 L64 72 L30 82 Z" fill="#c98d66" />
    <path d="M138 68 L104 52 Q88 44 72 50 Q64 54 72 59 L98 68 L130 80 Z" fill="#dba47d" />
    <path d="M78 53 L92 58 M84 49.5 L98 55" stroke="#c18a63" strokeWidth="1.6" {...round} />
    {[[66, 46, 6], [96, 45, 7.5], [81, 41, 5], [108, 58, 5], [56, 62, 5], [88, 66, 6], [74, 68, 4]].map(([x, y, r]) => (
      <g key={x}>
        <circle cx={x} cy={y} r={r} fill="#ffffff" opacity="0.88" />
        <path d={`M${x - r * 0.45} ${y - r * 0.2} q${r * 0.15} ${-r * 0.4} ${r * 0.5} ${-r * 0.4}`} fill="none" stroke="#a9d9ee" strokeWidth="1.2" {...round} />
      </g>
    ))}
  </>
);

const Selfie = () => (
  <>
    <rect width="160" height="100" fill="#e9e2f6" />
    <rect x="52" y="5" width="56" height="112" rx="9" fill="#20242e" />
    <rect x="56" y="11" width="48" height="100" rx="4" fill="#bfe3dc" />
    <Person x={80} y={44} size={0.95} skin="#9a6442" hair="#241c19" top="#e0703f" />
    <path d="M64 31 V25 H70 M90 25 H96 V31 M96 57 V63 H90 M70 63 H64 V57" fill="none" stroke="#ffffff" strokeWidth="2.6" {...round} />
    <path d="M62 47 H98" stroke="#ff5d73" strokeWidth="1.8" {...round} />
    <rect x="66" y="84" width="28" height="9" rx="4.5" fill="#ffffff" />
    <path d="M71 88.5 H89" stroke="#20242e" strokeWidth="2" {...round} />
  </>
);

const Actor = () => (
  <>
    <rect width="160" height="100" fill="#53305c" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -5 L1.5 -1.6 L5 -1.4 L2.3 1 L3.1 4.6 L0 2.6 L-3.1 4.6 L-2.3 1 L-5 -1.4 L-1.5 -1.6 Z" fill="#74467f" transform={`translate(${14 + (i % 6) * 27} ${14 + Math.floor(i / 6) * 28})`} />)}
    <Person x={78} y={42} size={1.28} skin="#e0ac86" hair="#2a211c" top="#20242e">
      <path d="M-6 23 L0 33 L6 23 Z" fill="#ffffff" />
      <path d="M-3.4 30 L0 32 L3.4 30 V34 L0 32 L-3.4 34 Z" fill="#c8413f" />
    </Person>
    <path d="M122 100 L108 78" stroke="#20242e" strokeWidth="6" {...round} />
    <ellipse cx="105" cy="73" rx="6" ry="8" fill="#8791a3" transform="rotate(-32 105 73)" />
    <path d="M101 70 L109 76 M103 67 L111 73" stroke="#626c7e" strokeWidth="1.2" />
  </>
);

const Bees = () => (
  <>
    <rect width="160" height="100" fill="#e8f1dc" />
    <path d="M0 78 H160 V100 H0 Z" fill="#c6d9a5" />
    <g transform="rotate(-8 66 56)">
      <ellipse cx="54" cy="34" rx="10" ry="16" fill="#ffffff" stroke="#c9d6cf" strokeWidth="1.4" transform="rotate(-22 54 34)" />
      <ellipse cx="72" cy="32" rx="10" ry="17" fill="#ffffff" stroke="#c9d6cf" strokeWidth="1.4" transform="rotate(14 72 32)" />
      <ellipse cx="62" cy="57" rx="28" ry="18" fill="#f2b42c" />
      <path d="M44 43.5 Q38 57 44 70.5 M56 39.5 Q50 57 56 74.5 M68 39.8 Q63 57 68 74" fill="none" stroke="#2a2622" strokeWidth="6.5" />
      <circle cx="90" cy="52" r="10.5" fill="#2a2622" />
      <circle cx="94" cy="49" r="2.6" fill="#ffffff" />
      <path d="M93 42 Q97 32 104 33 M88 41 Q89 31 95 28" fill="none" stroke="#2a2622" strokeWidth="2" {...round} />
      <path d="M52 74 L48 84 M64 75 L63 86 M78 71 L84 81 M88 61 L101 66" stroke="#2a2622" strokeWidth="2.6" {...round} />
    </g>
    <circle cx="117" cy="68" r="14" fill="#5a9bd8" />
    <path d="M108 62 Q117 56 126 63" fill="none" stroke="#a6cdf0" strokeWidth="3" {...round} />
    <path d="M136 62 H146 M138 70 H150 M135 78 H143" stroke="#9db67a" strokeWidth="2.4" {...round} />
  </>
);

// Three square-ish travel photos for the influencer who is everywhere at once.
const Traveler = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-7 30 L0 6 L7 30 Z" fill="#e8503f" />
    <circle cx="0" cy="0" r="6" fill="#e8b996" />
    <path d="M-7 3 C-9 -10 9 -10 7 3 C5 -3 -5 -3 -7 3 Z" fill="#5a3825" />
  </g>
);
const TravelBeach = () => (
  <>
    <rect width="160" height="100" fill="#a9ddf5" />
    <rect y="46" width="160" height="22" fill="#3f9fcb" />
    <path d="M0 66 Q80 60 160 66 V100 H0 Z" fill="#f2dfb2" />
    <path d="M118 88 Q122 62 114 38" fill="none" stroke="#9c6b3f" strokeWidth="5" {...round} />
    <path d="M114 38 Q98 32 90 44 M114 38 Q108 20 94 24 M114 38 Q122 20 134 28 M114 38 Q130 34 134 48" fill="none" stroke="#3f9a55" strokeWidth="5" {...round} />
    <Traveler x={62} y={54} />
  </>
);
const TravelPeaks = () => (
  <>
    <rect width="160" height="100" fill="#cfe2f1" />
    <path d="M-10 90 L42 18 L84 76 L112 38 L172 100 H-10 Z" fill="#7d93ad" />
    <path d="M42 18 L28 38 L38 36 L46 42 L55 36 Z M112 38 L102 52 L112 50 L122 53 Z" fill="#ffffff" />
    <path d="M0 78 Q60 70 160 80 V100 H0 Z" fill="#ffffff" />
    <Traveler x={86} y={58} />
  </>
);
const TravelCity = () => (
  <>
    <rect width="160" height="100" fill="#f4c9a4" />
    <circle cx="120" cy="34" r="14" fill="#f39a5f" />
    <path d="M20 90 V50 H40 V90 M46 90 V34 H66 V90 M108 90 V54 H130 V90 M134 90 V42 H150 V90" fill="#8a6c86" />
    <path d="M76 90 L86 18 L96 90 M80 62 H92 M78 76 H94" fill="none" stroke="#5e4a66" strokeWidth="4" {...round} />
    <rect y="86" width="160" height="14" fill="#6d5872" />
    <Traveler x={56} y={62} />
  </>
);

/** A grandpa on a skateboard, tilted three ways. */
function Skater({ x, y, turn }: { x: number; y: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M-20 22 Q-22 18 -18 18 H18 Q22 18 20 22" fill="none" stroke="#c8413f" strokeWidth="4" {...round} />
      <circle cx="-11" cy="25" r="3.4" fill="#2a2d38" />
      <circle cx="11" cy="25" r="3.4" fill="#2a2d38" />
      <path d="M-9 16 L-6 4 L2 -4 M10 16 L9 4 L2 -4" fill="none" stroke="#3f5f8f" strokeWidth="6" {...round} />
      <path d="M2 -4 L-1 -20" stroke="#e0a13a" strokeWidth="10" {...round} />
      <path d="M-1 -18 L-16 -12 M-1 -18 L14 -20" stroke="#e8b996" strokeWidth="4" {...round} />
      <circle cx="-2" cy="-32" r="7.4" fill="#e8b996" />
      <path d="M-9 -30 Q-7 -20 0 -22 Q6 -23 5 -29 Q0 -26 -9 -30 Z" fill="#f3f3f3" />
      <path d="M-10.5 -33 a8.6 8.6 0 0 1 17 0 Z" fill="#2d6fc4" />
    </g>
  );
}
const skate = (ground: ReactNode, x: number, y: number, turn: number) =>
  function Skate() {
    return (
      <>
        <rect width="160" height="100" fill="#cfe6f2" />
        {ground}
        <Skater x={x} y={y} turn={turn} />
      </>
    );
  };

export const SCENES = {
  lake: Lake,
  bear: Bear,
  concert: Concert,
  classroom: Classroom,
  octopus: Octopus,
  rabbits: Rabbits,
  owl: Owl,
  palace: Palace,
  cabin: Cabin,
  drglow: DrGlow,
  hands: Hands,
  selfie: Selfie,
  actor: Actor,
  bees: Bees,
  beach: TravelBeach,
  peaks: TravelPeaks,
  city: TravelCity,
  ramp: skate(<path d="M0 100 V88 H70 Q132 88 138 26 H160 V100 Z" fill="#a9b4bf" />, 86, 58, -16),
  street: skate(<path d="M0 82 H160 V100 H0 Z M12 82 V44 H40 V82 M118 82 V36 H148 V82" fill="#a9b4bf" />, 80, 54, 0),
  jump: skate(<path d="M0 88 H160 V100 H0 Z M0 88 L34 88 L58 74 V88 Z" fill="#a9b4bf" />, 96, 46, 14),
} satisfies Record<string, () => ReactNode>;

export type SceneName = keyof typeof SCENES;

/** `square` shows just the middle, for small photo grids. */
export function Scene({ name, square = false, className = "" }: { name: SceneName; square?: boolean; className?: string }) {
  const Draw = SCENES[name];
  return (
    <svg viewBox={square ? "30 0 100 100" : "0 0 160 100"} className={`block w-full ${className}`} aria-hidden>
      <Draw />
    </svg>
  );
}
