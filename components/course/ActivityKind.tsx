// What you do in a lesson, as a small icon and a few words: "Sort", "Simulator", "You decide".

import type { ReactNode } from "react";
import type { Activity } from "@/core/course/types";

export type Kind = Activity["kind"];

const KINDS: Record<Kind, { label: string; icon: ReactNode }> = {
  sort: { label: "Sort", icon: <path d="M4 13 H10 V20 H4 Z M14 13 H20 V20 H14 Z M12 3 V8 M12 8 L7 10.5 M12 8 L17 10.5" /> },
  match: { label: "Match", icon: <path d="M8 7 H16 M8 17 C12 17 12 12 16 12 M5 9 a2 2 0 1 0 0 -4 a2 2 0 0 0 0 4 M5 19 a2 2 0 1 0 0 -4 a2 2 0 0 0 0 4 M19 9 a2 2 0 1 0 0 -4 a2 2 0 0 0 0 4 M19 14 a2 2 0 1 0 0 -4 a2 2 0 0 0 0 4" /> },
  predict: { label: "Predict", icon: <path d="M4 18 L10 12 L13 15 L20 7 M15 7 H20 V12" /> },
  spot: { label: "Spot the mistake", icon: <path d="M10.5 17 a6.5 6.5 0 1 0 0 -13 a6.5 6.5 0 0 0 0 13 M15.5 15.5 L20 20 M8.5 8.5 L12.5 12.5 M12.5 8.5 L8.5 12.5" /> },
  scenario: { label: "You decide", icon: <path d="M12 21 V13 M12 13 L5 6 M12 13 L19 6 M5 11 V6 H10 M14 6 H19 V11" /> },
  build: { label: "Build", icon: <path d="M4 12 H11 V19 H4 Z M13 12 H20 V19 H13 Z M8.5 4 H15.5 V10 H8.5 Z" /> },
  sim: { label: "Simulator", icon: <path d="M4 7 H20 M4 17 H20 M9 9.5 a2.5 2.5 0 1 0 0 -5 a2.5 2.5 0 0 0 0 5 M15 19.5 a2.5 2.5 0 1 0 0 -5 a2.5 2.5 0 0 0 0 5" /> },
};

export default function ActivityKind({ kind, className = "" }: { kind: Kind; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap ${className}`}>
      <svg viewBox="0 0 24 24" className="h-[1.125em] w-[1.125em] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {KINDS[kind].icon}
      </svg>
      {KINDS[kind].label}
    </span>
  );
}
