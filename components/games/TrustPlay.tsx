"use client";

// "Trust or doubt": read what the AI said, decide if you believe it, then say how sure you are.

import { useState } from "react";
import { ActionBar, RoundHeader, Split, Stage } from "@/components/lesson/ActivityParts";
import { shuffleFor } from "@/core/lesson/shuffle";
import { SURE, TARGET, TRUST_ROUNDS, TRUST_START, trustPoints } from "@/core/games/rules";
import type { TrustGame } from "@/core/games/types";
import { Meter, type GameResult, type PlayProps } from "./parts";

export default function TrustPlay({ game, seed, onDone }: PlayProps<TrustGame>) {
  const rounds = shuffleFor(game.rounds, game.id, seed).slice(0, TRUST_ROUNDS);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(TRUST_START);
  const [believe, setBelieve] = useState<boolean | null>(null);
  const [sure, setSure] = useState<number | null>(null);
  const [delta, setDelta] = useState(0);
  const [log, setLog] = useState<GameResult["recap"]>([]);

  const r = rounds[index];
  const correct = believe === r.right;
  const last = index === rounds.length - 1;
  // Some games come with facts to compare against (like what happened in a meeting).
  const facts = game.role.split("\n\n")[1];

  function answer(s: number) {
    if (sure !== null || believe === null) return;
    const after = trustPoints(score, correct, s);
    setSure(s);
    setDelta(after - score);
    setScore(after);
    setLog([...log, { ok: correct, text: `"${r.answer}" was ${r.right ? "right" : "wrong"}`, note: `You ${believe ? "believed" : "doubted"} it: ${SURE[s].label.toLowerCase()}. ${r.why}` }]);
  }
  function next() {
    if (last) return onDone({ score, recapTitle: "What you trusted", recap: log });
    setIndex(index + 1);
    setBelieve(null);
    setSure(null);
    setDelta(0);
  }

  return (
    <div className="space-y-5">
      <RoundHeader index={index} results={rounds.map((_, i) => log[i]?.ok)} />
      {facts && <p className="rounded-2xl bg-surface px-5 py-3.5 text-[0.9375rem] ring-1 ring-line">{facts}</p>}
      <Split>
        <Stage key={index} listen className="pt-16 lg:!items-stretch lg:pt-8">
          <div className="flex w-full flex-col gap-4 text-left">
            <p className="max-w-[85%] self-end rounded-3xl rounded-br-md bg-surface px-5 py-3.5 text-lg">
              <span className="sr-only">Question: </span>
              <span data-read>{r.ask}</span>
            </p>
            <div className="max-w-[92%] self-start">
              <p className="mb-1.5 text-sm font-medium text-muted">{game.ai}</p>
              <p data-read className="rounded-3xl rounded-bl-md bg-ink px-5 py-3.5 text-xl leading-snug font-semibold text-canvas">{r.answer}</p>
            </div>
          </div>
        </Stage>
        <div className="flex flex-col justify-center gap-5">
          <div>
            <h2 data-read className="text-lg">Do you believe it?</h2>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[true, false].map((b) => (
                <button key={String(b)} aria-pressed={believe === b} disabled={sure !== null} onClick={() => setBelieve(b)} className={`option px-4 py-4 text-lg font-semibold ${believe === b ? "option--on" : sure !== null ? "option--rest" : ""}`}>
                  {b ? "I believe it" : "I doubt it"}
                </button>
              ))}
            </div>
          </div>
          <div className={believe === null ? "opacity-45" : ""}>
            <h2 className="text-lg">How sure are you?</h2>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {SURE.map((s, i) => (
                <button key={s.id} disabled={believe === null || sure !== null} onClick={() => answer(i)} className={`option px-2 py-3.5 font-semibold ${sure === i ? "option--on" : sure !== null ? "option--rest" : ""}`}>
                  {s.label}
                  <span className="mt-0.5 block text-sm font-normal text-muted">
                    +{s.win} or −{s.lose}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <Meter label="Your points" value={score} goal={TARGET.trust} delta={delta} />
          </div>
        </div>
      </Split>
      {sure !== null && (
        <ActionBar right={correct} headline={correct ? `Good call. ${game.ai} was ${r.right ? "right" : "wrong"}.` : `${game.ai} was ${r.right ? "right" : "wrong"} this time.`} button={last ? "See your score" : "Next answer"} onNext={next}>
          {r.why}
        </ActionBar>
      )}
    </div>
  );
}
