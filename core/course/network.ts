// The course drawn as a neural network: 6 layers (the units) of 5 neurons (the modules). Finishing
// a lesson fills one piece of its neuron's ring, and a neuron passes its signal on to every neuron
// in the next layer. This file works out what's filled in; components/course/ draws it.

import type { ProgressMap } from "../progress/progress";
import { doneLessons, type CourseShape } from "./overview";
import type { CourseProgress } from "./progress";
import { moduleCheckId, passedCheck } from "./review";

export interface Neuron {
  /** The module's number, 1-30. */
  number: number;
  /** One entry per lesson, in order: is it finished? */
  lessons: boolean[];
  done: number;
  total: number;
  /** "off" = not started, "warm" = some lessons done, "lit" = all of them. */
  state: "off" | "warm" | "lit";
  /** The module check is passed. */
  passed: boolean;
}

/** Module 1's quiz result. It does the job of a module check but is saved in its own place. */
export type BasicsQuiz = { bestScore: number; total: number } | undefined;

export interface Layer {
  number: number;
  title: string;
  neurons: Neuron[];
}

/** One module's neuron. */
export function moduleNeuron(course: Pick<CourseShape, "modules">, number: number, basics: ProgressMap, progress: CourseProgress, quiz?: BasicsQuiz): Neuron {
  const lessonIds = course.modules.find((m) => m.number === number)?.lessonIds ?? [];
  const finished = doneLessons(basics, progress);
  const check = number === 1 ? quiz && ([quiz.bestScore, quiz.total] as const) : progress[moduleCheckId(number)];
  const lessons = lessonIds.map((id) => finished.has(id));
  const done = lessons.filter(Boolean).length;
  const total = lessons.length;
  return { number, lessons, done, total, state: done === 0 ? "off" : done === total ? "lit" : "warm", passed: !!check && passedCheck(check[0], check[1]) };
}

export function courseNetwork(course: CourseShape, basics: ProgressMap, progress: CourseProgress, quiz?: BasicsQuiz): Layer[] {
  return course.units.map((u) => ({
    number: u.number,
    title: u.title,
    neurons: u.modules.map((n) => moduleNeuron(course, n, basics, progress, quiz)),
  }));
}

/** How strong a neuron's signal to the next layer is: 0 (nothing done) to 1 (every lesson done). */
export const signal = (n: Neuron) => (n.total === 0 ? 0 : n.done / n.total);
