// Checks a student's answers for Lesson 1's "AI or not AI?" sort.
// Pure functions: same input always gives the same output, which makes them easy to test.

import type { SortCard, SortChoice } from "./cards";

export interface CardFeedback {
  cardId: string;
  choice: SortChoice;
  correct: boolean;
  headline: string;
  explanation: string;
}

export interface SortSummary {
  correct: number;
  total: number;
  message: string;
}

export function gradeCard(card: SortCard, choice: SortChoice): CardFeedback {
  const correct = choice === card.answer;
  const answerLabel = card.answer === "ai" ? "AI" : "not AI";
  return {
    cardId: card.id,
    choice,
    correct,
    headline: correct ? `Yes! It's ${answerLabel}.` : `Not quite. It's actually ${answerLabel}.`,
    explanation: card.explanation,
  };
}

export function summarize(feedback: readonly CardFeedback[]): SortSummary {
  const total = feedback.length;
  const correct = feedback.filter((f) => f.correct).length;
  return { correct, total, message: summaryMessage(correct, total) };
}

function summaryMessage(correct: number, total: number): string {
  if (total === 0) return "You haven't sorted any cards yet.";
  const ratio = correct / total;
  if (ratio === 1) return "Perfect score! You can spot AI anywhere.";
  if (ratio >= 0.7) return "Great job! You've got the main idea: AI learns from examples.";
  return "Good try! Remember the big question: does it learn from examples, or follow the same rule every time?";
}
