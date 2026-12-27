"use client";

// Plays one course lesson: the learn steps, then the activity, then the score screen.
// Every lesson in Modules 2-30 uses this one screen; only the content changes.

import Link from "next/link";
import { useState } from "react";
import type { Activity, CourseLesson } from "@/core/course/types";
import type { Score } from "@/core/course/grading";
import type { GlossaryTerm } from "@/core/course/glossary";
import type { CourseShape } from "@/core/course/overview";
import type { PlayCard as Card } from "@/core/course/playNext";
import type { LessonVideoInfo } from "@/core/course/videos";
import LessonFrame from "@/components/lesson/LessonFrame";
import { ActivityHeader, DoneCard, DoneScreen, PickedUp, Takeaways } from "@/components/lesson/ActivityParts";
import LessonStepView from "@/components/lesson/LessonStepView";
import ModuleProgress from "@/components/lesson/ModuleProgress";
import PlayCard from "@/components/lesson/PlayCard";
import { stopReading } from "@/components/lesson/speech";
import { useLessonPlace } from "@/services/progress/localPlaceStore";
import { useFinish } from "@/services/progress/useFinish";
import NetworkGrowth from "./NetworkGrowth";
import NewBadges from "./NewBadges";
import { BuildGame, MatchGame, Prompt, RoundsGame, ScenarioGame, SortGame, SpotGame, type OnDone } from "./games";
import { ChainSimView, NeuronSimView, PixelSimView, SliderSimView, StepperSimView, TicTacToeView, WorldSimView } from "./sims";

interface Props {
  lesson: CourseLesson;
  moduleNumber: number;
  moduleTitle: string;
  next: { module: number; lesson: number; title: string } | null;
  /** For working out which badges this lesson earns. */
  shape: CourseShape;
  /** Glossary words this lesson teaches, shown on the finish screen. */
  words?: GlossaryTerm[];
  /** A game or lab about the same idea, shown on the finish screen. */
  play?: Card | null;
  /** The lesson's short video, if it has one yet. */
  video?: LessonVideoInfo | null;
}

export default function CourseLessonRunner({ lesson, moduleNumber, moduleTitle, next, shape, words = [], play, video }: Props) {
  const steps = lesson.steps;
  const place = useLessonPlace(lesson.id, steps.length);
  const [score, setScore] = useState<Score | null>(null);
  const phase = score ? "done" : place.at < steps.length ? "learn" : "do";
  const [round, setRound] = useState(0);
  const { newBadges, finishLesson } = useFinish(shape);

  function finish(s: Score) {
    setScore(s);
    finishLesson(lesson.id, s.correct, s.total);
    place.finish();
  }

  return (
    <LessonFrame module={moduleNumber} moduleTitle={moduleTitle} label={`Lesson ${lesson.number}: ${lesson.title}`} video={video}>
      {phase === "learn" && <ModuleProgress parts={["Learn", lesson.activityTitle]} current={0} detail={`${place.at + 1} of ${steps.length}`} />}
      {phase !== "done" && <PickedUp place={place} />}

      {phase === "learn" && (
        <LessonStepView
          key={steps[place.at].id}
          step={steps[place.at]}
          isLast={place.at === steps.length - 1}
          lastLabel={`Start: ${lesson.activityTitle}`}
          onBack={place.at > 0 ? () => place.go(place.at - 1) : undefined}
          onNext={() => place.go(place.at + 1)}
        />
      )}

      {phase === "do" && (
        <>
          <ActivityHeader title={lesson.activityTitle} review={steps} />
          <ActivityView key={round} activity={lesson.activity} onDone={finish} />
        </>
      )}

      {score && (
        <DoneScreen
          correct={score.correct}
          total={score.total}
          title={`Lesson ${lesson.id} done`}
          subtitle={lesson.title}
          next={
            next?.module === moduleNumber
              ? { href: `/course/${next.module}/${next.lesson}`, label: `Next: ${next.title}` }
              : { href: `/course/${moduleNumber}/check`, label: `Take the Module ${moduleNumber} check` }
          }
          again={{
            label: "Try again",
            onClick: () => {
              setRound(round + 1);
              setScore(null);
            },
          }}
        >
          <NewBadges badges={newBadges} />
          <NetworkGrowth shape={shape} id={lesson.id} />
          <Takeaways items={lesson.takeaways} />
          {play && <PlayCard card={play} />}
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
  const [view, setView] = useState<"sim" | "questions">("sim");
  const [asked, setAsked] = useState(false);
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
      const sim = activity.sim;
      const show = (next: "sim" | "questions") => {
        stopReading();
        setView(next);
        if (next === "questions") setAsked(true);
        window.scrollTo({ top: 0 });
      };
      const ask = () => show("questions");
      const ready = asked ? "Back to the questions" : "Start the questions";
      return (
        <>
          {/* Both stay on the page, so students can look again and not lose their place in either. */}
          <div className="lesson-wide space-y-6" hidden={view === "questions"}>
            <Prompt>{activity.prompt}</Prompt>
            {sim.type === "pixel" && <PixelSimView sim={sim} />}
            {sim.type === "slider" && <SliderSimView sim={sim} />}
            {sim.type === "stepper" && <StepperSimView sim={sim} onDone={ask} doneLabel={ready} />}
            {sim.type === "world" && <WorldSimView sim={sim} />}
            {sim.type === "chain" && <ChainSimView sim={sim} />}
            {sim.type === "neuron" && <NeuronSimView sim={sim} onSolved={setNeuronSolved} />}
            {sim.type === "tictactoe" && <TicTacToeView />}
            {sim.type !== "stepper" && (
              <button onClick={ask} className={`${sim.type === "neuron" && !neuronSolved ? "btn-secondary" : "btn-primary"} mx-auto block w-full px-10 py-3.5 text-lg sm:w-auto`}>
                {sim.type === "neuron" && !neuronSolved && !asked ? "Skip to the questions" : ready}
              </button>
            )}
          </div>
          {asked && (
            <div hidden={view === "sim"}>
              <RoundsGame
                rounds={activity.questions}
                prompt={
                  <>
                    Now answer a few questions about what you saw.{" "}
                    <button onClick={() => show("sim")} className="font-semibold text-primary hover:underline">
                      Look again
                    </button>
                  </>
                }
                onDone={onDone}
              />
            </div>
          )}
        </>
      );
    }
  }
}
