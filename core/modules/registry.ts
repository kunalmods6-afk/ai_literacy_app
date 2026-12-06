// The modules and the lessons inside them, shown on the /modules page.
// Plain data: no React, so a future mobile app can reuse it.
//
// Naming note: in the code, each lesson still has a "module id" (ModuleId, MODULES) because
// saved progress and page URLs use those ids. Students see them as "Lesson 1-4" inside one module.

export type ModuleId = "what-is-ai" | "ai-in-real-world" | "pros-vs-cons" | "coding-vs-ai";

/** End-of-module quizzes. Content lives in core/quiz/. */
export type QuizId = "ai-basics";

export interface ModuleInfo {
  id: ModuleId;
  number: number;
  title: string;
  summary: string;
  /** Emoji shown on the module card. */
  icon: string;
  available: boolean;
}

export const MODULES: readonly ModuleInfo[] = [
  {
    id: "what-is-ai",
    icon: "🧠",
    number: 1,
    title: "What is AI?",
    summary: "Learn what AI is, how it learns, and where it shows up. Then sort everyday things into AI or not AI.",
    available: true,
  },
  {
    id: "ai-in-real-world",
    icon: "🌍",
    number: 2,
    title: "AI in the Real World",
    summary: "See how apps you use every day rely on AI, then design your own AI helper.",
    available: true,
  },
  {
    id: "pros-vs-cons",
    icon: "⚖️",
    number: 3,
    title: "Pros vs Cons",
    summary: "What AI is great at, where it goes wrong, and when a human should check.",
    available: true,
  },
  {
    id: "coding-vs-ai",
    icon: "🧪",
    number: 4,
    title: "Coding vs AI",
    summary: "See how AI learns from examples. Then write your own rules and watch them break.",
    available: true,
  },
];

export interface CourseModule {
  title: string;
  summary: string;
  icon: string;
  lessons: readonly ModuleInfo[];
  /** The quiz at the end of this module, if it has one. */
  quizId?: QuizId;
}

/** For now there is one module, and the four lessons above live inside it. */
export const COURSE_MODULES: readonly CourseModule[] = [
  {
    title: "AI Basics",
    icon: "🤖",
    summary: "What AI is, where you meet it, when to trust it, and how it learns. Four short lessons.",
    lessons: MODULES,
    quizId: "ai-basics",
  },
];

export function isModuleId(value: string): value is ModuleId {
  return MODULES.some((m) => m.id === value);
}
