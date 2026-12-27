// Remembers which step a student was on in a lesson, in this browser only. It's never copied to an
// account, and it's wiped when a student signs out. Answers aren't saved, just the step number.

"use client";

import { useState } from "react";
import { parsePlaces, recordPlace } from "@/core/lesson/place";
import { PLACES_KEY } from "./localSaved";
import { localStore } from "./localStore";

const store = localStore(PLACES_KEY, parsePlaces);

export const usePlaces = store.use;

/** Where a student is in a lesson with this many reading steps. Opens where they stopped last time. */
export function useLessonPlace(lesson: string, steps: number) {
  const saved = Math.min(store.use()[lesson] ?? 0, steps);
  // Null until they move, so the saved step can fill in once the browser has read it.
  const [moved, setMoved] = useState<number | null>(null);
  const save = (step: number) => store.save(recordPlace(store.read(), lesson, step));
  return {
    /** The step they're on: 0, 1, 2 and so on, then `steps` for the activity. */
    at: moved ?? saved,
    /** True when the lesson opened partway through, until they move. */
    resumed: moved === null && saved > 0,
    go(step: number) {
      setMoved(step);
      save(step);
      window.scrollTo({ top: 0 });
    },
    finish() {
      setMoved(steps);
      save(0);
      window.scrollTo({ top: 0 });
    },
  };
}
