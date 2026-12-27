import type { Metadata } from "next";
import LessonFrame from "@/components/lesson/LessonFrame";
import QuizRunner from "@/components/quiz/QuizRunner";
import { courseShape } from "@/core/course/outline";
import { AI_BASICS_QUIZ } from "@/core/quiz/aiBasicsQuiz";

export const metadata: Metadata = {
  title: "AI Basics quiz · Alzara",
};

export default function AiBasicsQuizPage() {
  return (
    <LessonFrame module={1} moduleTitle="AI Basics" label="Module quiz">
      <QuizRunner quiz={AI_BASICS_QUIZ} shape={courseShape()} />
    </LessonFrame>
  );
}
