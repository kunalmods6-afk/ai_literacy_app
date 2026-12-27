// One module drawn as a neuron: its drawing in the middle and a ring with a piece for each lesson.
// Pale = not started, brighter = started, solid = every lesson done, gold check = module check
// passed. `fresh` is the lesson just finished: its piece draws itself in.

import ModuleArt, { unitOfModule } from "@/components/art/ModuleArt";
import type { Neuron as N } from "@/core/course/network";

const GAP = 16; // degrees between ring pieces

export default function Neuron({ neuron, fresh, className = "" }: { neuron: N; fresh?: number; className?: string }) {
  const slice = 360 / neuron.total;
  return (
    <span data-unit={unitOfModule(neuron.number)} className={`neuron neuron--${neuron.state} relative inline-grid shrink-0 place-items-center ${className}`} aria-hidden>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <circle cx="50" cy="50" r="50" className="neuron-back" />
        <circle cx="50" cy="50" r="36" className="neuron-disc" />
        {neuron.lessons.map((done, i) => (
          <circle
            key={i}
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            pathLength={360}
            strokeDasharray={`${slice - GAP} 360`}
            transform={`rotate(${-90 + GAP / 2 + i * slice} 50 50)`}
            className={`neuron-ring ${done ? "neuron-ring--done" : ""} ${done && i === fresh ? "neuron-ring--fresh" : ""}`}
            style={{ ["--arc" as string]: slice - GAP }}
          />
        ))}
      </svg>
      <ModuleArt name={neuron.number} className="relative h-[42%] w-[42%]" />
      {neuron.passed && (
        <svg viewBox="0 0 24 24" className="absolute -right-[4%] -bottom-[4%] h-[36%] w-[36%]">
          <circle cx="12" cy="12" r="11" fill="var(--accent)" stroke="var(--surface)" strokeWidth="2" />
          <path d="M7 12.5 L10.5 16 L17 8.5" fill="none" stroke="#2b1f00" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}
