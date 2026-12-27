"use client";

// "Train it": hand out packs of examples, test, and use what the test shows in the next round.

import { useState } from "react";
import { ActionBar } from "@/components/lesson/ActivityParts";
import Listen from "@/components/lesson/Listen";
import { TARGET, TRAIN_PACKS, TRAIN_ROUNDS, accuracy, trainResult, trainScore } from "@/core/games/rules";
import type { TrainGame } from "@/core/games/types";
import { shuffleFor } from "@/core/lesson/shuffle";
import { Meter, type PlayProps } from "./parts";

export default function TrainPlay({ game, seed, onDone }: PlayProps<TrainGame>) {
  const [round, setRound] = useState(0);
  const [saved, setSaved] = useState<number[]>(() => game.groups.map(() => 0));
  const [added, setAdded] = useState<number[]>(() => game.groups.map(() => 0));
  const [tested, setTested] = useState(false);

  const total = saved.map((n, i) => n + added[i]);
  const left = TRAIN_PACKS - added.reduce((a, b) => a + b, 0);
  const seen = round > 0 || tested;
  // The numbers on screen are from the last test, not a live preview: you have to test to know.
  const shown = tested ? total : saved;
  const result = trainResult(game.groups, shown);
  const score = trainScore(game, shown);
  const last = round === TRAIN_ROUNDS - 1;
  const order = shuffleFor(game.groups.map((_, i) => i), game.id, seed);
  const useless = game.groups.findIndex((g) => g.share === 0);

  const change = (i: number, by: number) => setAdded(added.map((n, j) => (j === i ? n + by : n)));

  function next() {
    if (last) {
      return onDone({
        score,
        recapTitle: `How your ${game.ai} does`,
        recap: game.groups.map((g, i) =>
          g.share === 0
            ? { ok: total[i] === 0, text: g.name, note: total[i] === 0 ? "You skipped it. It never comes up." : `${total[i]} packs spent on something that never comes up.` }
            : { ok: accuracy(g, total[i]) >= 75, text: `${g.name}: ${Math.round(accuracy(g, total[i]))}% right`, note: `${total[i]} packs, and ${g.share}% of real life.` },
        ),
      });
    }
    setSaved(total);
    setAdded(game.groups.map(() => 0));
    setTested(false);
    setRound(round + 1);
  }

  const worst = game.groups.filter((g) => g.share > 0).reduce((a, b) => (accuracy(a, shown[game.groups.indexOf(a)]) <= accuracy(b, shown[game.groups.indexOf(b)]) ? a : b));

  return (
    <div className="lesson-wide space-y-5">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <Meter label="Score" value={seen ? score : 0} goal={TARGET.train} />
        <Meter label="Right on average" value={seen ? Math.round(result.overall) : 0} suffix={seen ? "%" : ""} />
        <Meter label="Worst group" value={seen ? Math.round(result.worst) : 0} suffix={seen ? "%" : ""} tone="warn" />
      </div>
      <div data-read-area className="rounded-3xl bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="mr-auto text-lg">
            Round {round + 1} of {TRAIN_ROUNDS}
          </h2>
          <p className="font-semibold" role="status">
            {tested ? "Test results are in" : left === 0 ? "All packs handed out" : `${left} pack${left === 1 ? "" : "s"} of ${game.unit} left`}
          </p>
          <Listen to="list" />
        </div>
        <ul className="mt-4 divide-y divide-line">
          {order.map((i) => {
            const g = game.groups[i];
            const acc = Math.round(accuracy(g, shown[i]));
            return (
              <li key={g.name} className="grid items-center gap-x-6 gap-y-2.5 py-3.5 md:grid-cols-[1.3fr_1fr_auto]">
                <div>
                  <p data-read className="font-semibold">{g.name}</p>
                  <p data-read className="text-[0.9375rem] leading-snug text-muted">{g.note}</p>
                </div>
                <div className="text-sm">
                  {!seen ? (
                    <p className="text-muted">Not tested yet</p>
                  ) : g.share === 0 ? (
                    <p className="text-muted">Never came up in the test</p>
                  ) : (
                    <>
                      <p className="flex justify-between">
                        <span className="font-semibold">{acc}% right</span>
                        <span className="text-muted">{g.share}% of real life</span>
                      </p>
                      <div className="mt-1.5 h-2 rounded-full bg-fill-strong" aria-hidden>
                        <div className={`h-full rounded-full transition-[width] duration-300 ${acc >= 75 ? "bg-success" : "bg-warn"}`} style={{ width: `${acc}%` }} />
                      </div>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <Step label={`One pack less for ${g.name}`} off={tested || added[i] === 0} onClick={() => change(i, -1)} d="M6 12 H18" />
                  <span className="w-10 text-center text-xl font-semibold tabular-nums" aria-label={`${total[i]} packs`}>
                    {total[i]}
                  </span>
                  <Step label={`One pack more for ${g.name}`} off={tested || left === 0} onClick={() => change(i, 1)} d="M6 12 H18 M12 6 V18" />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      {tested ? (
        <ActionBar right={score >= TARGET.train} headline={last ? "Final test done." : score >= TARGET.train ? "Working for everyone." : `It struggles most with: ${worst.name.toLowerCase()}.`} button={last ? "See your score" : "Next round"} onNext={next}>
          {total[useless] > 0
            ? `"${game.groups[useless].name}" never comes up in real life, so those packs didn't help.`
            : last
              ? `It gets ${Math.round(result.overall)}% right on average, and ${Math.round(result.worst)}% for the group it does worst on.`
              : "More packs help less and less once a group is doing well. Look for the low bars."}
        </ActionBar>
      ) : (
        <div className="flex justify-end">
          <button onClick={() => setTested(true)} disabled={left > 0} className="btn-primary w-full px-8 py-3.5 text-lg sm:w-auto">
            {left > 0 ? `Hand out ${left} more` : "Test it"}
          </button>
        </div>
      )}
    </div>
  );
}

function Step({ label, off, onClick, d }: { label: string; off: boolean; onClick: () => void; d: string }) {
  return (
    <button aria-label={label} disabled={off} onClick={onClick} className="btn-secondary grid h-11 w-11 place-items-center disabled:opacity-35">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
        <path d={d} />
      </svg>
    </button>
  );
}
