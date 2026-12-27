// Finds the AI words in a lesson's reading steps, so students can tap one and see what it means.
// Each word is linked once per lesson, where it first appears, and never in the lesson that teaches
// it (the text already explains it there). Runs on the server: a lesson page gets only its own words.

import type { LessonStep } from "../lesson/types";
import { GLOSSARY } from "./glossary";

export interface StepWord {
  /** Which paragraph it's in, counting the step's `body` and then its `after`. */
  paragraph: number;
  start: number;
  end: number;
  term: string;
  meaning: string;
  /** The lesson that teaches it, like "7.2". */
  lesson: string;
}

interface Form {
  match: RegExp;
  /** Lessons where the same word means something else ("training a puppy") or is explained on the spot. */
  not?: string[];
  /** A clearer name for the card than the glossary's, when the glossary needs brackets. */
  show?: string;
}

// How each glossary term shows up inside a sentence. Terms that aren't here are never linked: kids
// already know them ("chatbot", "robot"), they only come up in the lesson that teaches them, or they
// nearly always mean something else ("pay attention", "spam filter").
const FORMS: Record<string, Form> = {
  Bias: { match: /\bbias(?:ed)?\b/i },
  "Black box": { match: /\bblack box(?:es)?\b/i, not: ["15.5"] },
  Cluster: { match: /\bcluster(?:s|ing)?\b/i },
  Confidence: { match: /\bconfidence scores?\b/i },
  "Decision tree": { match: /\bdecision trees?\b/i, not: ["8.1"] },
  Deepfake: { match: /\bdeepfakes?\b/i },
  Feature: { match: /\bfeatures?\b/i, not: ["12.5", "25.2"] },
  Feed: { match: /\bfeeds?\b/i },
  Hallucination: { match: /\bhallucinat(?:e|es|ed|ing|ions?)\b/i },
  Hype: { match: /\bhype\b/i },
  Label: { match: /\blabel(?:s|ed|ing)?\b/i, not: ["4.1", "8.5", "13.3", "18.4"] },
  "Machine learning": { match: /\bmachine learning\b/i },
  Misinformation: { match: /\bmisinformation\b/i },
  "Neural network": { match: /\bneural networks?\b/i },
  "Neuron (artificial)": { match: /\bneurons?\b/i, show: "Artificial neuron" },
  Overfitting: { match: /\boverfitting\b/i },
  // Only "permissions": the kind an app asks for, not a parent's or an artist's permission.
  Permission: { match: /\bpermissions\b/i },
  Pixel: { match: /\bpixels?\b/i },
  Prompt: { match: /\bprompts?\b/i },
  "Reinforcement learning": { match: /\breinforcement learning\b/i },
  "Screen reader": { match: /\bscreen readers?\b/i },
  Sensor: { match: /\bsensors?\b/i },
  Token: { match: /\btokens?\b/i },
  "Training data": { match: /\btraining data\b/i },
  Training: { match: /\btraining\b(?! (?:data|set))/i, not: ["1.4", "10.1"] },
  Weight: { match: /\bweights?\b/i, not: ["6.3", "21.1"] },
  // Common words last: when a step has several, the rarer ones win.
  Model: { match: /(?<!\bdiffusion )\bmodels?\b/i },
  Data: { match: /(?<!\btraining |\btest )\bdata\b(?! centers?)/i },
};

const TERMS = Object.entries(FORMS).map(([name, form]) => {
  const entry = GLOSSARY.find((g) => g.term === name);
  if (!entry) throw new Error(`"${name}" isn't in the glossary`);
  return { ...form, term: form.show ?? name, meaning: entry.meaning, lesson: entry.lesson };
});

/** More than this on one step and the text starts to look like a page of links. */
const MOST_PER_STEP = 2;

/** "This is called bias." The sentence is already saying what the word means. */
const JUST_DEFINED = /\bcalled (?:an? |the )?["“]?$/;

/** Every step's words, by step id. `lesson` is "7.3" (Module 1's four lessons are "1.1" to "1.4"). */
export function wordsForLesson(lesson: string, steps: readonly LessonStep[]): Record<string, StepWord[]> {
  const seen = new Set<string>();
  const out: Record<string, StepWord[]> = {};
  for (const step of steps) {
    const found: StepWord[] = [];
    const paragraphs = [...step.body, ...(step.after ?? [])];
    for (const t of TERMS) {
      if (t.lesson === lesson || seen.has(t.term) || t.not?.includes(lesson)) continue;
      const paragraph = paragraphs.findIndex((p) => t.match.test(p));
      if (paragraph < 0) continue;
      const hit = t.match.exec(paragraphs[paragraph])!;
      if (JUST_DEFINED.test(paragraphs[paragraph].slice(0, hit.index))) seen.add(t.term);
      else if (found.length < MOST_PER_STEP) {
        seen.add(t.term);
        found.push({ paragraph, start: hit.index, end: hit.index + hit[0].length, term: t.term, meaning: t.meaning, lesson: t.lesson });
      }
    }
    if (found.length > 0) out[step.id] = found.sort((a, b) => a.paragraph - b.paragraph || a.start - b.start);
  }
  return out;
}
