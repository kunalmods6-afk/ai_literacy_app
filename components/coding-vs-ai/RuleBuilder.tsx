"use client";

import { useState } from "react";
import {
  ANIMALS,
  FEATURES,
  MAX_RULE_FEATURES,
  describeRule,
  runRule,
  type FeatureId,
  type Label,
  type RuleRun,
} from "@/core/modules/coding-vs-ai/rules";

const MIN_RUNS = 2;

interface Props {
  onDone: (bestScore: { correct: number; total: number }) => void;
}

export default function RuleBuilder({ onDone }: Props) {
  const [features, setFeatures] = useState<FeatureId[]>([]);
  const [then, setThen] = useState<Label>("cat");
  const [runs, setRuns] = useState<RuleRun[]>([]);

  const latest = runs[runs.length - 1];
  const best = runs.reduce<RuleRun | null>((b, r) => (!b || r.correct > b.correct ? r : b), null);

  function toggle(id: FeatureId) {
    if (features.includes(id)) setFeatures(features.filter((f) => f !== id));
    else if (features.length < MAX_RULE_FEATURES) setFeatures([...features, id]);
  }

  function run() {
    setRuns([...runs, runRule({ features, then })]);
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Be the programmer</h1>
        <p className="text-lg text-muted">
          Write a rule that sorts these 8 animals into cats and dogs. The computer can only check what&apos;s in
          the picture.
        </p>
      </div>

      <section className="space-y-4 rounded-3xl border-2 border-line bg-surface p-5 sm:p-6">
        <div>
          <h2 className="font-bold">1. IF the animal… (pick 1 or 2)</h2>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {FEATURES.map((f) => {
              const on = features.includes(f.id);
              return (
                <button
                  key={f.id}
                  onClick={() => toggle(f.id)}
                  aria-pressed={on}
                  className={`rounded-2xl border-2 px-3 py-3 font-bold transition ${
                    on ? "border-primary bg-primary-soft" : "border-line hover:border-primary"
                  }`}
                >
                  {f.text}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="font-bold">2. THEN it&apos;s a…</h2>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(["cat", "dog"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setThen(l)}
                aria-pressed={then === l}
                className={`rounded-2xl border-2 px-3 py-3 font-bold transition ${
                  then === l ? "border-primary bg-primary-soft" : "border-line hover:border-primary"
                }`}
              >
                <span aria-hidden>{l === "cat" ? "🐈 " : "🐕 "}</span>
                {l === "cat" ? "Cat" : "Dog"}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">Anything that doesn&apos;t match gets the other label.</p>
        </div>

        <div className="rounded-2xl bg-canvas p-4 font-mono text-sm sm:text-base" aria-live="polite">
          {features.length ? describeRule({ features, then }) : "Pick at least one feature to build your rule."}
        </div>

        <button
          onClick={run}
          disabled={features.length === 0}
          className="btn-primary w-full rounded-2xl py-3.5 text-lg font-bold disabled:cursor-not-allowed disabled:opacity-40"
        >
          Run my rule
        </button>
      </section>

      {latest && (
        <section key={runs.length} className="animate-pop space-y-4" aria-live="polite">
          <h2 className="text-2xl font-bold">
            Your rule sorted {latest.correct} of {latest.total} correctly
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {latest.results.map(({ animal, guess, correct }) => (
              <li
                key={animal.id}
                className={`rounded-2xl border-2 p-3 text-center ${
                  correct ? "border-success bg-success-soft" : "border-warn bg-warn-soft"
                }`}
              >
                <div className="text-3xl" aria-hidden>
                  {animal.emoji}
                </div>
                <p className="mt-1 font-bold leading-tight">{animal.name}</p>
                <p className={`mt-1 text-sm font-semibold ${correct ? "text-success" : "text-warn"}`}>
                  {correct ? "✅" : "❌"} Rule said {guess}
                </p>
              </li>
            ))}
          </ul>

          {latest.results.some((r) => !r.correct) && (
            <div className="rounded-3xl border-2 border-line bg-surface p-5">
              <p className="font-bold">Why your rule broke</p>
              <ul className="mt-2 space-y-2">
                {latest.results
                  .filter((r) => !r.correct)
                  .map(({ animal }) => (
                    <li key={animal.id}>
                      <strong>{animal.name}:</strong> {animal.fact}
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {runs.length < MIN_RUNS ? (
            <p className="text-center font-semibold text-muted">Change your rule and try to beat {latest.correct}/8.</p>
          ) : (
            <div className="space-y-4 rounded-3xl border-2 border-primary bg-primary-soft p-5">
              <p className="text-lg font-bold">
                Your best: {best?.correct}/8. Notice something? No rule gets all 8.
              </p>
              <p>
                Every rule breaks on some animal, and real photos are even messier than this. That&apos;s why
                computer scientists stopped writing rules for this and started training AI with examples instead.
              </p>
              <button
                onClick={() => best && onDone({ correct: best.correct, total: best.total })}
                className="btn-primary w-full rounded-2xl py-3.5 text-lg font-bold"
              >
                Finish lesson
              </button>
            </div>
          )}
        </section>
      )}

      <p className="sr-only">There are {ANIMALS.length} animals to sort.</p>
    </div>
  );
}
