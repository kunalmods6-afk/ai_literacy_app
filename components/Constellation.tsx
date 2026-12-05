// Decorative constellation for the home page. The stars are joined like the nodes of a
// neural network, mixing the "explorer" night sky with how AI works. Plain SVG, nothing to download.

const STARS: [number, number, number][] = [
  // x, y, radius
  [40, 60, 4],
  [40, 150, 4],
  [40, 240, 4],
  [150, 40, 5],
  [150, 130, 5],
  [150, 220, 5],
  [150, 300, 4],
  [260, 95, 5],
  [260, 205, 5],
  [340, 150, 7],
];

// Pairs of star indexes to connect: input layer -> hidden layer -> hidden layer -> output.
const LINKS: [number, number][] = [
  [0, 3], [0, 4], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [2, 6],
  [3, 7], [4, 7], [4, 8], [5, 7], [5, 8], [6, 8],
  [7, 9], [8, 9],
];

export default function Constellation({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 380 340" className={className} aria-hidden focusable="false">
      <g stroke="var(--primary)" strokeOpacity="0.35" strokeWidth="1.5">
        {LINKS.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={STARS[a][0]} y1={STARS[a][1]} x2={STARS[b][0]} y2={STARS[b][1]} />
        ))}
      </g>
      {STARS.map(([x, y, r], i) => {
        const isOutput = i === STARS.length - 1;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={r * 2.6} fill={isOutput ? "var(--accent)" : "var(--primary)"} opacity="0.15" />
            <circle cx={x} cy={y} r={r} fill={isOutput ? "var(--accent)" : "var(--ink)"} />
          </g>
        );
      })}
    </svg>
  );
}
