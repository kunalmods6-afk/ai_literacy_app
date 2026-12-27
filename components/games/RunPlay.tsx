"use client";

// "Run it": five turns of decisions. Each choice moves progress, trust and risk, and the risk
// decides whether something goes wrong that turn.

import { useState } from "react";
import { ActionBar, Split, Stage } from "@/components/lesson/ActivityParts";
import { seededRandom, shuffleFor } from "@/core/lesson/shuffle";
import { RUN_START, RUN_TURNS, TARGET, runTurn, type RunTurn } from "@/core/games/rules";
import type { RunChoice, RunGame } from "@/core/games/types";
import { Meter, TurnLabel, type GameResult, type PlayProps } from "./parts";

const HEADLINE = { careful: "Good thinking.", slow: "Safe, but slow.", fast: "Quick, and riskier.", reckless: "Big jump, big risk." };

export default function RunPlay({ game, seed, onDone }: PlayProps<RunGame>) {
  const [turn, setTurn] = useState(0);
  const [state, setState] = useState(RUN_START);
  const [picked, setPicked] = useState<{ choice: RunChoice; turn: RunTurn } | null>(null);
  const [log, setLog] = useState<GameResult["recap"]>([]);

  const event = shuffleFor(game.events, game.id, seed)[turn];
  const choices = shuffleFor(event.choices, event.text, seed);
  const last = turn === RUN_TURNS - 1;

  function choose(choice: RunChoice) {
    if (picked) return;
    const result = runTurn(state, choice.move, seededRandom(seed + turn * 7919));
    setPicked({ choice, turn: result });
    setState(result.after);
    setLog([...log, { ok: !result.trouble && choice.move !== "reckless", text: choice.text, note: result.trouble ? `Trouble: ${game.trouble[turn % game.trouble.length]}` : choice.result }]);
  }

  function next() {
    if (last) return onDone({ score: state.progress, recapTitle: "Your choices", recap: log });
    setPicked(null);
    setTurn(turn + 1);
  }

  const d = picked?.turn;
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <Meter label={game.progress} value={state.progress} goal={TARGET.run} delta={d && d.after.progress - d.before.progress} />
        <Meter label={game.trust} value={state.trust} tone="success" delta={d && d.after.trust - d.before.trust} />
        <Meter label="Risk of trouble" value={state.risk} suffix="%" tone="warn" lowIsGood delta={d && d.after.risk - d.before.risk} />
      </div>
      <Split>
        <Stage key={turn} listen>
          <TurnLabel>
            {game.turn} {turn + 1} of {RUN_TURNS}
          </TurnLabel>
          <p data-read className="max-w-md text-2xl leading-snug font-semibold tracking-[-0.01em]">{event.text}</p>
        </Stage>
        <div className="flex flex-col justify-center gap-3">
          <h2 data-read className="mb-1 text-lg">What do you do?</h2>
          {choices.map((c) => (
            <button
              key={c.text}
              onClick={() => choose(c)}
              disabled={!!picked}
              className={`option px-5 py-4 text-left text-lg font-medium ${picked ? (picked.choice === c ? "option--on" : "option--rest") : ""}`}
            >
              <span data-read>{c.text}</span>
            </button>
          ))}
        </div>
      </Split>
      {picked && (
        <ActionBar
          right={!picked.turn.trouble && picked.choice.move !== "reckless"}
          headline={picked.turn.trouble ? "Then trouble hits." : HEADLINE[picked.choice.move]}
          button={last ? "See your score" : `Next ${game.turn.toLowerCase()}`}
          onNext={next}
        >
          {picked.choice.result} {picked.turn.trouble && <strong className="font-semibold">{game.trouble[turn % game.trouble.length]}</strong>}
        </ActionBar>
      )}
    </div>
  );
}
