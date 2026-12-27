// "AI in one hour": eight big questions, each answered by one lesson, game or lab. This short list
// is safe to send to the browser; tour.test.ts checks every link and time against the real content.
//
// Links on the tour end in "?tour". That's how a lesson or game knows to point to the next question,
// so nothing new has to be saved about the student.

import type { GameScores } from "../games/progress";
import type { LabId, LabProgress } from "../lab/labs";

export interface TourStop {
  question: string;
  /** What you do to answer it, in a few words. */
  doing: string;
  minutes: number;
  type: "lesson" | "game" | "lab";
  /** A lesson like "2.2", a game like "history-buddy" or a lab like "draw". */
  id: string;
  href: string;
}

export const TOUR: readonly TourStop[] = [
  { question: "What counts as AI?", doing: "Sort everyday things", minutes: 9, type: "lesson", id: "1.1", href: "/modules/what-is-ai" },
  { question: "How does AI see?", doing: "Fool an image AI", minutes: 8, type: "lesson", id: "2.2", href: "/course/2/2" },
  { question: "Can you teach one?", doing: "Train your own", minutes: 10, type: "lab", id: "draw", href: "/lab/draw" },
  { question: "How do chatbots write?", doing: "Be the chatbot", minutes: 9, type: "lesson", id: "3.1", href: "/course/3/1" },
  { question: "Does it make things up?", doing: "Catch its mistakes", minutes: 4, type: "game", id: "history-buddy", href: "/games/history-buddy" },
  { question: "Is AI always fair?", doing: "Test one for bias", minutes: 6, type: "lesson", id: "5.2", href: "/course/5/2" },
  { question: "Is that photo real?", doing: "Check viral photos", minutes: 4, type: "game", id: "viral-photos", href: "/games/viral-photos" },
  { question: "When should you use it?", doing: "Help or cheat?", minutes: 3, type: "game", id: "help-or-cheat", href: "/games/help-or-cheat" },
];

export const tourHref = (stop: TourStop) => `${stop.href}?tour`;

/** Which stop a page is (0 to 7), or -1. */
export const stopAt = (path: string) => TOUR.findIndex((s) => s.href === path);

export interface TourSaved {
  lessonDone: (id: string) => boolean;
  games: GameScores;
  labs: LabProgress;
}

/** A lesson counts when it's finished, a game when it's been played, a lab after one challenge. */
export function isStopDone(stop: TourStop, saved: TourSaved): boolean {
  if (stop.type === "lesson") return saved.lessonDone(stop.id);
  if (stop.type === "game") return stop.id in saved.games;
  return (saved.labs[stop.id as LabId]?.length ?? 0) > 0;
}

export function tourStatus(saved: TourSaved) {
  const done = TOUR.map((s) => isStopDone(s, saved));
  const left = TOUR.filter((_, i) => !done[i]);
  return {
    done,
    count: TOUR.length - left.length,
    /** The first question they haven't answered, or null at the end. */
    next: left[0] ?? null,
    minutesLeft: left.reduce((sum, s) => sum + s.minutes, 0),
  };
}
