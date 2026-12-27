"use client";

import Link from "next/link";
import { useState } from "react";
import { gradeCheck, type CheckFeedback } from "@/core/lesson/grading";
import { MODULES } from "@/core/modules/registry";
import { summarizeQuiz, type Quiz } from "@/core/quiz/quiz";
import { useQuizResults } from "@/services/progress/localQuizStore";
import { ActionBar } from "@/components/lesson/ActivityParts";
import { CheckOptions, ResultText } from "@/components/lesson/CheckOptions";
import IntroCard from "@/components/lesson/IntroCard";
import ScoreRing from "@/components/lesson/ScoreRing";

type Stage = "intro" | "question" | "done";

/** Runs an end-of-module quiz: an intro, one question at a time with feedback, then results. */
export default function QuizRunner({ quiz }: { quiz: Quiz }) {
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

  if (stage === "done") return <QuizDone quiz={quiz} answers={answers} onRestart={start} />;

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

      <section key={question.id} aria-labelledby={`${question.id}-q`} className="animate-pop rounded-3xl bg-surface p-5 sm:p-8">
        <p className="font-bold text-primary">
          Question {index + 1}
        </p>
        <h2 id={`${question.id}-q`} className="mt-1 text-2xl">
          {question.question}
        </h2>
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
  onRestart,
}: {
  quiz: Quiz;
  answers: Record<string, string>;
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
          : "Keep going. Review the lessons below, then try again.";

  return (
    <div className="mx-auto max-w-xl space-y-7 text-center">
      <ScoreRing correct={summary.correct} total={summary.total} />
      <div className="space-y-2">
        <h1 className="text-4xl">Quiz done</h1>
        <p className="text-lg text-muted">{message}</p>
      </div>

      <div className="rounded-3xl bg-surface p-7 text-left">
        <p className="font-black">How you did on each lesson</p>
        <ul className="mt-4 space-y-3">
          {summary.byLesson.map((row) => {
            const lesson = MODULES.find((m) => m.id === row.lessonId)!;
            const review = summary.toReview.includes(row.lessonId);
            return (
              <li key={row.lessonId} className="flex items-center gap-3">
                <span className="min-w-0 flex-1">
                  <strong>
                    Lesson {lesson.number}: {lesson.title}
                  </strong>
                  {review && (
                    <Link href={`/modules/${lesson.id}`} className="block text-sm font-extrabold text-primary hover:underline">
                      Review this lesson ›
                    </Link>
                  )}
                </span>
                <span className={`font-black ${review ? "text-warn" : "text-success"}`}>
                  {row.correct}/{row.total}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button onClick={onRestart} className="btn-secondary rounded-2xl px-7 py-3.5 font-bold">
          Try again
        </button>
        <Link href="/course/2" className="btn-primary rounded-2xl px-7 py-3.5 font-bold">
          Next: Module 2
        </Link>
      </div>
    </div>
  );
}
