// The picture on each card of the AI Lab page. They aren't made-up illustrations: each one is the
// real output of that lab's code, worked out when the site is built.

import type { ReactNode } from "react";
import { GRID, toGrid } from "@/core/lab/doodle";
import { dotSets, joinNearest, moveCenters, startCenters, type Dot } from "@/core/lab/groups";
import type { LabId } from "@/core/lab/labs";
import { MAZES, blankBrain, runTry } from "@/core/lab/maze";
import { READINGS } from "@/core/lab/readings";
import { sampleDoodle } from "@/core/lab/samples";
import { learnWords, nextWords } from "@/core/lab/words";
import { seededRandom } from "@/core/lesson/shuffle";
import { DoodleLines } from "./Doodles";
import DotPlot from "./DotPlot";
import MazeBoard from "./MazeBoard";

function DrawPreview() {
  const cat = sampleDoodle("cat", seededRandom(41));
  const numbers = toGrid(cat);
  return (
    <div className="flex items-center justify-center gap-4 sm:gap-6">
      <svg viewBox="0 0 100 100" className="aspect-square w-36 min-w-0 rounded-2xl bg-surface p-3 sm:w-44">
        <DoodleLines doodle={cat} width={3.2} />
      </svg>
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-[var(--unit)]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12 H20 M13 5 L20 12 L13 19" />
      </svg>
      <svg viewBox={`0 0 ${GRID} ${GRID}`} className="aspect-square w-36 min-w-0 rounded-2xl bg-surface p-3 sm:w-44" shapeRendering="crispEdges">
        {[...numbers].map((v, i) => (v > 0.12 ? <rect key={i} x={i % GRID} y={Math.floor(i / GRID)} width="1" height="1" fill="var(--unit)" opacity={v.toFixed(2)} /> : null))}
      </svg>
    </div>
  );
}

function MazePreview() {
  const { maze } = MAZES[0];
  const random = seededRandom(6);
  const brain = blankBrain();
  for (let i = 0; i < 40; i++) runTry(maze, brain, 1, random);
  for (let i = 0; i < 20; i++) runTry(maze, brain, 0.1, random);
  const { path } = runTry(maze, brain, 0, random, false);
  return (
    <div className="mx-auto w-full max-w-[21rem]">
      <MazeBoard maze={maze} brain={brain} path={path} at={7} />
    </div>
  );
}

function WordsPreview() {
  const cookbook = learnWords([READINGS[1].text], 2);
  const options = nextWords(cookbook, ["put", "it", "in", "the"], 1).slice(0, 3);
  return (
    <div className="mx-auto w-full max-w-sm">
      <p className="text-3xl font-semibold tracking-tight">
        Put it in the <span className="inline-block w-20 border-b-4 border-[var(--unit)]">&nbsp;</span>
      </p>
      <ul className="mt-5 space-y-2">
        {options.map((o) => (
          <li key={o.word} className="grid grid-cols-[5rem_minmax(0,1fr)_2.5rem] items-center gap-3">
            <span className="font-medium">{o.word}</span>
            <span className="h-3.5 rounded-full bg-surface">
              <span className="block h-full rounded-full bg-[var(--unit)]" style={{ width: `${Math.round(o.chance * 100)}%` }} />
            </span>
            <span className="text-sm text-muted tabular-nums">{Math.round(o.chance * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GroupsPreview() {
  const { dots } = dotSets(seededRandom(11))[0];
  let centers: Dot[] = startCenters(dots, 3, seededRandom(2));
  for (let i = 0; i < 30; i++) centers = moveCenters(dots, joinNearest(dots, centers), centers);
  return (
    <div className="mx-auto w-full max-w-[19rem]">
      <DotPlot dots={dots} centers={centers} joined={joinNearest(dots, centers)} across={["", ""]} up={["", ""]} tiny />
    </div>
  );
}

export const PREVIEWS: Record<LabId, () => ReactNode> = { draw: DrawPreview, maze: MazePreview, words: WordsPreview, groups: GroupsPreview };
