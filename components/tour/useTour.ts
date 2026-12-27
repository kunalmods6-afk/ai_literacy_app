"use client";

// Is the student taking the one-hour tour right now? Yes when they're on one of its pages and the
// address ends in "?tour". Null everywhere else.

import { usePathname, useSearchParams } from "next/navigation";
import { TOUR, stopAt, tourHref } from "@/core/course/tour";

export function useTour() {
  const path = usePathname() ?? "";
  const index = useSearchParams().has("tour") ? stopAt(path) : -1;
  if (index < 0) return null;
  const next = TOUR.at(index + 1);
  return {
    index,
    stop: TOUR[index],
    next: next ? { href: tourHref(next), label: `Next: ${next.question}` } : { href: "/tour", label: "Finish the tour" },
  };
}
