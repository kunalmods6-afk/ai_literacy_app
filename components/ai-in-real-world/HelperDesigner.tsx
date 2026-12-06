"use client";

import { useState } from "react";
import {
  DATA_OPTIONS,
  JOBS,
  PROBLEMS,
  RISK_OPTIONS,
  evaluateHelper,
  type HelperNote,
  type HelperReview,
  type JobId,
  type ProblemId,
} from "@/core/modules/ai-in-real-world/helper";

const MAX_DATA = 3;
type Stage = "problem" | "job" | "data" | "risks" | "review";
const STAGES: Stage[] = ["problem", "job", "data", "risks", "review"];

interface Props {
  onFinish: (stars: number) => void;
}

export default function HelperDesigner({ onFinish }: Props) {
  const [stage, setStage] = useState<Stage>("problem");
  const [problemId, setProblemId] = useState<ProblemId | null>(null);
  const [jobId, setJobId] = useState<JobId | null>(null);
  const [dataIds, setDataIds] = useState<string[]>([]);
  const [riskIds, setRiskIds] = useState<string[]>([]);

  const problem = PROBLEMS.find((p) => p.id === problemId);
  const job = JOBS.find((j) => j.id === jobId);
  const stageNumber = STAGES.indexOf(stage) + 1;

  function go(next: Stage) {
    window.scrollTo({ top: 0 });
    setStage(next);
  }

  function toggleData(id: string) {
    if (dataIds.includes(id)) setDataIds(dataIds.filter((d) => d !== id));
    else if (dataIds.length < MAX_DATA) setDataIds([...dataIds, id]);
  }

  function toggleRisk(id: string) {
    if (riskIds.includes(id)) return setRiskIds(riskIds.filter((r) => r !== id));
    // "Nothing could go wrong" can't be combined with real risks.
    if (id === "nothing") return setRiskIds(["nothing"]);
    setRiskIds([...riskIds.filter((r) => r !== "nothing"), id]);
  }

  if (stage === "review" && problemId && jobId) {
    const review = evaluateHelper({ problemId, jobId, dataIds, riskIds });
    return (
      <Review
        review={review}
        title={`${job?.label} helper for: ${problem?.title}`}
        onEdit={() => go("problem")}
        onFinish={() => onFinish(review.stars)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-extrabold tracking-wider text-primary uppercase">Design your AI helper: step {stageNumber} of 4</p>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {stage === "problem" && "Pick a school problem to solve"}
          {stage === "job" && "What should your AI do?"}
          {stage === "data" && "What data does it need to learn from?"}
          {stage === "risks" && "What could go wrong?"}
        </h1>
        <p className="text-lg text-muted">
          {stage === "problem" && "Your AI helper will try to fix one of these."}
          {stage === "job" && `Problem: ${problem?.title}. Pick one of the four AI jobs.`}
          {stage === "data" && `Pick up to ${MAX_DATA}. Only collect what it really needs.`}
          {stage === "risks" && "Pick everything you think could happen."}
        </p>
      </div>

      {stage === "problem" && (
        <ChoiceGrid
          items={PROBLEMS.map((p) => ({ id: p.id, emoji: p.emoji, label: p.title }))}
          selected={problemId ? [problemId] : []}
          onPick={(id) => setProblemId(id as ProblemId)}
        />
      )}
      {stage === "job" && (
        <ChoiceGrid
          items={JOBS.map((j) => ({ id: j.id, emoji: j.emoji, label: j.label, detail: j.detail }))}
          selected={jobId ? [jobId] : []}
          onPick={(id) => setJobId(id as JobId)}
        />
      )}
      {stage === "data" && (
        <ChoiceGrid
          items={DATA_OPTIONS.map((d) => ({ id: d.id, emoji: d.emoji, label: d.label }))}
          selected={dataIds}
          onPick={toggleData}
          multi
        />
      )}
      {stage === "risks" && (
        <ChoiceGrid
          items={RISK_OPTIONS.map((r) => ({ id: r.id, emoji: r.emoji, label: r.label }))}
          selected={riskIds}
          onPick={toggleRisk}
          multi
        />
      )}

      <div className="flex gap-3">
        {stage !== "problem" && (
          <button
            onClick={() => go(STAGES[STAGES.indexOf(stage) - 1])}
            className="btn-secondary rounded-2xl px-6 py-3.5 font-bold"
          >
            Back
          </button>
        )}
        <button
          onClick={() => go(STAGES[STAGES.indexOf(stage) + 1])}
          disabled={
            (stage === "problem" && !problemId) ||
            (stage === "job" && !jobId) ||
            (stage === "data" && dataIds.length === 0) ||
            (stage === "risks" && riskIds.length === 0)
          }
          className="btn-primary flex-1 rounded-2xl py-3.5 text-lg font-bold disabled:cursor-not-allowed disabled:opacity-40"
        >
          {stage === "risks" ? "See my AI helper" : "Next"}
        </button>
      </div>
    </div>
  );
}

function ChoiceGrid({
  items,
  selected,
  onPick,
  multi = false,
}: {
  items: { id: string; emoji: string; label: string; detail?: string }[];
  selected: string[];
  onPick: (id: string) => void;
  multi?: boolean;
}) {
  return (
    <div role="group" className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const on = selected.includes(item.id);
        return (
          <button
            key={item.id}
            onClick={() => onPick(item.id)}
            aria-pressed={on}
            className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-4 text-left transition ${
              on ? "border-primary bg-primary-soft" : "border-line bg-surface hover:border-primary"
            }`}
          >
            <span className="text-2xl" aria-hidden>
              {item.emoji}
            </span>
            <span className="flex-1">
              <span className="block font-bold">{item.label}</span>
              {item.detail && <span className="block text-sm text-muted">{item.detail}</span>}
            </span>
            <span
              aria-hidden
              className={`grid h-6 w-6 shrink-0 place-items-center border-2 text-sm font-bold ${multi ? "rounded-md" : "rounded-full"} ${
                on ? "border-primary bg-primary text-on-primary" : "border-line"
              }`}
            >
              {on ? "✓" : ""}
            </span>
          </button>
        );
      })}
    </div>
  );
}

const NOTE_STYLE: Record<HelperNote["kind"], { icon: string; className: string }> = {
  good: { icon: "✅", className: "border-success bg-success-soft" },
  tip: { icon: "💡", className: "border-line bg-surface" },
  warning: { icon: "⚠️", className: "border-warn bg-warn-soft" },
};

function Notes({ heading, notes }: { heading: string; notes: HelperNote[] }) {
  return (
    <section className="space-y-2">
      <h2 className="font-bold">{heading}</h2>
      <ul className="space-y-2">
        {notes.map((n) => (
          <li key={n.text} className={`flex gap-2 rounded-2xl border-2 p-3 ${NOTE_STYLE[n.kind].className}`}>
            <span aria-hidden>{NOTE_STYLE[n.kind].icon}</span>
            <span>{n.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Review({
  review,
  title,
  onEdit,
  onFinish,
}: {
  review: HelperReview;
  title: string;
  onEdit: () => void;
  onFinish: () => void;
}) {
  return (
    <div className="animate-pop space-y-6">
      <div className="rounded-3xl border-2 border-primary bg-primary-soft p-6">
        <p className="text-sm font-semibold text-primary">Your AI helper</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-3 text-2xl" role="img" aria-label={`${review.stars} out of 3 stars`}>
          {"⭐".repeat(review.stars)}
          <span className="opacity-30">{"⭐".repeat(3 - review.stars)}</span>
        </p>
        <p className="mt-1 text-muted">One star each for a good job choice, the right data, and planning for problems.</p>
      </div>

      <Notes heading="The job you picked" notes={[review.job]} />
      <Notes heading="The data you picked" notes={review.data} />
      <Notes heading="What could go wrong" notes={review.risks} />

      <div className="flex flex-col gap-3 sm:flex-row">
        <button onClick={onEdit} className="btn-secondary rounded-2xl px-6 py-3.5 font-bold">
          Change my design
        </button>
        <button onClick={onFinish} className="btn-primary flex-1 rounded-2xl py-3.5 text-lg font-bold">
          Finish lesson
        </button>
      </div>
    </div>
  );
}
