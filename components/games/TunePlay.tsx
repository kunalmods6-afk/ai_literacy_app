"use client";

// "Set the dial": each dot is one thing the AI scored. Slide the line, run the day, and see which
// dots were really bad.

import { useState } from "react";
import { ActionBar } from "@/components/lesson/ActivityParts";
import Listen from "@/components/lesson/Listen";
import { seededRandom, shuffleFor } from "@/core/lesson/shuffle";
import { TARGET, bestLine, tuneCost, tuneItems, tuneScore, type TuneItem } from "@/core/games/rules";
import type { TuneGame } from "@/core/games/types";
import { Meter, TurnLabel, type GameResult, type PlayProps } from "./parts";

/** Matches the slider: its handle stops 12px from each end. */
const at = (score: number) => `calc(12px + (100% - 24px) * ${score / 100})`;

/** Stacks dots with nearly the same score on top of each other. */
function place(items: TuneItem[]) {
  const height = new Map<number, number>();
  return items.map((item) => {
    const column = Math.round(item.score / 4) * 4;
    const level = height.get(column) ?? 0;
    height.set(column, level + 1);
    return { item, column, level };
  });
}

export default function TunePlay({ game, seed, onDone }: PlayProps<TuneGame>) {
  const [dayIndex, setDayIndex] = useState(0);
  const [line, setLine] = useState(50);
  const [ran, setRan] = useState(false);
  const [scores, setScores] = useState<number[]>([]);
  const [log, setLog] = useState<GameResult["recap"]>([]);

  const day = game.days[dayIndex];
  // Shuffled so the bad ones don't always sit at the bottom of a stack.
  const items = shuffleFor(tuneItems(day, seededRandom(seed + dayIndex * 7919)), day.text, seed);
  const result = tuneCost(game, items, line);
  const score = tuneScore(game, items, line);
  const best = bestLine(game, items).line;
  const last = dayIndex === game.days.length - 1;
  const average = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

  function run() {
    setRan(true);
    setScores([...scores, score]);
    setLog([...log, { ok: score >= TARGET.tune, text: `Day ${dayIndex + 1}: ${score} points`, note: `Your line: ${line}. Best line: about ${best}.` }]);
  }
  function next() {
    if (last) return onDone({ score: average, recapTitle: "Day by day", recap: log });
    setRan(false);
    setDayIndex(dayIndex + 1);
  }

  return (
    <div className="lesson-wide space-y-5">
      <div key={dayIndex} data-read-area className="unit-panel rounded-3xl px-6 py-6 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <TurnLabel>Day {dayIndex + 1} of 5</TurnLabel>
          <Listen to="news" className="order-last" />
          <p className="ml-auto text-sm text-muted">
            Average so far: <span className="font-semibold text-ink tabular-nums">{scores.length ? average : "none yet"}</span> · Goal: {TARGET.tune}
          </p>
        </div>
        <p data-read className="mt-4 max-w-3xl text-xl leading-snug font-semibold tracking-[-0.01em] sm:text-2xl">{day.text}</p>
      </div>

      <section className="rounded-3xl bg-surface p-5 sm:p-7" aria-label="The AI's scores">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm text-muted">
          <p>Each dot is one of today&apos;s 30 checks.</p>
          {ran && (
            <p className="flex gap-4 font-medium text-ink">
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-warn" aria-hidden /> {game.bad}</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-success" aria-hidden /> {game.good}</span>
            </p>
          )}
        </div>
        <div className="relative mt-4 h-40 overflow-hidden sm:h-44" aria-hidden>
          <div className="absolute inset-y-0 right-0 rounded-r-xl bg-fill" style={{ left: at(line) }} />
          {place(items).map(({ item, column, level }, i) => (
            <span
              key={i}
              className={`absolute h-3.5 w-3.5 -translate-x-1/2 ${ran ? (item.bad ? "rounded-sm bg-warn" : "rounded-full bg-success") : "rounded-full bg-muted/60"}`}
              style={{ left: at(column), bottom: level * 17 + 4 }}
            />
          ))}
          <div className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-primary" style={{ left: at(line) }} />
          {ran && best !== line && <div className="absolute inset-y-0 border-l-2 border-dashed border-ink/50" style={{ left: at(best) }} />}
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={line}
          disabled={ran}
          onChange={(e) => setLine(Number(e.target.value))}
          aria-label="Alarm line"
          aria-valuetext={`Alarm at ${line} or higher. ${items.filter((i) => i.score >= line).length} of 30 set it off.`}
          className="range mt-1 w-full"
        />
        <div className="mt-1 flex flex-wrap justify-between gap-x-4 text-sm text-muted">
          <span>0, looks fine</span>
          <span className="order-first w-full text-center font-semibold text-ink sm:order-none sm:w-auto">
            Alarm at {line} or higher: {items.filter((i) => i.score >= line).length} of 30
          </span>
          <span>100, looks bad</span>
        </div>
      </section>

      {ran ? (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Meter label="Today's score" value={score} />
            <Tally n={result.missed} label={`missed: ${game.missed}`} />
            <Tally n={result.falseAlarms} label={`false alarms: ${game.falseAlarm}`} />
          </div>
          <ActionBar
            right={score >= TARGET.tune}
            headline={score >= 90 ? "Nearly perfect line." : score >= TARGET.tune ? "Good line." : line > best ? "Too relaxed today." : "Too strict today."}
            button={last ? "See your score" : "Next day"}
            onNext={next}
          >
            {best === line ? "That was the best spot." : `The best line was about ${best} (the dashed line).`} {result.missed} missed, {result.falseAlarms} false alarm{result.falseAlarms === 1 ? "" : "s"}.
          </ActionBar>
        </>
      ) : (
        <div className="flex justify-end">
          <button onClick={run} className="btn-primary w-full px-8 py-3.5 text-lg sm:w-auto">
            Run the day
          </button>
        </div>
      )}
    </div>
  );
}

function Tally({ n, label }: { n: number; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 ring-1 ring-line">
      <span className={`text-3xl font-semibold tabular-nums ${n ? "text-warn" : "text-success"}`}>{n}</span>
      <span className="text-sm leading-snug text-muted">{label}</span>
    </div>
  );
}
