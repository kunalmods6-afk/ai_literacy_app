import type { Metadata } from "next";
import QuizRunner from "@/components/quiz/QuizRunner";
import { AI_BASICS_QUIZ } from "@/core/quiz/aiBasicsQuiz";

export const metadata: Metadata = {
  title: "AI Basics quiz · AI Explorers",
};

export default function AiBasicsQuizPage() {
  return <QuizRunner quiz={AI_BASICS_QUIZ} />;
}
