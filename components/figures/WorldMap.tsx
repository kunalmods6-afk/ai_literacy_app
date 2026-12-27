// A map of a little game world grown from a seed (see `world` in core/figures/worked.ts), and the
// two helpers that draw a grid of colored squares as a few light shapes.

import { world, type Land } from "@/core/figures/worked";

/** One path for all the squares of a color, so a grid stays light. */
export const squares = (cells: [number, number][], gap = 0) => cells.map(([x, y]) => `M${x + gap / 2} ${y + gap / 2}h${1 - gap}v${1 - gap}h${gap - 1}z`).join("");
export function byColor<T extends string | number>(grid: T[][]) {
  const groups = new Map<T, [number, number][]>();
  grid.forEach((row, y) => row.forEach((c, x) => groups.set(c, [...(groups.get(c) ?? []), [x, y]])));
  return [...groups];
}

const LAND: Record<Land, string> = { deep: "#3b86bd", water: "#66b0dc", sand: "#eedca6", grass: "#8cc25f", forest: "#4d8f43", rock: "#a09a91", peak: "#f3f3f0" };

export default function WorldMap({ seed, width, height, island, className = "" }: { seed: number; width: number; height: number; island?: boolean; className?: string }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`block w-full ${className}`} shapeRendering="crispEdges" role="img" aria-label={`A small game world grown from seed ${seed}, with water, sand, grass, trees and mountains.`}>
      {byColor(world(seed, width, height, island)).map(([land, cells]) => (
        <path key={land} d={squares(cells)} fill={LAND[land]} />
      ))}
    </svg>
  );
}
