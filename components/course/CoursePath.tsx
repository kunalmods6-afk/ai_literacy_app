"use client";

// One course module: a large-title header with progress, then the lessons as a grouped list
// (components/course/Constellation.tsx). Finished lessons get a check and their best score.

import { LessonRow, ModuleHeader, RowGroup, Score, UpNext, type NodeState } from "./Constellation";
import { unitOfModule } from "@/components/art/ModuleArt";
import type { ModuleCard } from "@/core/course/catalog";
import { moduleCheckId, passedCheck } from "@/core/course/review";
import { useCourseProgress } from "@/services/progress/localCourseStore";

export default function CoursePath({ module }: { module: ModuleCard }) {
  const { progress } = useCourseProgress();
  const done = module.lessons.filter((l) => progress[l.id]).length;
  const nextLesson = module.lessons.find((l) => !progress[l.id]);
  const check = progress[moduleCheckId(module.number)];
  const checkPassed = !!check && passedCheck(check[0], check[1]);
  const checkState: NodeState = checkPassed ? "done" : !nextLesson ? "next" : "open";
  const total = module.lessons.length;

  return (
    <section aria-labelledby="module-title" data-page data-unit={unitOfModule(module.number)} className="space-y-12">
      <ModuleHeader number={module.number} title={module.title} question={module.question} done={done} total={total} studySheet={`/course/${module.number}/summary`} />

      <RowGroup label="Lessons">
        {module.lessons.map((l) => {
          const best = progress[l.id];
          const state: NodeState = best ? "done" : l.id === nextLesson?.id ? "next" : "open";
          return (
            <LessonRow
              key={l.id}
              state={state}
              mark={String(l.number)}
              href={`/course/${module.number}/${l.number}`}
              meta={`Lesson ${l.id} · ${l.minutes} min`}
              title={l.title}
              summary={l.summary}
              status={best ? <Score>{best[0]}/{best[1]}</Score> : state === "next" ? <UpNext /> : undefined}
            />
          );
        })}
      </RowGroup>

      <RowGroup label="When you're done">
        <LessonRow
          state={checkState}
          mark="★"
          href={`/course/${module.number}/check`}
          meta={checkPassed ? "Module check · passed" : "Module check"}
          title="Show what you remember"
          summary={`Questions from all ${total} lessons, in a new order.`}
          status={check ? <Score>{check[0]}/{check[1]}</Score> : checkState === "next" ? <UpNext /> : undefined}
        />
      </RowGroup>
    </section>
  );
}
