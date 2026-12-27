// One hook that combines everything a student has saved in this browser (Module 1 lessons,
// course lessons and module checks, daily streak) into the big-picture numbers from
// core/course/overview.ts. Used by the home page, the badges page and the certificate.

"use client";

import { useMemo, useSyncExternalStore } from "react";
import { badgesFor } from "@/core/course/badges";
import { openLessons } from "@/core/lesson/place";
import { checkToSuggest, courseStats, hasStarted, nextLesson, type CourseOutline } from "@/core/course/overview";
import { useCourseProgress } from "./localCourseStore";
import { useDaily } from "./localDailyStore";
import { usePlaces } from "./localPlaceStore";
import { useProgress } from "./localProgressStore";

const noop = () => () => {};

export function useCourseOverview(outline: CourseOutline) {
  const { progress: basics } = useProgress();
  const { progress } = useCourseProgress();
  const { state: daily } = useDaily();
  const places = usePlaces();
  // False during the server render and the first browser render, so screens can avoid flashing
  // "Start learning" before the saved progress has been read.
  const ready = useSyncExternalStore(noop, () => true, () => false);

  return useMemo(() => {
    const stats = courseStats(outline, basics, progress);
    const open = openLessons(places);
    return {
      ready,
      basics,
      progress,
      stats,
      started: hasStarted(basics, progress) || open.length > 0,
      next: nextLesson(outline, basics, progress, open),
      badges: badgesFor(outline, stats, daily.best),
      reviewModule: checkToSuggest(stats, progress),
    };
  }, [outline, basics, progress, daily.best, places, ready]);
}
