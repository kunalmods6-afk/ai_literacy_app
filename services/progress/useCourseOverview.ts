// One hook that combines everything a student has saved in this browser (Module 1 lessons,
// course lessons and module checks, daily streak) into the big-picture numbers from
// core/course/overview.ts. Used by the home page, the badges page and the certificate.

"use client";

import { useMemo, useSyncExternalStore } from "react";
import { MODULES, type ModuleId } from "@/core/modules/registry";
import { badgesFor } from "@/core/course/badges";
import { checkToSuggest, courseStats, hasStarted, nextLesson, type CourseOutline } from "@/core/course/overview";
import { useCourseProgress } from "./localCourseStore";
import { useDaily } from "./localDailyStore";
import { useProgress } from "./localProgressStore";

const noop = () => () => {};

export function useCourseOverview(outline: CourseOutline) {
  const { progress: basicsMap } = useProgress();
  const { progress } = useCourseProgress();
  const { state: daily } = useDaily();
  // False during the server render and the first browser render, so screens can avoid flashing
  // "Start learning" before the saved progress has been read.
  const ready = useSyncExternalStore(noop, () => true, () => false);

  return useMemo(() => {
    const basics = new Set<ModuleId>(MODULES.filter((m) => basicsMap[m.id]?.completed).map((m) => m.id));
    const stats = courseStats(outline, basics, progress);
    return {
      ready,
      basics,
      progress,
      stats,
      started: hasStarted(basics, progress),
      next: nextLesson(outline, basics, progress),
      badges: badgesFor(outline, stats, daily.best),
      reviewModule: checkToSuggest(stats, progress),
    };
  }, [outline, basicsMap, progress, daily.best, ready]);
}
