"use client";

// The /games page: pick a place, then a game. Cards show the best score from this browser.

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import ModuleArt from "@/components/art/ModuleArt";
import type { GameCard } from "@/core/games/catalog";
import { KIND_INFO, reachedGoal } from "@/core/games/rules";
import { PLACES } from "@/core/games/types";
import { useGameScores } from "@/services/progress/localGameStore";
import GameCover from "./GameCover";

export default function GamesView({ games }: { games: GameCard[] }) {
  const router = useRouter();
  // The place lives in the address, so "back" and links from a game return to the same tab.
  const asked = useSearchParams().get("place");
  const place = PLACES.find((p) => p.id === asked) ?? PLACES[0];
  const { scores } = useGameScores();
  const won = games.filter((g) => scores[g.id] !== undefined && reachedGoal(g, scores[g.id])).length;

  // On a phone the tabs scroll sideways: keep the chosen one in view.
  const tabRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    tabRef.current?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [place.id]);

  function surprise() {
    const fresh = games.filter((g) => scores[g.id] === undefined);
    const pool = fresh.length ? fresh : games;
    router.push(`/games/${pool[Math.floor(Math.random() * pool.length)].id}`);
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl sm:text-5xl">Games</h1>
          <p className="mt-3 max-w-xl text-lg text-muted">{games.length} short games about AI in real life. Each takes 2 to 4 minutes.</p>
        </div>
        <div className="flex items-center gap-5">
          <p className="text-muted">
            <span className="font-semibold text-ink tabular-nums">{won}</span> of {games.length} goals reached
          </p>
          <button onClick={surprise} className="btn-primary px-6 py-3 whitespace-nowrap">
            Surprise me
          </button>
        </div>
      </div>

      <div role="group" aria-label="Places" className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {PLACES.map((p) => (
          <button
            key={p.id}
            ref={p.id === place.id ? tabRef : undefined}
            type="button"
            aria-pressed={p.id === place.id}
            onClick={() => router.replace(`/games?place=${p.id}`, { scroll: false })}
            className={`shrink-0 rounded-full px-4 py-2 text-[0.9375rem] font-medium ${p.id === place.id ? "bg-ink text-canvas" : "bg-surface text-muted ring-1 ring-line hover:text-ink"}`}
          >
            {p.title}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label={`${place.title} games`}>
        {games
          .filter((g) => g.place === place.id)
          .map((g) => {
            const best = scores[g.id];
            const met = best !== undefined && reachedGoal(g, best);
            return (
              <li key={g.id} className="flex">
                <Link href={`/games/${g.id}`} data-unit={KIND_INFO[g.kind].unit} className="card-link flex w-full flex-col overflow-hidden rounded-3xl bg-surface">
                  <GameCover cover={g.cover} className="h-44" />
                  <span className="flex min-w-0 flex-1 flex-col p-4 sm:px-5">
                    <span className="text-lg leading-snug font-semibold tracking-[-0.012em]">{g.title}</span>
                    <span className="mt-1 text-[0.9375rem] leading-snug text-muted">{g.blurb}</span>
                    <span className="mt-auto flex items-center justify-between gap-3 pt-3.5 text-sm text-muted">
                      <span className="flex items-center gap-2 font-medium">
                        <ModuleArt name={g.kind} className="h-5 w-5" />
                        {KIND_INFO[g.kind].name}
                      </span>
                      {best !== undefined && <span className={`font-semibold ${met ? "text-success" : "text-ink"}`}>{met ? `Goal met: ${best}` : `Best: ${best}`}</span>}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
      </ul>
      <p className="mt-8 text-sm text-muted">Best scores are saved on this computer only.</p>
    </div>
  );
}
