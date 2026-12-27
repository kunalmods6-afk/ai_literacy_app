"use client";

// "2 of 3 done" on each lab card, from what's saved in this browser.

import type { LabId } from "@/core/lab/labs";
import { useLabProgress } from "@/services/progress/localLabStore";

export default function LabCount({ lab, of }: { lab: LabId; of: number }) {
  const done = useLabProgress()[lab]?.length ?? 0;
  return <span className={done === of ? "font-semibold text-success" : ""}>{done === of ? "All done" : done > 0 ? `${done} of ${of} done` : `${of} things to try`}</span>;
}
