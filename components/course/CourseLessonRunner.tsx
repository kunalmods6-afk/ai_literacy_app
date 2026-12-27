"use client";

// Plays one course lesson: the learn steps, then the activity, then the score screen.
// Every lesson in Modules 2-30 uses this one screen; only the content changes.

import Link from "next/link";
import { useState } from "react";
import type { Activity, CourseLesson } from "@/core/course/types";
import type { Score } from "@/core/course/grading";
import type { GlossaryTerm } from "@/core/course/glossary";
import LessonFrame from "@/components/lesson/LessonFrame";
import { ActivityHeader, DoneCard, DoneScreen, Takeaways } from "@/components/lesson/ActivityParts";
import LessonStepView from "@/components/lesson/LessonStepView";
import ModuleProgress from "@/components/lesson/ModuleProgress";
import { useCourseProgress } from "@/services/progress/localCourseStore";
import { useProgress } from "@/services/progress/localProgressStore";
import { milestonesCrossed, type Milestone } from "@/core/course/badges";
import { lessonCounts, recordLesson } from "@/core/course/progress";
import BadgeMedal from "./BadgeMedal";
import { BuildGame, MatchGame, Prompt, RoundsGame, ScenarioGame, SortGame, SpotGame, type OnDone } from "./games";
import { ChainSimView, NeuronSimView, PixelSimView, SliderSimView, StepperSimView, TicTacToeView } from "./sims";

interface Props {
  lesson: CourseLesson;
  moduleNumber: number;
  moduleTitle: string;
  next: { module: number; lesson: number; title: string } | null;
  /** Glossary words this lesson teaches, shown on the finish screen. */
  words?: GlossaryTerm[];
}

type Phase = "learn" | "do" | "done";

export default function CourseLessonRunner({ lesson, moduleNumber, moduleTitle, next, words = [] }: Props) {
  const [phase, setPhase] = useState<Phase>("learn");
  const [stepIndex, setStepIndex] = useState(0);
  const [score, setScore] = useState<Score | null>(null);
  const [round, setRound] = useState(0);
  const { progress, complete } = useCourseProgress();
  const { progress: basicsProgress } = useProgress();
  const [newBadges, setNewBadges] = useState<Milestone[]>([]);
  const steps = lesson.steps;

  function finish(s: Score) {
    setScore(s);
    // Module 1 lessons count toward lesson badges too.
    const basics = Object.values(basicsProgress).filter((p) => p?.completed).length;
    const before = lessonCounts(progress);
    const after = lessonCounts(recordLesson(progress, lesson.id, s.correct, s.total));
    setNewBadges(milestonesCrossed({ lessons: before.lessons + basics, perfect: before.perfect }, { lessons: after.lessons + basics, perfect: after.perfect }));
    complete(lesson.id, s.correct, s.total);
    setPhase("done");
    window.scrollTo({ top: 0 });
  }

  return (
    <LessonFrame module={moduleNumber} moduleTitle={moduleTitle} label={`Lesson ${lesson.number}: ${lesson.title}`}>
      {phase === "learn" && <ModuleProgress parts={["Learn", lesson.activityTitle]} current={0} detail={`${stepIndex + 1} of ${steps.length}`} />}

      {phase === "learn" && (
        <LessonStepView
          key={steps[stepIndex].id}
          step={steps[stepIndex]}
          isLast={stepIndex === steps.length - 1}
          lastLabel={`Start: ${lesson.activityTitle}`}
          onBack={stepIndex > 0 ? () => setStepIndex(stepIndex - 1) : undefined}
          onNext={() => {
            window.scrollTo({ top: 0 });
            if (stepIndex === steps.length - 1) setPhase("do");
            else setStepIndex(stepIndex + 1);
          }}
        />
      )}

      {phase === "do" && (
        <>
          <ActivityHeader title={lesson.activityTitle} review={steps} />
          <ActivityView key={round} activity={lesson.activity} onDone={finish} />
        </>
      )}

      {phase === "done" && score && (
        <DoneScreen
          correct={score.correct}
          total={score.total}
          title={`Lesson ${lesson.id} done`}
          subtitle={lesson.title}
          actions={
            <>
              {!next || next.module !== moduleNumber ? (
                <Link href={`/course/${moduleNumber}/check`} className="btn-primary px-6 py-3">
                  Take the Module {moduleNumber} check
                </Link>
              ) : (
                <Link href={`/course/${next.module}/${next.lesson}`} className="btn-primary px-6 py-3">
                  Next: {next.title}
                </Link>
              )}
              <button
                onClick={() => {
                  setRound(round + 1);
                  setPhase("do");
                }}
                className="btn-secondary px-6 py-3"
              >
                Try again
              </button>
            </>
          }
        >
          {newBadges.length > 0 && (
            <Link href="/badges" className="card-link animate-pop flex flex-wrap gap-x-10 gap-y-5 rounded-3xl bg-surface p-6">
              {newBadges.map((b) => (
                <span key={b.id} className="flex items-center gap-4">
                  <BadgeMedal id={b.id} className="h-16 w-16" />
                  <span>
                    <span className="block text-sm text-muted">New badge</span>
                    <span className="block text-xl font-semibold">{b.title}</span>
                  </span>
                </span>
              ))}
            </Link>
          )}
          <Takeaways items={lesson.takeaways} />
          {words.length > 0 && (
            <DoneCard title="New words">
              <dl className="space-y-3">
                {words.map((w) => (
                  <div key={w.term}>
                    <dt className="font-semibold">{w.term}</dt>
                    <dd className="text-muted">{w.meaning}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/glossary" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
                See all AI words
              </Link>
            </DoneCard>
          )}
        </DoneScreen>
      )}
    </LessonFrame>
  );
}

/** Picks the right game for the activity. Simulators are played first, then their questions. */
function ActivityView({ activity, onDone }: { activity: Activity; onDone: OnDone }) {
  const [simDone, setSimDone] = useState(false);
  const [neuronSolved, setNeuronSolved] = useState(false);

  switch (activity.kind) {
    case "sort":
      return <SortGame activity={activity} onDone={onDone} />;
    case "match":
      return <MatchGame activity={activity} onDone={onDone} />;
    case "predict":
      return <RoundsGame rounds={activity.rounds} prompt={activity.prompt} onDone={onDone} />;
    case "spot":
      return <SpotGame activity={activity} onDone={onDone} />;
    case "scenario":
      return <ScenarioGame activity={activity} onDone={onDone} />;
    case "build":
      return <BuildGame activity={activity} onDone={onDone} />;
    case "sim": {
      if (simDone) {
        return <RoundsGame rounds={activity.questions} prompt="Now answer a few questions about what you saw." onDone={onDone} />;
      }
      const sim = activity.sim;
      return (
        <div className="lesson-wide space-y-6">
          <Prompt>{activity.prompt}</Prompt>
          {sim.type === "pixel" && <PixelSimView sim={sim} />}
          {sim.type === "slider" && <SliderSimView sim={sim} />}
          {sim.type === "stepper" && <StepperSimView sim={sim} />}
          {sim.type === "chain" && <ChainSimView sim={sim} />}
          {sim.type === "neuron" && <NeuronSimView sim={sim} onSolved={setNeuronSolved} />}
          {sim.type === "tictactoe" && <TicTacToeView />}
          <button
            onClick={() => {
              setSimDone(true);
              window.scrollTo({ top: 0 });
            }}
            className="btn-primary mx-auto block w-full px-10 py-3.5 text-lg sm:w-auto"
          >
            {sim.type === "neuron" && !neuronSolved ? "Skip to the questions" : "I'm ready for the questions"}
          </button>
        </div>
      );
    }
  }
}
