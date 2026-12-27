"use client";

import { useState } from "react";
import { gradeCheck, type CheckFeedback } from "@/core/lesson/grading";
import type { CourseShape } from "@/core/course/overview";
import { MODULES } from "@/core/modules/registry";
import { summarizeQuiz, type Quiz } from "@/core/quiz/quiz";
import { useQuizResults } from "@/services/progress/localQuizStore";
import { ActionBar, DoneScreen } from "@/components/lesson/ActivityParts";
import { CheckOptions, ResultText } from "@/components/lesson/CheckOptions";
import NetworkGrowth from "@/components/course/NetworkGrowth";
import IntroCard from "@/components/lesson/IntroCard";
import LessonResults from "@/components/lesson/LessonResults";
import Listen from "@/components/lesson/Listen";

type Stage = "intro" | "question" | "done";

/** Runs an end-of-module quiz: an intro, one question at a time with feedback, then results. */
export default function QuizRunner({ quiz, shape }: { quiz: Quiz; shape: CourseShape }) {
  const [stage, setStage] = useState<Stage>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  // Counts attempts, so a retake shuffles the answers into a new order.
  const [attempt, setAttempt] = useState(0);
  const { results, record } = useQuizResults();

  const question = quiz.questions[index];
  const pickedId = answers[question?.id] ?? null;
  const result: CheckFeedback | null = pickedId ? gradeCheck(question, pickedId) : null;
  const total = quiz.questions.length;

  function start() {
    setAttempt(attempt + 1);
    setAnswers({});
    setIndex(0);
    setStage("question");
  }

  function next() {
    window.scrollTo({ top: 0 });
    if (index + 1 < total) {
      setIndex(index + 1);
      return;
    }
    const summary = summarizeQuiz(quiz, answers);
    record(quiz.id, summary.correct, summary.total);
    setStage("done");
  }

  if (stage === "intro") {
    const best = results[quiz.id];
    return (
      <IntroCard art={1} title={quiz.title}>
        <p className="text-lg">
          {total} questions about Lessons 1–4, about 5 minutes. You&apos;ll see if you&apos;re right after each one. No hints this time: do your
          best, then see which lessons to review.
        </p>
        {best && (
          <p className="font-bold text-accent-strong">
            Your best so far: {best.bestScore}/{best.total}
          </p>
        )}
        <button onClick={start} className="btn-primary rounded-2xl px-10 py-4 text-lg font-black">
          {best ? "Take it again" : "Start the quiz"}
        </button>
      </IntroCard>
    );
  }

  if (stage === "done") return <QuizDone quiz={quiz} shape={shape} answers={answers} onRestart={start} />;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-extrabold">
          <span>{quiz.title}</span>
          <span className="text-muted">
            {index + 1} / {total}
          </span>
        </div>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-fill-strong"
          role="progressbar"
          aria-label="Quiz progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={index + 1}
        >
          <div className="h-full bg-primary" style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
      </div>

      <section key={question.id} aria-labelledby={`${question.id}-q`} data-read-area className="animate-pop rounded-3xl bg-surface p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-bold text-primary">Question {index + 1}</p>
            <h2 id={`${question.id}-q`} data-read className="mt-1 text-2xl">
              {question.question}
            </h2>
          </div>
          <Listen to="question" />
        </div>
        <CheckOptions
          check={question}
          round={attempt}
          pickedId={pickedId}
          result={result}
          onPick={(id) => {
            if (pickedId) return;
            setAnswers({ ...answers, [question.id]: id });
          }}
        />
      </section>

      {result && (
        <ActionBar right={result.correct} button={index + 1 < total ? "Next question" : "See my results"} onNext={next}>
          <ResultText result={result} />
        </ActionBar>
      )}
    </div>
  );
}

function QuizDone({
  quiz,
  answers,
  shape,
  onRestart,
}: {
  quiz: Quiz;
  answers: Record<string, string>;
  shape: CourseShape;
  onRestart: () => void;
}) {
  const summary = summarizeQuiz(quiz, answers);
  const pct = summary.correct / summary.total;
  const message =
    pct === 1
      ? "Perfect score! You really know your AI basics."
      : pct >= 0.75
        ? "Great job! You've got the big ideas down."
        : pct >= 0.5
          ? "Good start. A quick review will lock it in."
          : "Keep going. Look back at the lessons you missed, then try again.";

  return (
    <DoneScreen
      correct={summary.correct}
      total={summary.total}
      title="Quiz done"
      subtitle={message}
      next={{ href: "/course/2", label: "Next: Module 2" }}
      again={{ label: "Try again", onClick: onRestart }}
      againFirst={pct < 0.5}
    >
      <NetworkGrowth shape={shape} id="1.q" />
      <LessonResults
        rows={summary.byLesson.map(({ lessonId, correct, total }) => {
          const lesson = MODULES.find((m) => m.id === lessonId)!;
          return { id: `1.${lesson.number}`, title: lesson.title, href: `/modules/${lesson.id}`, correct, total };
        })}
      />
    </DoneScreen>
  );
}
