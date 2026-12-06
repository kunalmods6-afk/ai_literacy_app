"use client";

import { useMemo, useState } from "react";
import { shuffleFor } from "@/core/lesson/shuffle";
import { useShuffleSeed } from "@/components/lesson/useShuffleSeed";
import {
  DECISIONS,
  SCENARIOS,
  decisionLabel,
  gradeScenario,
  type Decision,
  type ScenarioResult,
} from "@/core/modules/pros-vs-cons/scenarios";

interface Props {
  onDone: (results: ScenarioResult[]) => void;
}

export default function ScenarioGame({ onDone }: Props) {
  const [index, setIndex] = useState(0);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [reasonId, setReasonId] = useState<string | null>(null);
  const [results, setResults] = useState<ScenarioResult[]>([]);

  const scenario = SCENARIOS[index];
  const result = results[index];
  // Reasons appear in a random order so the best one isn't always first.
  // The decisions (yes / human checks / no) stay in order because they're a scale.
  const seed = useShuffleSeed();
  const reasons = useMemo(() => shuffleFor(scenario.reasons, scenario.id, seed), [scenario, seed]);
  const isLast = index === SCENARIOS.length - 1;

  function pickReason(id: string) {
    if (!decision || result) return;
    setReasonId(id);
    setResults([...results, gradeScenario(scenario, decision, id)]);
  }

  function next() {
    if (isLast) return onDone(results);
    setIndex(index + 1);
    setDecision(null);
    setReasonId(null);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span className="text-primary">Should AI do this?</span>
          <span className="text-muted">
            {index + 1} / {SCENARIOS.length}
          </span>
        </div>
        <div className="flex gap-1.5" aria-hidden>
          {SCENARIOS.map((s, i) => {
            const r = results[i];
            const color = !r ? "bg-line" : r.decisionCorrect ? "bg-success" : "bg-warn";
            return (
              <div
                key={s.id}
                className={`h-2.5 flex-1 rounded-full ${color} ${i === index ? "ring-2 ring-primary ring-offset-2 ring-offset-canvas" : ""}`}
              />
            );
          })}
        </div>
      </div>

      <div
        key={scenario.id}
        className="animate-pop rounded-3xl border-2 border-line bg-surface px-6 py-8 text-center shadow-[0_6px_0_var(--line)]"
      >
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-primary-soft text-5xl" aria-hidden>
          {scenario.emoji}
        </div>
        <p className="mt-4 text-muted">Should AI…</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">{scenario.task}</h1>
      </div>

      <fieldset className="space-y-3" disabled={!!result}>
        <legend className="mb-3 font-bold">1. Your decision</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {DECISIONS.map((d) => {
            const picked = decision === d.id;
            const isAnswer = result && result.answer === d.id;
            const wrongPick = result && picked && !result.decisionCorrect;
            return (
              <button
                key={d.id}
                onClick={() => setDecision(d.id)}
                aria-pressed={picked}
                className={`rounded-2xl border-2 px-3 py-4 text-center font-bold transition ${
                  isAnswer
                    ? "border-success bg-success-soft"
                    : wrongPick
                      ? "border-warn bg-warn-soft"
                      : picked
                        ? "border-primary bg-primary-soft"
                        : "border-line bg-surface hover:border-primary"
                }`}
              >
                <span className="block text-2xl" aria-hidden>
                  {d.emoji}
                </span>
                {d.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {decision && (
        <fieldset className="animate-pop space-y-3" disabled={!!result}>
          <legend className="mb-3 font-bold">2. What&apos;s the best reason?</legend>
          <div className="grid gap-3">
            {reasons.map((r) => {
              const wrongPick = result && r.id === reasonId && !r.best;
              const isBest = result && r.best;
              return (
                <button
                  key={r.id}
                  onClick={() => pickReason(r.id)}
                  className={`rounded-2xl border-2 px-4 py-3 text-left font-medium transition ${
                    isBest
                      ? "border-success bg-success-soft"
                      : wrongPick
                        ? "border-warn bg-warn-soft"
                        : result
                          ? "border-line opacity-60"
                          : "border-line bg-surface hover:border-primary"
                  }`}
                >
                  {isBest && <span aria-hidden>✅ </span>}
                  {wrongPick && <span aria-hidden>🤔 </span>}
                  {r.text}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {result && (
        <div
          role="status"
          className={`animate-pop rounded-3xl border-2 p-6 ${
            result.decisionCorrect ? "border-success bg-success-soft" : "border-warn bg-warn-soft"
          }`}
        >
          <p className={`text-lg font-bold ${result.decisionCorrect ? "text-success" : "text-warn"}`}>
            <span aria-hidden>{result.decisionCorrect ? "✅ " : "🤔 "}</span>
            {result.decisionCorrect
              ? `Yes! "${decisionLabel(result.answer)}" is the best call.`
              : `The best call is "${decisionLabel(result.answer)}".`}
          </p>
          <p className="mt-2">{result.explanation}</p>
          <p className="mt-2 text-muted">
            {result.reasonCorrect ? "And you picked the best reason too." : `Best reason: ${result.bestReason.text}`}
          </p>
          <button onClick={next} autoFocus className="btn-primary mt-5 w-full rounded-2xl py-3.5 text-lg font-bold">
            {isLast ? "See my results" : "Next scenario"}
          </button>
        </div>
      )}
    </div>
  );
}
