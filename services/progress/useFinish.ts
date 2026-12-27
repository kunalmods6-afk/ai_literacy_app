// Saves what a student just finished (a lesson, a module check or the daily challenge) and works
// out which badges that earned, so the finish screen can show them right away.

"use client";

import { useState } from "react";
import { badgesFor, newlyEarned, type Badge } from "@/core/course/badges";
import { courseStats, type CourseShape } from "@/core/course/overview";
import { recordLesson } from "@/core/course/progress";
import { recordDailyDone } from "@/core/daily/daily";
import { isModuleId } from "@/core/modules/registry";
import { recordCompletion } from "@/core/progress/progress";
import { useCourseProgress } from "./localCourseStore";
import { useDaily } from "./localDailyStore";
import { useProgress } from "./localProgressStore";

export function useFinish(shape: CourseShape) {
  const basics = useProgress();
  const course = useCourseProgress();
  const daily = useDaily();
  const [newBadges, setNewBadges] = useState<Badge[]>([]);

  const saved = { basics: basics.progress, course: course.progress, daily: daily.state };
  const badges = (s: typeof saved) => badgesFor(shape, courseStats(shape, s.basics, s.course), s.daily.best);
  const announce = (change: Partial<typeof saved>) => setNewBadges(newlyEarned(badges(saved), badges({ ...saved, ...change })));

  /** `id` is "7.3", "7.q" for a module check, or "what-is-ai" for one of the first four lessons. */
  function finishLesson(id: string, correct: number, total: number) {
    if (isModuleId(id)) {
      announce({ basics: recordCompletion(basics.progress, id, correct, total) });
      basics.complete(id, correct, total);
    } else {
      announce({ course: recordLesson(course.progress, id, correct, total) });
      course.complete(id, correct, total);
    }
  }

  function finishDaily() {
    if (!daily.today) return;
    announce({ daily: recordDailyDone(daily.state, daily.today) });
    daily.markDone();
  }

  return { newBadges, finishLesson, finishDaily };
}
