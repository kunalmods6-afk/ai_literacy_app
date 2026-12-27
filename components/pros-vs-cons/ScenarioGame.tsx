"use client";

import { useMemo, useState } from "react";
import { shuffleFor } from "@/core/lesson/shuffle";
import { ActionBar, RoundHeader, Split, Stage } from "@/components/lesson/ActivityParts";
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
      <RoundHeader index={index} results={SCENARIOS.map((_, i) => results[i]?.decisionCorrect)} />
      <Split>
        <Stage key={scenario.id} emoji={scenario.emoji} listen className="animate-pop">
          <div data-read>
            <p className="text-muted">Should AI…</p>
            <h2 className="mt-1 text-2xl sm:text-3xl"> {scenario.task}</h2>
          </div>
        </Stage>

        <div className="space-y-6">
          <fieldset disabled={!!result}>
            <legend className="mb-3 text-lg font-semibold">1. Your decision</legend>
            <div className="grid grid-cols-3 gap-2.5">
              {DECISIONS.map((d) => {
                const picked = decision === d.id;
                const state = !result ? (picked ? "option--on" : "") : result.answer === d.id ? "option--right" : picked ? "option--wrong" : "option--rest";
                return (
                  <button key={d.id} onClick={() => setDecision(d.id)} aria-pressed={picked} className={`option px-2 py-4 text-center leading-snug font-medium ${state}`}>
                    <span className="mb-1 block text-2xl" aria-hidden>
                      {d.emoji}
                    </span>
                    <span data-read>{d.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {decision && (
            <fieldset className="animate-pop" disabled={!!result}>
              <legend className="mb-3 text-lg font-semibold">2. What&apos;s the best reason?</legend>
              <div className="grid gap-2.5">
                {reasons.map((r) => {
                  const state = !result ? "" : r.best ? "option--right" : r.id === reasonId ? "option--wrong" : "option--rest";
                  return (
                    <button key={r.id} onClick={() => pickReason(r.id)} className={`option px-4 py-3.5 text-left leading-snug ${state}`}>
                      <span data-read>{r.text}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}
        </div>
      </Split>

      {result && (
        <ActionBar
          right={result.decisionCorrect}
          headline={result.decisionCorrect ? `Yes! "${decisionLabel(result.answer)}" is the best call.` : `The best call is "${decisionLabel(result.answer)}".`}
          button={isLast ? "See my results" : "Next"}
          onNext={next}
        >
          <p data-read>{result.explanation}</p>
          <p data-read className="mt-1.5 text-muted">{result.reasonCorrect ? "And you picked the best reason too." : `Best reason: ${result.bestReason.text}`}</p>
        </ActionBar>
      )}
    </div>
  );
}
