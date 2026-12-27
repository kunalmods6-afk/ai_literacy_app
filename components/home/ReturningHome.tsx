"use client";

// The home page picks one of two views. Someone new sees the welcome (passed in as children).
// Someone who has already started sees their next lesson, a couple of quick things to do, and
// their network so far. Progress is only in this browser, so the choice is made here.

import Link from "next/link";
import type { ReactNode } from "react";
import ModuleArt, { unitOfModule } from "@/components/art/ModuleArt";
import MiniNetwork from "@/components/course/MiniNetwork";
import { courseNetwork, moduleNeuron } from "@/core/course/network";
import type { CourseOutline } from "@/core/course/overview";
import type { ModulePlay } from "@/core/course/playNext";
import { isDoneToday } from "@/core/daily/daily";
import { KIND_INFO } from "@/core/games/rules";
import { useDaily } from "@/services/progress/localDailyStore";
import { useGameScores } from "@/services/progress/localGameStore";
import { usePlaces } from "@/services/progress/localPlaceStore";
import { useQuizResults } from "@/services/progress/localQuizStore";
import { useCourseOverview } from "@/services/progress/useCourseOverview";

interface Props {
  outline: CourseOutline;
  plays: Record<number, ModulePlay[]>;
  children: ReactNode;
}

export default function ReturningHome({ outline, plays, children }: Props) {
  const o = useCourseOverview(outline);
  return (
    <>
      {!(o.ready && o.started) && <div className={o.ready ? undefined : "home-new"}>{children}</div>}
      {!(o.ready && !o.started) && (
        <div className="home-back" data-ready={o.ready || undefined}>
          <Back outline={outline} plays={plays} overview={o} />
        </div>
      )}
    </>
  );
}

function Back({ outline, plays, overview: o }: Omit<Props, "children"> & { overview: ReturnType<typeof useCourseOverview> }) {
  const { results } = useQuizResults();
  const { state: daily, today } = useDaily();
  const { scores } = useGameScores();
  const places = usePlaces();
  const layers = courseNetwork(outline, o.basics, o.progress, results["ai-basics"]);
  const next = o.next;
  const here = next?.module ?? 30;
  const current = outline.modules.find((m) => m.number === here)!;
  const neuron = moduleNeuron(outline, here, o.basics, o.progress);
  const left = neuron.total - neuron.done;

  const games = plays[here] ?? [];
  const game = games.find((g) => scores[g.id] === undefined) ?? games[0];
  const dailyDone = today !== null && isDoneToday(daily, today);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
      <div className="min-w-0">
        <p className="text-lg text-muted">
          {next ? (
            <>
              Up next in{" "}
              <Link href={`/course/${here}`} className="font-medium text-ink underline-offset-4 hover:underline">
                Module {here}: {current.title}
              </Link>
            </>
          ) : (
            "All 30 modules are lit"
          )}
        </p>
        <h1 className="mt-3 text-[2.25rem] text-balance sm:text-[3.25rem]">{next ? next.title : "You finished the whole course"}</h1>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link href={next?.href ?? "/certificate"} className="btn-primary px-8 py-4 text-xl">
            {next ? `${places[next.id] || neuron.done > 0 ? "Continue" : "Start"} Lesson ${next.id}` : "See your certificate"}
          </Link>
        </div>

        <h2 className="mt-10 text-lg">Got a few minutes?</h2>
        <ul className="mt-3 divide-y divide-line rounded-3xl bg-surface px-2 py-1.5">
          <Quick href="/daily" unit={4} art="daily" title="Today's question" note={dailyDone ? "Done. A new one comes tomorrow." : "One question, about a minute"} done={dailyDone} />
          {o.reviewModule ? (
            <Quick href={`/course/${o.reviewModule}/check`} unit={unitOfModule(o.reviewModule)} art={o.reviewModule} title={`Module ${o.reviewModule} check`} note="You finished its lessons. Pass this for the gold check." />
          ) : null}
          {game && (
            <Quick
              href={`/games/${game.id}`}
              unit={KIND_INFO[game.kind].unit}
              art={game.kind}
              title={game.title}
              note={scores[game.id] === undefined ? "A 3-minute game that goes with this module" : `Your best is ${scores[game.id]}. Beat it?`}
              done={scores[game.id] !== undefined}
            />
          )}
        </ul>
      </div>

      <Link href="/modules" className="card-link block rounded-3xl bg-surface p-5 sm:p-6">
        <span className="flex items-baseline justify-between gap-4">
          <span className="text-lg font-semibold tracking-[-0.012em]">Your network</span>
          <span className="text-muted">
            <span className="font-semibold text-ink tabular-nums">{o.stats.lessonsDone}</span> of {o.stats.lessonsTotal} lessons
          </span>
        </span>
        <MiniNetwork layers={layers} next={next?.module} />
        <span className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="text-muted">{next ? `${left} more ${left === 1 ? "lesson lights" : "lessons light"} up Module ${here}` : "Every signal gets through"}</span>
          <span className="font-medium text-primary">Open the map ›</span>
        </span>
      </Link>
    </div>
  );
}

function Quick({ href, unit, art, title, note, done }: { href: string; unit: number; art: Parameters<typeof ModuleArt>[0]["name"]; title: string; note: string; done?: boolean }) {
  return (
    <li>
      <Link href={href} data-unit={unit} className="row-link flex items-center gap-3.5 rounded-2xl p-2.5">
        <span className="unit-panel grid h-11 w-11 shrink-0 place-items-center rounded-xl">
          <ModuleArt name={art} className="h-6.5 w-6.5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block leading-tight font-semibold">{title}</span>
          <span className="block text-sm leading-snug text-muted">{note}</span>
        </span>
        {done ? (
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-success-soft text-success">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Done">
              <path d="M5 12.5 L10 17.5 L19 7" />
            </svg>
          </span>
        ) : (
          <span aria-hidden className="pr-2 text-xl text-muted">
            ›
          </span>
        )}
      </Link>
    </li>
  );
}
