"use client";

// Module 1 (AI Basics) as a path of lessons, like Modules 2-30 (components/course/CoursePath.tsx).
// Its four lessons keep their original URLs (/modules/...) and its own quiz at the end.

import type { CourseModule, ModuleId, ModuleInfo } from "@/core/modules/registry";
import type { Kind } from "@/components/course/ActivityKind";
import { LessonList, LessonRow, ModuleHeader, Score, UpNext, type NodeState } from "@/components/course/ModulePath";
import { unitOfModule } from "@/components/art/ModuleArt";
import { moduleNeuron } from "@/core/course/network";
import { usePlaces } from "@/services/progress/localPlaceStore";
import { useProgress } from "@/services/progress/localProgressStore";
import { useQuizResults } from "@/services/progress/localQuizStore";

interface Props {
  module: CourseModule;
  /** Module number shown on the page. */
  number: number;
}

const KINDS: Record<ModuleId, Kind> = { "what-is-ai": "sort", "ai-in-real-world": "match", "pros-vs-cons": "scenario", "coding-vs-ai": "sim" };

export default function LessonPath({ module, number }: Props) {
  const { progress } = useProgress();
  const { results } = useQuizResults();
  const places = usePlaces();
  const { lessons } = module;
  const quiz = module.quizId ? results[module.quizId] : undefined;
  const neuron = moduleNeuron({ modules: [{ number, lessonIds: lessons.map((l) => `1.${l.number}`) }] }, number, progress, {}, quiz);
  const left = lessons.filter((l) => l.available && !progress[l.id]?.completed);
  const nextLesson = left.find((l) => places[`1.${l.number}`]) ?? left[0];

  function stateOf(l: ModuleInfo): NodeState {
    if (!l.available) return "locked";
    if (progress[l.id]?.completed) return "done";
    return l.id === nextLesson?.id ? "next" : "open";
  }

  const quizState: NodeState = quiz ? "done" : !nextLesson ? "next" : "open";
  const main = nextLesson
    ? { href: `/modules/${nextLesson.id}`, label: `${neuron.done > 0 || places[`1.${nextLesson.number}`] ? "Continue" : "Start"} Lesson 1.${nextLesson.number}` }
    : !quiz
      ? { href: `/quiz/${module.quizId}`, label: "Take the quiz" }
      : { href: "/course/2", label: "Go to Module 2" };

  return (
    <section aria-labelledby="module-title" data-page data-unit={unitOfModule(number)} className="space-y-10">
      <ModuleHeader neuron={neuron} title={module.title} question={module.summary} main={main} />

      <LessonList>
        {lessons.map((l) => {
          const state = stateOf(l);
          const p = progress[l.id];
          return (
            <LessonRow
              key={l.id}
              state={state}
              mark={String(l.number)}
              href={state === "locked" ? undefined : `/modules/${l.id}`}
              meta={state === "locked" ? `Lesson ${l.number} · coming soon` : `Lesson 1.${l.number}`}
              kind={KINDS[l.id]}
              title={l.title}
              summary={l.summary}
              status={state === "done" ? <Score>{p?.bestScore}/{p?.total}</Score> : state === "next" ? <UpNext halfway={!!places[`1.${l.number}`]} /> : undefined}
            />
          );
        })}
        {module.quizId && (
          <LessonRow
            state={quizState}
            mark="★"
            href={`/quiz/${module.quizId}`}
            meta="Module quiz · 12 questions"
            title={`${module.title} quiz`}
            summary="Questions about all four lessons. See what you know."
            status={quiz ? <Score>{quiz.bestScore}/{quiz.total}</Score> : quizState === "next" ? <UpNext /> : undefined}
          />
        )}
      </LessonList>
    </section>
  );
}
