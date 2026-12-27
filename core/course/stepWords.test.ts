import { describe, expect, it } from "vitest";
import { COURSE } from "./catalog";
import { getModule } from "./catalog";
import { wordsForLesson } from "./stepWords";
import { WHAT_IS_AI_LESSON } from "../modules/what-is-ai/lesson";
import { REAL_WORLD_LESSON } from "../modules/ai-in-real-world/lesson";
import { PROS_CONS_LESSON } from "../modules/pros-vs-cons/lesson";
import { CODING_VS_AI_LESSON } from "../modules/coding-vs-ai/lesson";
import type { LessonStep } from "../lesson/types";

const LESSONS: { id: string; steps: readonly LessonStep[] }[] = [
  { id: "1.1", steps: WHAT_IS_AI_LESSON },
  { id: "1.2", steps: REAL_WORLD_LESSON },
  { id: "1.3", steps: PROS_CONS_LESSON },
  { id: "1.4", steps: CODING_VS_AI_LESSON },
  ...COURSE.flatMap((m) => m.lessons),
];
const all = LESSONS.map((l) => ({ ...l, words: wordsForLesson(l.id, l.steps) }));
const step = (body: string[], id = "a") => ({ id, title: "", body, check: { question: "", options: [] } }) as unknown as LessonStep;
const names = (lesson: string, body: string[]) => (wordsForLesson(lesson, [step(body)]).a ?? []).map((w) => w.term);

describe("the AI words students can tap", () => {
  it("points at the right letters in the right paragraph", () => {
    const body = ["No AI words here.", "The model learns."];
    const [w] = wordsForLesson("3.1", [step(body)]).a;
    expect(body[w.paragraph].slice(w.start, w.end)).toBe("model");
    expect(w).toMatchObject({ term: "Model", lesson: "7.1" });
  });

  it("links a word once per lesson, where it first appears", () => {
    const words = wordsForLesson("3.1", [step(["A model."], "a"), step(["The model again."], "b")]);
    expect(Object.keys(words)).toEqual(["a"]);
  });

  it("skips a word in the lesson that teaches it", () => {
    expect(names("7.1", ["The model learns."])).toEqual([]);
  });

  it("skips a word the sentence is already explaining", () => {
    expect(names("1.3", ["That copies the unfairness. This is called bias."])).toEqual([]);
  });

  it("skips words that mean something else", () => {
    expect(names("10.1", ["It's a bit like training a puppy."])).toEqual([]);
    expect(names("6.3", ["Color, weight, or softness."])).toEqual([]);
    expect(names("13.4", ["Copying a voice without permission can hurt."])).toEqual([]);
    expect(names("19.3", ["Data centers powered by wind."])).toEqual([]);
  });

  it("treats 'training data' as one word, not two", () => {
    expect(names("22.1", ["It works best on images like its training data."])).toEqual(["Training data"]);
  });

  it("keeps it to two per step, and drops the most common one", () => {
    expect(names("3.1", ["Data trains a neural network with weights."])).toEqual(["Neural network", "Weight"]);
  });

  it("finds words in most modules, and every one links to a real lesson", () => {
    const words = all.flatMap((l) => Object.values(l.words).flat());
    expect(words.length).toBeGreaterThan(80);
    for (const w of words) {
      const [m, n] = w.lesson.split(".").map(Number);
      expect(m === 1 ? n <= 4 : getModule(m)?.lessons.some((l) => l.number === n), w.lesson).toBe(true);
    }
  });
});
