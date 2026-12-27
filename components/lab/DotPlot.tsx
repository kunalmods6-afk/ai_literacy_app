// Dots on a plain chart, with each group's territory shaded. Groups differ by color, and by their
// number and territory too, so nobody needs to tell the colors apart. Used by the group finder and
// by its preview on the AI Lab page.

import { territory, type Dot } from "@/core/lab/groups";

const W = 640;
const H = 480;
/** One hue per group. The fifth is a gray-blue, because no fifth hue is safe for color-blind readers. */
export const GROUP_COLORS = ["#2b5bea", "#ef6a3a", "#12a085", "#a94bc4", "#66708a"];

export default function DotPlot({ dots, centers, joined, across, up, tiny = false }: {
  dots: readonly Dot[];
  centers: readonly Dot[];
  joined: readonly number[] | null;
  across: [string, string];
  up: [string, string];
  /** For a thumbnail: small centers without numbers. */
  tiny?: boolean;
}) {
  const at = (d: Dot) => [d.x * W, (1 - d.y) * H] as const;
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full rounded-2xl bg-surface select-none" role="img" aria-label={`${dots.length} dots${joined ? ` in ${centers.length} groups` : ", not grouped yet"}`}>
        {joined &&
          centers.map((_, i) => (
            <polygon
              key={i}
              points={territory(centers, i)
                .map((p) => at(p).map((v) => v.toFixed(1)).join(","))
                .join(" ")}
              fill={GROUP_COLORS[i]}
              fillOpacity="0.13"
              stroke="var(--surface)"
              strokeWidth="5"
            />
          ))}
        {dots.map((d, i) => {
          const [x, y] = at(d);
          return <circle key={i} cx={x} cy={y} r="8" fill={joined ? GROUP_COLORS[joined[i]] : "var(--muted)"} stroke="var(--surface)" strokeWidth="2" className="transition-[fill] duration-200" />;
        })}
      </svg>
      {centers.map((c, i) => (
        <span
          key={i}
          className={`pointer-events-none absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-semibold text-white ring-surface ${tiny ? "h-3.5 w-3.5 text-[0px] ring-2" : "h-6 w-6 text-[0.8125rem] ring-[3px] sm:h-8 sm:w-8 sm:text-[1.0625rem]"}`}
          style={{ left: `${c.x * 100}%`, top: `${(1 - c.y) * 100}%`, background: GROUP_COLORS[i] }}
          aria-hidden
        >
          {i + 1}
        </span>
      ))}
      {across[0] && (
        <div className="pointer-events-none absolute inset-0 text-[0.8125rem] font-medium text-muted" aria-hidden>
          <span className="absolute bottom-2 left-3">
            {across[0]}, {up[0].toLowerCase()}
          </span>
          <span className="absolute right-3 bottom-2">{across[1]} →</span>
          <span className="absolute top-2 left-3">↑ {up[1]}</span>
        </div>
      )}
    </div>
  );
}
