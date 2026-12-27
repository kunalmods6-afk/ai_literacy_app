"use client";

// The reusable activity games for course lessons: sort, match, multiple-choice rounds (predict),
// spot the mistake, scenarios, and build. Scoring rules live in core/course/grading.ts.

import { useMemo, useState, type ReactNode } from "react";
import type {
  BuildActivity,
  ChoiceRound,
  MatchActivity,
  ScenarioActivity,
  SortActivity,
  SpotActivity,
} from "@/core/course/types";
import {
  buildScore,
  isRightOption,
  scoreBuild,
  scoreMatch,
  scoreScenario,
  scoreSort,
  scoreSpot,
  type Score,
} from "@/core/course/grading";
import { gradeCheck } from "@/core/lesson/grading";
import { shuffleAnswers, shuffleFor } from "@/core/lesson/shuffle";
import { ActionBar, RoundHeader, Split, Stage } from "@/components/lesson/ActivityParts";
import { CheckOptions, ResultText } from "@/components/lesson/CheckOptions";
import { Hint } from "@/components/lesson/LessonStepView";
import { useStepPicture } from "@/components/lesson/StepExtras";
import { useShuffleSeed } from "@/components/lesson/useShuffleSeed";

export type OnDone = (score: Score) => void;

// ---------- Shared pieces ----------

export function Prompt({ children }: { children: ReactNode }) {
  return <p className="-mt-4 max-w-3xl text-muted">{children}</p>;
}

const nextLabel = (last: boolean) => (last ? "See my score" : "Next");

const choiceButton =
  "option flex w-full items-center gap-3 px-5 py-4 text-left text-[1.0625rem] leading-snug font-medium";
const choiceIdle = "";

function useRoundState<T>(count: number) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(T | undefined)[]>(() => Array(count).fill(undefined));
  const answer = answers[index];
  function setAnswer(v: T) {
    setAnswers((a) => a.map((x, i) => (i === index ? v : x)));
  }
  function next(onLast: () => void) {
    if (index === count - 1) return onLast();
    setIndex(index + 1);
    window.scrollTo({ top: 0 });
  }
  return { index, answers, answer, setAnswer, next, isLast: index === count - 1 };
}

// ---------- SORT ----------

export function SortGame({ activity, onDone }: { activity: SortActivity; onDone: OnDone }) {
  const seed = useShuffleSeed();
  const items = useMemo(() => shuffleFor(activity.items, activity.prompt, seed), [activity, seed]);
  const s = useRoundState<string>(items.length);
  const item = items[s.index];
  const results = s.answers.map((a, i) => (a === undefined ? undefined : a === items[i].bin));
  const rightBin = activity.bins.find((b) => b.id === item.bin)!;

  function finish() {
    const answers: Record<string, string> = {};
    items.forEach((it, i) => (answers[it.id] = s.answers[i] ?? ""));
    onDone(scoreSort(activity, answers));
  }

  return (
    <div className="space-y-6">
      <Prompt>{activity.prompt}</Prompt>
      <RoundHeader index={s.index} results={results} />
      <Split>
        <Stage key={item.id} emoji={item.emoji} listen className="animate-pop">
          <p data-read className="text-2xl leading-tight font-semibold sm:text-[1.75rem]">{item.text}</p>
        </Stage>
        <div className="grid gap-3">
          {activity.bins.map((b) => {
            const picked = s.answer === b.id;
            const state = s.answer === undefined ? choiceIdle : b.id === item.bin ? "option--right" : picked ? "option--wrong" : "option--rest";
            return (
              <button key={b.id} disabled={s.answer !== undefined} onClick={() => s.setAnswer(b.id)} className={`${choiceButton} gap-4 text-lg ${state}`}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-fill text-2xl" aria-hidden>
                  {b.emoji}
                </span>
                <span data-read>{b.label}</span>
              </button>
            );
          })}
        </div>
      </Split>
      {s.answer !== undefined && (
        <ActionBar right={s.answer === item.bin} button={nextLabel(s.isLast)} onNext={() => s.next(finish)}>
          {s.answer !== item.bin && <strong>Best fit: {rightBin.label}. </strong>}
          {item.why}
        </ActionBar>
      )}
    </div>
  );
}

// ---------- MATCH ----------

export function MatchGame({ activity, onDone }: { activity: MatchActivity; onDone: OnDone }) {
  const seed = useShuffleSeed();
  const pairs = useMemo(() => shuffleFor(activity.pairs, activity.prompt, seed), [activity, seed]);
  const rights = useMemo(() => shuffleFor(activity.pairs, `${activity.prompt}#right`, seed), [activity, seed]);
  const s = useRoundState<string>(pairs.length);
  const pair = pairs[s.index];
  const results = s.answers.map((a, i) => (a === undefined ? undefined : a === pairs[i].id));

  function finish() {
    const answers: Record<string, string> = {};
    pairs.forEach((p, i) => (answers[p.id] = s.answers[i] ?? ""));
    onDone(scoreMatch(activity, answers));
  }

  return (
    <div className="space-y-6">
      <Prompt>{activity.prompt}</Prompt>
      <RoundHeader index={s.index} results={results} />
      <Split>
        <Stage key={pair.id} emoji={pair.emoji} listen className="animate-pop">
          <p data-read className="text-2xl leading-tight font-semibold">{pair.left}</p>
        </Stage>
        <div className="grid gap-3">
          {rights.map((r) => {
            const picked = s.answer === r.id;
            const state = s.answer === undefined ? choiceIdle : r.id === pair.id ? "option--right" : picked ? "option--wrong" : "option--rest";
            return (
              <button key={r.id} disabled={s.answer !== undefined} onClick={() => s.setAnswer(r.id)} className={`${choiceButton} ${state}`}>
                <span data-read>{r.right}</span>
              </button>
            );
          })}
        </div>
      </Split>
      {s.answer !== undefined && (
        <ActionBar right={s.answer === pair.id} button={nextLabel(s.isLast)} onNext={() => s.next(finish)}>
          {s.answer !== pair.id && <strong>Match: {pair.right}. </strong>}
          {pair.why}
        </ActionBar>
      )}
    </div>
  );
}

// ---------- Multiple-choice rounds (PREDICT, and the questions after a simulator) ----------

/** `onDone` also gets the ids of the questions answered wrong. */
export function RoundsGame({ rounds, prompt, onDone }: { rounds: ChoiceRound[]; prompt: ReactNode; onDone: (score: Score, missed: string[]) => void }) {
  const s = useRoundState<string>(rounds.length);
  const r = rounds[s.index];
  const picture = useStepPicture(r.picture);
  const results = s.answers.map((a, i) => (a === undefined ? undefined : isRightOption(rounds[i], a)));
  const feedback = s.answer === undefined ? null : gradeCheck(r.check, s.answer);

  function finish() {
    const missed = rounds.filter((rd, i) => !isRightOption(rd, s.answers[i] ?? "")).map((rd) => rd.id);
    onDone({ correct: rounds.length - missed.length, total: rounds.length }, missed);
  }

  return (
    <div className="space-y-6">
      <Prompt>{prompt}</Prompt>
      <RoundHeader index={s.index} results={results} />
      <Split key={r.id} className="animate-pop">
        <Stage emoji={r.emoji} listen>
          <p data-read className="max-w-md text-xl leading-snug font-medium">
            {r.setup}
          </p>
          {picture && <div className="fig-still w-full text-left">{picture}</div>}
        </Stage>
        <div className="self-center">
          <h2 data-read className="text-xl">
            {r.check.question}
          </h2>
          <CheckOptions check={r.check} pickedId={s.answer ?? null} result={feedback} onPick={(id) => s.answer === undefined && s.setAnswer(id)} />
          {!feedback && r.check.hint && <Hint text={r.check.hint} />}
        </div>
      </Split>
      {feedback && (
        <ActionBar right={feedback.correct} button={nextLabel(s.isLast)} onNext={() => s.next(finish)}>
          <ResultText result={feedback} />
        </ActionBar>
      )}
    </div>
  );
}

// ---------- SPOT ----------

export function SpotGame({ activity, onDone }: { activity: SpotActivity; onDone: OnDone }) {
  const s = useRoundState<number>(activity.rounds.length);
  const r = activity.rounds[s.index];
  const results = s.answers.map((a, i) => (a === undefined ? undefined : activity.rounds[i].parts[a]?.wrong === true));

  function finish() {
    const answers: Record<string, number> = {};
    activity.rounds.forEach((rd, i) => (answers[rd.id] = s.answers[i] ?? -1));
    onDone(scoreSpot(activity, answers));
  }

  const right = s.answer !== undefined && r.parts[s.answer]?.wrong === true;
  return (
    <div className="space-y-6">
      <Prompt>{activity.prompt}</Prompt>
      <RoundHeader index={s.index} results={results} />
      <Split key={r.id} className="animate-pop">
        <Stage emoji={r.emoji} listen>
          <p data-read className="max-w-md text-xl leading-snug font-medium">
            {r.title}
          </p>
        </Stage>
        <div className="self-center">
          <h2 data-read className="text-xl">
            Tap the part that&apos;s wrong
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5 text-lg">
            {r.parts.map((p, i) => {
              const state =
                s.answer === undefined ? "" : p.wrong ? "option--right" : s.answer === i ? "option--wrong" : "option--rest";
              return (
                <button key={i} disabled={s.answer !== undefined} onClick={() => s.setAnswer(i)} className={`option px-4 py-3 text-left font-medium ${state}`}>
                  <span data-read>{p.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Split>
      {s.answer !== undefined && (
        <ActionBar right={right} button={nextLabel(s.isLast)} onNext={() => s.next(finish)}>
          {!right && <strong>The mistake: &ldquo;{r.parts.find((p) => p.wrong)?.text}&rdquo; </strong>}
          {r.explain}
        </ActionBar>
      )}
    </div>
  );
}

// ---------- SCENARIO ----------

export function ScenarioGame({ activity, onDone }: { activity: ScenarioActivity; onDone: OnDone }) {
  const seed = useShuffleSeed();
  const s = useRoundState<string>(activity.scenes.length);
  const sc = activity.scenes[s.index];
  const choices = useMemo(() => shuffleAnswers(sc.question, sc.choices, seed), [sc, seed]);
  const results = s.answers.map((a, i) => (a === undefined ? undefined : activity.scenes[i].choices.some((c) => c.id === a && c.best)));
  const picked = sc.choices.find((c) => c.id === s.answer);
  const best = sc.choices.find((c) => c.best)!;

  function finish() {
    const answers: Record<string, string> = {};
    activity.scenes.forEach((x, i) => (answers[x.id] = s.answers[i] ?? ""));
    onDone(scoreScenario(activity, answers));
  }

  return (
    <div className="space-y-6">
      <Prompt>{activity.prompt}</Prompt>
      <RoundHeader index={s.index} results={results} />
      <Split key={sc.id} className="animate-pop">
        <Stage emoji={sc.emoji} listen>
          <p data-read className="max-w-md text-xl leading-snug font-medium">
            {sc.story}
          </p>
        </Stage>
        <div className="self-center">
          <h2 data-read className="text-xl">
            {sc.question}
          </h2>
          <div className="mt-4 grid gap-3">
            {choices.map((c) => {
              const state = s.answer === undefined ? choiceIdle : c.best ? "option--right" : c.id === s.answer ? "option--wrong" : "option--rest";
              return (
                <button key={c.id} disabled={s.answer !== undefined} onClick={() => s.setAnswer(c.id)} className={`${choiceButton} ${state}`}>
                  <span data-read>{c.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Split>
      {picked && (
        <ActionBar right={picked.best} button={nextLabel(s.isLast)} onNext={() => s.next(finish)}>
          <p data-read>{picked.outcome}</p>
          {!picked.best && (
            <p data-read className="mt-1.5 text-muted">
              <strong className="text-ink">Best choice:</strong> {best.text}. {best.outcome}
            </p>
          )}
        </ActionBar>
      )}
    </div>
  );
}

// ---------- BUILD ----------

export function BuildGame({ activity, onDone }: { activity: BuildActivity; onDone: OnDone }) {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const allPicked = activity.slots.every((sl) => picks[sl.id]);
  const report = scoreBuild(activity, picks);
  const levelText = {
    strong: "Strong design! Your choices protect people and would really work.",
    good: "Good start. A few choices could be more careful. Read the notes below.",
    rethink: "This design needs another look. Read the notes, then try again.",
  }[report.level];

  if (submitted) {
    return (
      <div className="lesson-wide animate-pop space-y-5">
        <div className="unit-panel rounded-3xl p-7">
          <p className="text-sm font-medium text-muted">Report card</p>
          <h2 className="mt-1 text-2xl">{activity.title}</h2>
          <p className="mt-2 text-lg">{levelText}</p>
        </div>
        <ul className="grid gap-4 lg:grid-cols-2">
          {activity.slots.map((sl) => {
            const o = sl.options.find((x) => x.id === picks[sl.id])!;
            const best = sl.options.find((x) => x.points === 2)!;
            return (
              <li key={sl.id} className={`rounded-3xl p-5 ${o.points === 2 ? "bg-success-soft" : o.points === 1 ? "bg-surface" : "bg-warn-soft"}`}>
                <p className="text-sm font-medium text-muted">{sl.label}</p>
                <p className="font-bold">
                  <span aria-hidden>{o.emoji} </span>
                  {o.text} <span className="text-muted">({"★".repeat(o.points) || "no stars"})</span>
                </p>
                <p className="mt-1">{o.note}</p>
                {o.points < 2 && (
                  <p className="mt-1 text-muted">
                    <strong className="text-ink">Strongest choice:</strong> {best.text}. {best.note}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <button onClick={() => onDone(buildScore(report))} className="btn-primary mx-auto block w-full px-10 py-3.5 text-lg sm:w-auto">
          Finish
        </button>
      </div>
    );
  }

  const chosen = activity.slots.filter((sl) => picks[sl.id]).length;
  return (
    <div className="lesson-wide space-y-6">
      <Prompt>{activity.prompt}</Prompt>
      <div className="unit-panel rounded-3xl p-4 sm:p-6">
        <div className="flex items-baseline justify-between gap-4 px-1">
          <h2 className="text-xl">{activity.title}</h2>
          <p className="shrink-0 text-sm font-medium text-muted tabular-nums">
            {chosen} of {activity.slots.length} picked
          </p>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {activity.slots.map((sl, n) => (
            <div key={sl.id} role="group" aria-labelledby={`slot-${sl.id}`} className="rounded-3xl bg-surface p-5">
              <p id={`slot-${sl.id}`} className="font-semibold">
                {n + 1}. {sl.label}
              </p>
              <div className="mt-3 grid gap-2">
                {sl.options.map((o) => {
                  const on = picks[sl.id] === o.id;
                  return (
                    <button
                      key={o.id}
                      aria-pressed={on}
                      onClick={() => setPicks({ ...picks, [sl.id]: o.id })}
                      className={`option flex w-full items-center gap-3 px-4 py-3 text-left leading-snug ${on ? "option--on" : ""}`}
                    >
                      <span className="text-xl" aria-hidden>
                        {o.emoji}
                      </span>
                      <span>{o.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <button
        disabled={!allPicked}
        onClick={() => {
          setSubmitted(true);
          window.scrollTo({ top: 0 });
        }}
        className="btn-primary mx-auto block w-full px-10 py-3.5 text-lg sm:w-auto"
      >
        {allPicked ? "Get my report card" : "Pick one for each part"}
      </button>
    </div>
  );
}
