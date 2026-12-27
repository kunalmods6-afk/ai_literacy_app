// Wraps a lesson page. On the server it draws the pictures that lesson needs and finds the AI words
// in its text, so a student's browser gets only what this one lesson uses.

import type { ReactNode } from "react";
import Figure from "@/components/figures/Figure";
import { courseOutline } from "@/core/course/outline";
import { wordsForLesson } from "@/core/course/stepWords";
import { figureFor } from "@/core/figures";
import type { LessonStep } from "@/core/lesson/types";
import { StepExtras } from "./StepExtras";

interface Props {
  /** "7.3", or "what-is-ai" for the first four lessons. */
  lesson: string;
  steps: readonly LessonStep[];
  /** Extra pictures the lesson's activity shows. */
  alsoDraw?: string[];
  children: ReactNode;
}

export default function LessonExtras({ lesson, steps, alsoDraw = [], children }: Props) {
  const { lessons } = courseOutline();
  const id = lessons.find((l) => l.id === lesson || l.basicsId === lesson)?.id ?? lesson;

  const pictures = Object.fromEntries(
    [...new Set([...steps.map((s) => s.id), ...alsoDraw])].flatMap((name) => {
      const figure = figureFor(lesson, name);
      return figure ? [[name, <Figure key={name} figure={figure} />]] : [];
    }),
  );
  const words = Object.fromEntries(
    Object.entries(wordsForLesson(id, steps)).map(([step, found]) => [
      step,
      found.map((w) => ({ ...w, href: lessons.find((l) => l.id === w.lesson)!.href })),
    ]),
  );
  return <StepExtras extras={{ pictures, words }}>{children}</StepExtras>;
}
