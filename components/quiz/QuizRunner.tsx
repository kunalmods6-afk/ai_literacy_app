"use client";

import Link from "next/link";
import { useState } from "react";
import { gradeCheck, type CheckFeedback } from "@/core/lesson/grading";
import { MODULES } from "@/core/modules/registry";
import { summarizeQuiz, type Quiz } from "@/core/quiz/quiz";
import { useQuizResults } from "@/services/progress/localQuizStore";
import { CheckOptions, ResultMessage } from "@/components/lesson/CheckOptions";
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
      <div className="animate-pop mx-auto max-w-xl space-y-6 text-center">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-accent text-5xl shadow-[0_6px_0_var(--accent-edge,var(--accent-strong))]" aria-hidden>
          🏆
        </div>
        <h1 className="text-4xl font-black tracking-tight">{quiz.title}</h1>
        <p className="text-xl font-semibold text-muted">
          {total} questions about Lessons 1–4. About 5 minutes. You&apos;ll see if you&apos;re right after each one.
        </p>
        <p className="text-muted">No hints this time. Do your best, then see which lessons to review.</p>
        {best && (
          <p className="font-extrabold text-accent-strong">
            <span aria-hidden>★ </span>Your best so far: {best.bestScore}/{best.total}
          </p>
        )}
        <button onClick={start} className="btn-primary rounded-2xl px-10 py-4 text-lg font-black">
          {best ? "Take it again" : "Start the quiz"}
        </button>
      </div>
    );
  }

  if (stage === "done") return <QuizDone quiz={quiz} answers={answers} onRestart={start} />;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-extrabold">
          <span className="tracking-wider text-primary uppercase">{quiz.title}</span>
          <span className="text-muted">
            {index + 1} / {total}
          </span>
        </div>
        <div
          className="h-4 rounded-full bg-line"
          role="progressbar"
          aria-label="Quiz progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={index + 1}
        >
          <div className="h-4 rounded-full bg-success transition-all" style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
      </div>

      <section key={question.id} aria-labelledby={`${question.id}-q`} className="animate-pop rounded-3xl border-2 border-line bg-surface p-5 sm:p-6">
        <p className="text-sm font-extrabold tracking-wider text-muted uppercase">
          Question {index + 1}
        </p>
        <h2 id={`${question.id}-q`} className="mt-1 text-xl font-bold">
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
        {result && <ResultMessage result={result} />}
      </section>

      <button
        onClick={next}
        disabled={!result}
        className={`${result ? "btn-success" : "btn-primary"} w-full rounded-2xl py-3.5 text-lg font-black disabled:cursor-not-allowed disabled:opacity-40`}
      >
        {!result ? "Answer to continue" : index + 1 < total ? "Next question" : "See my results"}
      </button>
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
        <h1 className="text-3xl font-black tracking-tight">Quiz complete!</h1>
        <p className="text-lg text-muted">{message}</p>
      </div>

      <div className="rounded-3xl border-2 border-line bg-surface p-6 text-left">
        <p className="font-black">How you did on each lesson</p>
        <ul className="mt-4 space-y-3">
          {summary.byLesson.map((row) => {
            const lesson = MODULES.find((m) => m.id === row.lessonId)!;
            const review = summary.toReview.includes(row.lessonId);
            return (
              <li key={row.lessonId} className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden>
                  {lesson.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <strong>
                    Lesson {lesson.number}: {lesson.title}
                  </strong>
                  {review && (
                    <Link href={`/modules/${lesson.id}`} className="block text-sm font-extrabold text-primary hover:underline">
                      Review this lesson →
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
        <Link href="/modules" className="btn-primary rounded-2xl px-7 py-3.5 font-bold">
          Back to lessons
        </Link>
      </div>
    </div>
  );
}
