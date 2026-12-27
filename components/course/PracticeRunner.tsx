"use client";

// Unit practice: 10 mixed questions from lessons the student already finished in this unit.
// Mixing topics and coming back later (spaced, mixed practice) helps ideas stick.
// Practice is just for fun: nothing is saved.

import Link from "next/link";
import { useMemo, useState } from "react";
import { doneLessons } from "@/core/course/overview";
import { pickPractice, scoreByLesson, type LessonRound } from "@/core/course/review";
import { seededRandom } from "@/core/lesson/shuffle";
import { DoneScreen } from "@/components/lesson/ActivityParts";
import IntroCard from "@/components/lesson/IntroCard";
import LessonResults from "@/components/lesson/LessonResults";
import { useShuffleSeed } from "@/components/lesson/useShuffleSeed";
import { useCourseProgress } from "@/services/progress/localCourseStore";
import { useProgress } from "@/services/progress/localProgressStore";
import { RoundsGame } from "./games";

const COUNT = 10;

interface Props {
  unit: number;
  title: string;
  rounds: LessonRound[];
  /** The unit's lessons, for the "Lesson by lesson" results. */
  lessons: { id: string; title: string; href: string }[];
}

export default function PracticeRunner({ unit, title, rounds, lessons }: Props) {
  const { progress: basics } = useProgress();
  const { progress } = useCourseProgress();
  const seed = useShuffleSeed();
  const [attempt, setAttempt] = useState(0);
  const [missed, setMissed] = useState<string[] | null>(null);
  const done = useMemo(() => doneLessons(basics, progress), [basics, progress]);
  const picked = useMemo(() => pickPractice(rounds, done, COUNT, seededRandom(seed * 31 + attempt)), [rounds, done, seed, attempt]);

  const art = (unit - 1) * 5 + 1;
  const wrap = (children: React.ReactNode) => (
    <div data-page data-unit={unit} className="lesson-frame mx-auto space-y-6">
      {children}
    </div>
  );

  if (seed === 0) return <div className="h-96" aria-hidden />;

  if (picked.length === 0) {
    return wrap(
      <IntroCard art={art} title={`Practice: ${title}`}>
        <p className="text-lg">Practice mixes questions from lessons you&apos;ve already finished. Do one lesson in this unit and it opens up.</p>
        <Link href={`/course/${art}`} className="btn-primary inline-block px-8 py-3.5">
          Go to Module {art}
        </Link>
      </IntroCard>,
    );
  }

  if (missed) {
    return wrap(
      <DoneScreen
        correct={picked.length - missed.length}
        total={picked.length}
        title={`Unit ${unit} practice done`}
        subtitle={missed.length === 0 ? "Perfect! Those ideas really stuck." : "Every question you get wrong now is one you'll remember better later."}
        next={{ href: "/modules", label: "Back to modules" }}
        again={{
          label: "Practice again",
          onClick: () => {
            setMissed(null);
            setAttempt(attempt + 1);
          },
        }}
        againFirst
      >
        <LessonResults rows={scoreByLesson(picked, missed).map((r) => ({ ...lessons.find((l) => l.id === r.lessonId)!, ...r }))} />
      </DoneScreen>,
    );
  }

  return wrap(
    <>
      <h1 className="text-3xl sm:text-4xl">Practice: {title}</h1>
      <RoundsGame
        key={attempt}
        rounds={picked}
        prompt={`${picked.length} mixed questions from lessons you've finished in this unit. Practice only: nothing is saved.`}
        onDone={(_, wrong) => {
          setMissed(wrong);
          window.scrollTo({ top: 0 });
        }}
      />
    </>,
  );
}
