"use client";

// One course module's page: its neuron and next step at the top, then the path of lessons, ending
// with the module check (pieces in ModulePath.tsx). Finished lessons get a check and best score.

import { LessonList, LessonRow, ModuleHeader, Score, UpNext, type NodeState } from "./ModulePath";
import { unitOfModule } from "@/components/art/ModuleArt";
import type { ModuleCard } from "@/core/course/catalog";
import { moduleNeuron } from "@/core/course/network";
import { moduleCheckId } from "@/core/course/review";
import { useCourseProgress } from "@/services/progress/localCourseStore";
import { usePlaces } from "@/services/progress/localPlaceStore";

export default function CoursePath({ module: m, nextModule }: { module: ModuleCard; nextModule?: number }) {
  const { progress } = useCourseProgress();
  const places = usePlaces();
  const neuron = moduleNeuron({ modules: [{ number: m.number, lessonIds: m.lessons.map((l) => l.id) }] }, m.number, {}, progress);
  const left = m.lessons.filter((l) => !progress[l.id]);
  const nextLesson = left.find((l) => places[l.id]) ?? left[0];
  const check = progress[moduleCheckId(m.number)];
  const checkHref = `/course/${m.number}/check`;
  const checkState: NodeState = neuron.passed ? "done" : !nextLesson ? "next" : "open";
  const main = nextLesson
    ? { href: `/course/${m.number}/${nextLesson.number}`, label: `${neuron.done > 0 || places[nextLesson.id] ? "Continue" : "Start"} Lesson ${nextLesson.id}` }
    : !neuron.passed
      ? { href: checkHref, label: "Take the module check" }
      : nextModule
        ? { href: `/course/${nextModule}`, label: `Go to Module ${nextModule}` }
        : { href: "/modules", label: "See your network" };

  return (
    <section aria-labelledby="module-title" data-page data-unit={unitOfModule(m.number)} className="space-y-10">
      <ModuleHeader neuron={neuron} title={m.title} question={m.question} main={main} studySheet={`/course/${m.number}/summary`} />

      <LessonList>
        {m.lessons.map((l) => {
          const best = progress[l.id];
          const state: NodeState = best ? "done" : l.id === nextLesson?.id ? "next" : "open";
          return (
            <LessonRow
              key={l.id}
              state={state}
              mark={String(l.number)}
              href={`/course/${m.number}/${l.number}`}
              meta={`Lesson ${l.id} · ${l.minutes} min`}
              kind={l.kind}
              title={l.title}
              summary={l.summary}
              status={best ? <Score>{best[0]}/{best[1]}</Score> : state === "next" ? <UpNext halfway={!!places[l.id]} /> : undefined}
            />
          );
        })}
        <LessonRow
          state={checkState}
          mark="★"
          href={checkHref}
          meta={neuron.passed ? "Module check · passed" : "Module check"}
          title="Show what you remember"
          summary={`Questions from all ${m.lessons.length} lessons, in a new order. Pass it for the gold check.`}
          status={check ? <Score>{check[0]}/{check[1]}</Score> : checkState === "next" ? <UpNext /> : undefined}
        />
      </LessonList>
    </section>
  );
}
