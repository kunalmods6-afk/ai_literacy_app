// How much of the one-hour tour a student has done, worked out from the lessons, game scores and
// lab challenges already saved in this browser. The tour itself saves nothing.

"use client";

import { useMemo } from "react";
import { tourStatus } from "@/core/course/tour";
import { MODULES } from "@/core/modules/registry";
import { useCourseProgress } from "./localCourseStore";
import { useGameScores } from "./localGameStore";
import { useLabProgress } from "./localLabStore";
import { useProgress } from "./localProgressStore";

export function useTourStatus() {
  const { progress: basics } = useProgress();
  const { progress: course } = useCourseProgress();
  const { scores: games } = useGameScores();
  const labs = useLabProgress();
  return useMemo(() => {
    // Module 1's lessons are saved under their names, the others under numbers like "2.2".
    const lessonDone = (id: string) => {
      const [m, l] = id.split(".").map(Number);
      return m === 1 ? Boolean(basics[MODULES[l - 1].id]?.completed) : id in course;
    };
    return tourStatus({ lessonDone, games, labs });
  }, [basics, course, games, labs]);
}
