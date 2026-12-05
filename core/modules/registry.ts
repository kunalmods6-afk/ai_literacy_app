// The list of learning modules shown on the home page.
// Plain data: no React, so a future mobile app can reuse it.

export type ModuleId = "what-is-ai" | "ai-in-real-world" | "pros-vs-cons" | "coding-vs-ai";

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
    available: false,
  },
  {
    id: "pros-vs-cons",
    icon: "⚖️",
    number: 3,
    title: "Pros vs Cons",
    summary: "What AI is great at, where it goes wrong, and when a human should check.",
    available: false,
  },
  {
    id: "coding-vs-ai",
    icon: "🧪",
    number: 4,
    title: "Coding vs AI",
    summary: "Write rules, watch them break, then train a tiny AI that learns from examples.",
    available: false,
  },
];

export function isModuleId(value: string): value is ModuleId {
  return MODULES.some((m) => m.id === value);
}
