"use client";

// "Beat the clock": sort 12 cards into two piles. Arrow keys work too. The clock stops while a miss
// is explained, and it can be turned off before starting. Without it, there's a Listen button.

import { useEffect, useState } from "react";
import { ActionBar, RoundHeader, Stage } from "@/components/lesson/ActivityParts";
import { shuffleFor } from "@/core/lesson/shuffle";
import { RUSH_CARDS, RUSH_SECONDS, rushScore } from "@/core/games/rules";
import type { RushGame } from "@/core/games/types";
import type { PlayProps } from "./parts";

export default function RushPlay({ game, seed, onDone, timed }: PlayProps<RushGame> & { timed: boolean }) {
  const deck = shuffleFor(game.cards, game.id, seed).slice(0, RUSH_CARDS);
  const [results, setResults] = useState<boolean[]>([]);
  const [miss, setMiss] = useState(false);
  const [left, setLeft] = useState(RUSH_SECONDS);

  // While a miss is explained, the missed card stays on screen.
  const index = miss ? results.length - 1 : results.length;
  const card = deck[index];
  const finished = results.length === deck.length;
  const timeUp = timed && left <= 0 && !finished;
  const running = timed && !miss && !finished && !timeUp;
  const before = !miss && results.length > 0 ? deck[results.length - 1] : null;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setLeft((s) => Math.max(0, s - 0.25)), 250);
    return () => window.clearInterval(id);
  }, [running]);

  const locked = miss || finished || timeUp;
  function sort(bin: number) {
    if (locked) return;
    const ok = deck[index].bin === bin;
    setResults([...results, ok]);
    if (!ok) setMiss(true);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.repeat || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      e.preventDefault();
      sort(e.key === "ArrowLeft" ? 0 : 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function finish() {
    onDone({
      score: rushScore(results.filter(Boolean).length),
      recapTitle: "The cards",
      recap: deck.map((c, i) => ({ ok: results[i] === true, text: `${c.text}: ${game.bins[c.bin]}`, note: results[i] === undefined ? `Time ran out. ${c.why}` : c.why })),
    });
  }

  return (
    <div className="space-y-5" data-read-area>
      <RoundHeader index={Math.min(index, deck.length - 1)} results={deck.map((_, i) => results[i])} />
      {timed && (
        <div className="flex items-center gap-4">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-fill-strong" aria-hidden>
            <div className={`h-full rounded-full transition-[width] duration-200 ease-linear ${left < 15 ? "bg-warn" : "bg-ink"}`} style={{ width: `${(left / RUSH_SECONDS) * 100}%` }} />
          </div>
          <p className="w-14 text-right font-semibold tabular-nums" role="timer">
            {Math.ceil(left)} s
          </p>
        </div>
      )}
      <Stage key={index} listen={!timed} className="min-h-48 lg:!min-h-60">
        {card ? (
          <p data-read className="animate-pop max-w-lg text-2xl leading-snug font-semibold tracking-[-0.01em] sm:text-3xl sm:leading-snug">
            {card.text}
          </p>
        ) : (
          <p className="text-2xl font-semibold">All sorted!</p>
        )}
      </Stage>
      <div className="grid grid-cols-2 gap-3">
        {game.bins.map((b, i) => (
          <button
            key={b}
            onClick={() => sort(i)}
            disabled={locked}
            className={`option px-4 py-5 text-lg font-semibold ${miss && card ? (card.bin === i ? "option--right" : "option--wrong") : ""}`}
          >
            <span data-read>{b}</span>
            <span className="mt-1 hidden text-sm font-normal text-muted sm:block" aria-hidden>
              {i === 0 ? "← key" : "→ key"}
            </span>
          </button>
        ))}
      </div>
      {timeUp ? (
        <ActionBar right={false} headline="Time's up!" button="See your score" onNext={finish}>
          You sorted {results.length} of {deck.length}. The rest are on the next screen.
        </ActionBar>
      ) : miss && card ? (
        <ActionBar right={false} headline={`It's "${game.bins[card.bin]}."`} button={finished ? "See your score" : "Next card"} onNext={() => (finished ? finish() : setMiss(false))}>
          {card.why}
        </ActionBar>
      ) : finished ? (
        <ActionBar right headline="Done!" button="See your score" onNext={finish}>
          {before?.why}
        </ActionBar>
      ) : (
        <p role="status" className="min-h-7 text-center">
          {before && (
            <>
              <span className="font-semibold text-success">Right.</span> {before.why}
            </>
          )}
        </p>
      )}
    </div>
  );
}
