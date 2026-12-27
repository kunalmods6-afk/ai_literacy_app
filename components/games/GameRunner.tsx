"use client";

// Plays one game: the opening screen (your role, how to play, the goal), the game itself, then the
// score with a look back at what happened. "Play again" deals a new round.

import Link from "next/link";
import { useState } from "react";
import ModuleArt from "@/components/art/ModuleArt";
import { DoneCard, DoneScreen, Split, Stage } from "@/components/lesson/ActivityParts";
import type { GameCard } from "@/core/games/catalog";
import { KIND_INFO, TARGET, reachedGoal } from "@/core/games/rules";
import { PLACES, type Game } from "@/core/games/types";
import { useGameScores } from "@/services/progress/localGameStore";
import CasePlay from "./CasePlay";
import RunPlay from "./RunPlay";
import RushPlay from "./RushPlay";
import TrainPlay from "./TrainPlay";
import TrustPlay from "./TrustPlay";
import TunePlay from "./TunePlay";
import type { GameResult } from "./parts";

interface Props {
  game: Game;
  next: GameCard;
  lesson: { href: string; label: string };
}

export default function GameRunner({ game, next, lesson }: Props) {
  // null = opening screen. A new seed deals a new round.
  const [seed, setSeed] = useState<number | null>(null);
  const [timed, setTimed] = useState(true);
  const [result, setResult] = useState<(GameResult & { oldBest?: number }) | null>(null);
  const { scores, save } = useGameScores();
  const best = scores[game.id];
  const info = KIND_INFO[game.kind];
  const target = TARGET[game.kind];
  const place = PLACES.find((p) => p.id === game.place)!;

  function start() {
    setResult(null);
    setSeed(Math.floor(Math.random() * 2 ** 31));
    window.scrollTo(0, 0);
  }
  function done(r: GameResult) {
    setResult({ ...r, oldBest: best });
    save(game.id, r.score);
    window.scrollTo(0, 0);
  }

  function play() {
    const props = { seed: seed!, onDone: done };
    switch (game.kind) {
      case "run":
        return <RunPlay key={seed} game={game} {...props} />;
      case "tune":
        return <TunePlay key={seed} game={game} {...props} />;
      case "train":
        return <TrainPlay key={seed} game={game} {...props} />;
      case "rush":
        return <RushPlay key={seed} game={game} timed={timed} {...props} />;
      case "trust":
        return <TrustPlay key={seed} game={game} {...props} />;
      case "case":
        return <CasePlay key={seed} game={game} {...props} />;
    }
  }

  return (
    <div data-page data-unit={place.unit} className="lesson-frame relative mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <span className="unit-panel grid h-11 w-11 shrink-0 place-items-center rounded-xl">
          <ModuleArt name={game.kind} className="h-7 w-7" />
        </span>
        <p className="leading-tight">
          <span className="font-semibold">{game.title}</span>
          <Link href={`/games?place=${game.place}`} className="block text-sm text-muted underline-offset-4 hover:underline">
            Games: {place.title}
          </Link>
        </p>
      </div>

      {seed === null ? (
        <Split className="items-stretch">
          <Stage>
            <ModuleArt name={game.kind} className="h-32 w-32" />
            <div>
              <h1 className="text-4xl">{game.title}</h1>
              <p className="mx-auto mt-3 max-w-sm text-lg whitespace-pre-line text-muted">{game.role}</p>
            </div>
          </Stage>
          <div className="flex flex-col justify-center gap-6">
            <div>
              <h2 className="text-xl">How to play</h2>
              <ol className="mt-3 space-y-3">
                {info.how.map((h, i) => (
                  <li key={h} className="flex gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-fill-strong text-sm font-semibold" aria-hidden>
                      {i + 1}
                    </span>
                    <span className="text-lg leading-snug">{h}</span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="font-semibold">
              Goal: {target} points or more
              {best !== undefined && <span className="font-normal text-muted"> · Your best: {best}</span>}
            </p>
            {game.kind === "rush" && (
              <label className="flex w-fit cursor-pointer items-center gap-2.5">
                <input type="checkbox" checked={!timed} onChange={(e) => setTimed(!e.target.checked)} className="h-5 w-5 accent-primary" />
                Play without the clock
              </label>
            )}
            <button onClick={start} className="btn-primary w-full px-8 py-3.5 text-lg sm:w-fit">
              Start
            </button>
          </div>
        </Split>
      ) : result ? (
        <DoneScreen
          correct={result.score}
          total={100}
          title={reachedGoal(game, result.score) ? "Goal reached!" : "Not quite there yet"}
          subtitle={
            result.oldBest !== undefined && result.score > result.oldBest
              ? `New best! It was ${result.oldBest}.`
              : reachedGoal(game, result.score)
                ? `You needed ${target}.${result.oldBest !== undefined ? ` Your best is ${result.oldBest}.` : ""}`
                : `The goal is ${target}.${result.oldBest !== undefined ? ` Your best is ${result.oldBest}.` : ""} Every round is a little different.`
          }
          actions={
            <>
              {reachedGoal(game, result.score) ? (
                <>
                  <Link href={`/games/${next.id}`} className="btn-primary px-6 py-3">
                    Next: {next.title}
                  </Link>
                  <button onClick={start} className="btn-secondary px-6 py-3">
                    Play again
                  </button>
                </>
              ) : (
                <>
                  <button onClick={start} className="btn-primary px-6 py-3">
                    Play again
                  </button>
                  <Link href={`/games/${next.id}`} className="btn-secondary px-6 py-3">
                    Next: {next.title}
                  </Link>
                </>
              )}
              <Link href={`/games?place=${game.place}`} className="py-1.5 font-medium text-primary underline-offset-4 hover:underline">
                All games
              </Link>
            </>
          }
        >
          <DoneCard title="What to remember">
            <p className="text-lg leading-relaxed">{game.takeaway}</p>
            <p className="mt-3">
              <Link href={lesson.href} className="font-medium text-primary underline-offset-4 hover:underline">
                Learn why in {lesson.label} ›
              </Link>
            </p>
          </DoneCard>
          <DoneCard title={result.recapTitle}>
            <ul className="space-y-3.5">
              {result.recap.map((r, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${r.ok ? "bg-success-soft text-success" : "bg-warn-soft text-warn"}`}>
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                      <path d={r.ok ? "M5 12.5 L10 17.5 L19 7" : "M6 12 H18"} />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block leading-snug font-medium">{r.text}</span>
                    {r.note && <span className="mt-0.5 block text-[0.9375rem] leading-snug text-muted">{r.note}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </DoneCard>
        </DoneScreen>
      ) : (
        play()
      )}
    </div>
  );
}
