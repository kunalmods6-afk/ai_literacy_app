"use client";

// "Crack the case": spend a few checks to turn over clues, then give a verdict. `exhibits` has a
// picture for each case, already drawn on the server.

import { useState } from "react";
import { ActionBar, Split, Stage } from "@/components/lesson/ActivityParts";
import { CASE_CHECKS, caseScore } from "@/core/games/rules";
import type { CaseGame } from "@/core/games/types";
import { shuffleFor } from "@/core/lesson/shuffle";
import type { Exhibit } from "./exhibits";
import { TurnLabel, type PlayProps } from "./parts";

export default function CasePlay({ game, seed, onDone, exhibits }: PlayProps<CaseGame> & { exhibits?: Exhibit[] }) {
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState<string[][]>(() => game.cases.map(() => []));
  const [verdicts, setVerdicts] = useState<number[]>([]);

  const c = game.cases[index];
  const exhibit = exhibits?.[index];
  const checks = shuffleFor(c.checks, c.post, seed);
  const left = CASE_CHECKS - opened.flat().length;
  const verdict = verdicts[index];
  const decided = verdict !== undefined;
  const last = index === game.cases.length - 1;

  function open(label: string) {
    if (left > 0 && !decided) setOpened(opened.map((o, i) => (i === index ? [...o, label] : o)));
  }
  function next() {
    if (!last) return setIndex(index + 1);
    onDone({
      score: caseScore(game, verdicts, opened.map((o) => o.length)),
      recapTitle: "Case files",
      recap: game.cases.map((f, i) => ({ ok: verdicts[i] === f.answer, text: `Case ${i + 1}: ${f.verdicts[f.answer]}`, note: f.why })),
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <p className="font-medium text-muted">
          Case {index + 1} of {game.cases.length}
        </p>
        <p className="flex items-center gap-3 font-semibold" role="status">
          {left} check{left === 1 ? "" : "s"} left
          <span className="flex gap-1" aria-hidden>
            {Array.from({ length: CASE_CHECKS }, (_, i) => (
              <span key={i} className={`h-2.5 w-2.5 rounded-full ${i < left ? "bg-primary" : "bg-fill-strong"}`} />
            ))}
          </span>
        </p>
      </div>
      <Split>
        {/* On a phone the picture is as wide as the panel, so it starts below the Listen button. */}
        <Stage key={index} listen className={exhibit ? "pt-16 lg:pt-8" : ""}>
          {exhibit ? (
            <div className="animate-pop flex w-full justify-center">
              {exhibit.show}
            </div>
          ) : (
            <TurnLabel>Case {index + 1}</TurnLabel>
          )}
          <p data-read className={`max-w-md leading-snug font-semibold tracking-[-0.01em] text-balance ${exhibit ? "text-xl" : "text-2xl"}`}>{exhibit?.say ?? c.post}</p>
        </Stage>
        <div className="flex flex-col gap-5">
          <div>
            <h2 className="text-lg">Look into it</h2>
            <ul className="mt-3 space-y-2.5">
              {checks.map((k) =>
                opened[index].includes(k.label) ? (
                  <li key={k.label} className="animate-pop rounded-2xl bg-surface px-5 py-3 ring-1 ring-line">
                    <p data-read className="text-sm text-muted">{k.label}</p>
                    <p data-read className="font-semibold">{k.finding}</p>
                  </li>
                ) : (
                  <li key={k.label}>
                    <button onClick={() => open(k.label)} disabled={left === 0 || decided} className={`option w-full px-5 py-3 text-left font-medium ${left === 0 || decided ? "option--rest" : ""}`}>
                      <span data-read>{k.label}</span>
                    </button>
                  </li>
                ),
              )}
            </ul>
          </div>
          <div>
            <h2 data-read className="text-lg">Your verdict</h2>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {c.verdicts.map((v, i) => (
                <button
                  key={v}
                  onClick={() => setVerdicts([...verdicts, i])}
                  disabled={decided}
                  className={`option px-3 py-4 text-lg font-semibold ${decided ? (i === c.answer ? "option--right" : i === verdict ? "option--wrong" : "option--rest") : ""}`}
                >
                  <span data-read>{v}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Split>
      {decided && (
        <ActionBar right={verdict === c.answer} headline={verdict === c.answer ? "Case closed. You got it." : `The answer: ${c.verdicts[c.answer].toLowerCase()}.`} button={last ? "See your score" : "Next case"} onNext={next}>
          {c.why}
        </ActionBar>
      )}
    </div>
  );
}
