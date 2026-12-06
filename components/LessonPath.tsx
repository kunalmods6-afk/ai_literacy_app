"use client";

import Link from "next/link";
import { CURRICULUM } from "@/core/curriculum/goals";
import type { CourseModule, ModuleInfo, QuizId } from "@/core/modules/registry";
import { useProgress } from "@/services/progress/localProgressStore";
import { useQuizResults } from "@/services/progress/localQuizStore";

interface Props {
  module: CourseModule;
  /** Position of this module on the page (1, 2, ...). */
  number: number;
}

type NodeState = "done" | "next" | "open" | "locked";

// How far each lesson sits from the left, so the lessons zig-zag like a game board path.
const OFFSETS = ["ml-0", "ml-10 sm:ml-28", "ml-16 sm:ml-44", "ml-6 sm:ml-20"];

/** One module shown as a winding path of round lesson buttons. Gold = finished, blue = up next. */
export default function LessonPath({ module, number }: Props) {
  const { progress } = useProgress();
  const { lessons } = module;
  const doneCount = lessons.filter((l) => progress[l.id]?.completed).length;
  const nextLesson = lessons.find((l) => l.available && !progress[l.id]?.completed);

  function stateOf(l: ModuleInfo): NodeState {
    if (!l.available) return "locked";
    if (progress[l.id]?.completed) return "done";
    return l.id === nextLesson?.id ? "next" : "open";
  }

  return (
    <section aria-labelledby={`module-${number}-title`} className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-line pb-6">
        <div>
          <p className="text-sm font-extrabold tracking-wider text-primary uppercase">Module {number}</p>
          <h2 id={`module-${number}-title`} className="text-3xl font-black tracking-tight sm:text-4xl">
            {module.title}
          </h2>
          <p className="mt-1 max-w-xl text-lg text-muted">{module.summary}</p>
        </div>
        <div className="w-full space-y-2 sm:w-48">
          <p className="text-sm font-extrabold text-accent-strong">
            <span aria-hidden>★ </span>
            {doneCount} of {lessons.length} lessons done
          </p>
          <div
            className="h-4 rounded-full bg-line"
            role="progressbar"
            aria-label="Lessons completed"
            aria-valuemin={0}
            aria-valuemax={lessons.length}
            aria-valuenow={doneCount}
          >
            <div
              className="h-4 rounded-full bg-accent transition-all"
              style={{ width: `${(doneCount / lessons.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <ol className="space-y-12 pb-4">
        {lessons.map((l, i) => (
          <li key={l.id} className={OFFSETS[i % OFFSETS.length]}>
            <PathStop lesson={l} state={stateOf(l)} bestScore={progress[l.id]?.bestScore} total={progress[l.id]?.total} />
          </li>
        ))}
        {module.quizId && (
          <li className={OFFSETS[lessons.length % OFFSETS.length]}>
            <QuizStop quizId={module.quizId} title={`${module.title} quiz`} lessonsDone={!nextLesson} />
          </li>
        )}
      </ol>
    </section>
  );
}

function PathStop({
  lesson,
  state,
  bestScore,
  total,
}: {
  lesson: ModuleInfo;
  state: NodeState;
  bestScore?: number;
  total?: number;
}) {
  const status =
    state === "done" ? (
      <span className="text-accent-strong">
        <span aria-hidden>★ </span>Done, best {bestScore}/{total} · Play again
      </span>
    ) : state === "next" ? (
      <span className="text-primary">Start here</span>
    ) : state === "open" ? (
      <span className="text-primary">Start</span>
    ) : (
      <span className="text-muted">Coming soon</span>
    );

  const content = (
    <div className="flex items-center gap-5">
      <div className="relative shrink-0">
        {state === "next" && (
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-xl border-2 border-line bg-surface px-3 py-1 text-xs font-black tracking-wider whitespace-nowrap text-primary uppercase">
            Next
          </span>
        )}
        <div className={`path-node path-node--${state} grid h-20 w-20 place-items-center rounded-full text-4xl`} aria-hidden>
          {lesson.icon}
        </div>
      </div>
      <div className="min-w-0">
        <p className="text-sm font-extrabold tracking-wider text-muted uppercase">Lesson {lesson.number}</p>
        <h3 className="text-xl font-black tracking-tight sm:text-2xl">{lesson.title}</h3>
        <p className="mt-0.5 hidden max-w-sm text-muted sm:block">{lesson.summary}</p>
        <p className="mt-1 font-extrabold">{status}</p>
      </div>
    </div>
  );

  // Learning goals sit outside the link, so opening them doesn't start the lesson.
  const goals = (
    <details className="mt-2 ml-[6.25rem] max-w-sm text-sm">
      <summary className="w-fit cursor-pointer font-extrabold text-muted hover:text-primary">What you&apos;ll learn</summary>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
        {CURRICULUM[lesson.id].goals.map((g) => (
          <li key={g.text}>I can {g.text}.</li>
        ))}
      </ul>
    </details>
  );

  if (state === "locked") return <div className="opacity-80">{content}</div>;
  return (
    <>
      <Link href={`/modules/${lesson.id}`} className="group block w-fit rounded-3xl pr-3">
        {content}
      </Link>
      {goals}
    </>
  );
}

/** The trophy stop at the end of the path. Always open, but suggested after the lessons. */
function QuizStop({ quizId, title, lessonsDone }: { quizId: QuizId; title: string; lessonsDone: boolean }) {
  const { results } = useQuizResults();
  const best = results[quizId];
  const state: NodeState = best ? "done" : lessonsDone ? "next" : "open";

  return (
    <Link href={`/quiz/${quizId}`} className="group block w-fit rounded-3xl pr-3">
      <div className="flex items-center gap-5">
        <div className="relative shrink-0">
          {state === "next" && (
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-xl border-2 border-line bg-surface px-3 py-1 text-xs font-black tracking-wider whitespace-nowrap text-primary uppercase">
              Next
            </span>
          )}
          <div className={`path-node path-node--${state} grid h-20 w-20 place-items-center rounded-full text-4xl`} aria-hidden>
            🏆
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-extrabold tracking-wider text-muted uppercase">Module quiz</p>
          <h3 className="text-xl font-black tracking-tight sm:text-2xl">{title}</h3>
          <p className="mt-0.5 hidden max-w-sm text-muted sm:block">12 questions about all four lessons. See what you know.</p>
          <p className="mt-1 font-extrabold">
            {best ? (
              <span className="text-accent-strong">
                <span aria-hidden>★ </span>Best {best.bestScore}/{best.total} · Try again
              </span>
            ) : lessonsDone ? (
              <span className="text-primary">Take the quiz</span>
            ) : (
              <span className="text-primary">Best after the 4 lessons</span>
            )}
          </p>
        </div>
      </div>
    </Link>
  );
}
