"use client";

// Module 1 (AI Basics) as a grouped list, like Modules 2-30 (components/course/CoursePath.tsx).
// Its four lessons keep their original URLs (/modules/...) and its own quiz at the end.

import type { CourseModule, ModuleInfo } from "@/core/modules/registry";
import { LessonRow, ModuleHeader, RowGroup, Score, UpNext, type NodeState } from "@/components/course/Constellation";
import { unitOfModule } from "@/components/art/ModuleArt";
import { useProgress } from "@/services/progress/localProgressStore";
import { useQuizResults } from "@/services/progress/localQuizStore";

interface Props {
  module: CourseModule;
  /** Module number shown on the page. */
  number: number;
}

export default function LessonPath({ module, number }: Props) {
  const { progress } = useProgress();
  const { results } = useQuizResults();
  const { lessons } = module;
  const doneCount = lessons.filter((l) => progress[l.id]?.completed).length;
  const nextLesson = lessons.find((l) => l.available && !progress[l.id]?.completed);

  function stateOf(l: ModuleInfo): NodeState {
    if (!l.available) return "locked";
    if (progress[l.id]?.completed) return "done";
    return l.id === nextLesson?.id ? "next" : "open";
  }

  const quiz = module.quizId ? results[module.quizId] : undefined;
  const quizState: NodeState = quiz ? "done" : !nextLesson ? "next" : "open";

  return (
    <section aria-labelledby="module-title" data-page data-unit={unitOfModule(number)} className="space-y-12">
      <ModuleHeader number={number} title={module.title} question={module.summary} done={doneCount} total={lessons.length} />

      <RowGroup label="Lessons">
        {lessons.map((l) => {
          const state = stateOf(l);
          const p = progress[l.id];
          return (
            <LessonRow
              key={l.id}
              state={state}
              mark={String(l.number)}
              href={state === "locked" ? undefined : `/modules/${l.id}`}
              meta={state === "locked" ? `Lesson ${l.number} · coming soon` : `Lesson ${l.number}`}
              title={l.title}
              summary={l.summary}
              status={state === "done" ? <Score>{p?.bestScore}/{p?.total}</Score> : state === "next" ? <UpNext /> : undefined}
            />
          );
        })}
      </RowGroup>

      {module.quizId && (
        <RowGroup label="When you're done">
          <LessonRow
            state={quizState}
            mark="★"
            href={`/quiz/${module.quizId}`}
            meta="Module quiz · 12 questions"
            title={`${module.title} quiz`}
            summary="Questions about all four lessons. See what you know."
            status={quiz ? <Score>{quiz.bestScore}/{quiz.total}</Score> : quizState === "next" ? <UpNext /> : undefined}
          />
        </RowGroup>
      )}
    </section>
  );
}
