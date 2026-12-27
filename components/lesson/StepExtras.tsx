"use client";

// Hands each reading step its picture and its tappable AI words. Both are worked out on the server
// (LessonExtras.tsx), so the lesson screens only have to ask for them by the step's name.

import { createContext, useContext, type ReactNode } from "react";
import type { StepWord } from "@/core/course/stepWords";

/** An AI word in the text, with a link to the lesson that teaches it. */
export type TapWord = StepWord & { href: string };

interface Extras {
  pictures: Record<string, ReactNode>;
  words: Record<string, TapWord[]>;
}

const Context = createContext<Extras>({ pictures: {}, words: {} });

export function StepExtras({ extras, children }: { extras: Extras; children: ReactNode }) {
  return <Context.Provider value={extras}>{children}</Context.Provider>;
}

/** The picture for a step, or undefined if it has none. */
export const useStepPicture = (step: string | undefined): ReactNode => useContext(Context).pictures[step ?? ""];

const NONE: TapWord[] = [];
/** The AI words a student can tap in a step. */
export const useStepWords = (step: string): TapWord[] => useContext(Context).words[step] ?? NONE;
