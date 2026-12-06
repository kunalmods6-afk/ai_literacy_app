// Learning goals for each lesson, written backward-design style: first what students should be
// able to do, then the evidence that shows it (a quick check, a challenge, or an activity).
// Also lists the AI4K12 "Big Ideas" and CSTA standards each lesson touches.
// Plain data: no React, so a future app (or a teacher view) can reuse it.
// Standard codes are marked verify: true. Check them against your state's list before quoting them.

import type { ModuleId } from "../modules/registry";

/** Bloom's taxonomy levels, lowest to highest. */
export const BLOOM_LEVELS = ["remember", "understand", "apply", "analyze", "evaluate", "create"] as const;
export type BloomLevel = (typeof BLOOM_LEVELS)[number];

/** The five AI4K12 Big Ideas (ai4k12.org). */
export type BigIdea =
  | "Perception"
  | "Representation & Reasoning"
  | "Learning"
  | "Natural Interaction"
  | "Societal Impact";

/** Where a goal is checked: a lesson quick check, a bonus challenge, or a lesson activity. */
export type Evidence =
  | { kind: "check"; stepId: string }
  | { kind: "challenge"; stepId: string }
  | { kind: "activity"; name: string };

export interface LearningGoal {
  /** Student-friendly, starts with a measurable verb. Shown as "I can ..." */
  text: string;
  bloom: BloomLevel;
  evidence: Evidence[];
}

export interface Standard {
  code: string;
  text: string;
  /** Always true for now: the team hasn't confirmed these with a teacher or state list. */
  verify: true;
}

export interface LessonCurriculum {
  goals: LearningGoal[];
  bigIdeas: BigIdea[];
  standards: Standard[];
}

// CSTA K-12 CS Standards (2017), level 2. Wording from public state copies of the standards.
const CSTA_2_IC_20: Standard = {
  code: "CSTA 2-IC-20",
  text: "Compare tradeoffs associated with computing technologies that affect people's everyday activities and career options.",
  verify: true,
};
const CSTA_2_IC_21: Standard = {
  code: "CSTA 2-IC-21",
  text: "Discuss issues of bias and accessibility in the design of existing technologies.",
  verify: true,
};
const CSTA_2_IC_23: Standard = {
  code: "CSTA 2-IC-23",
  text: "Describe tradeoffs between allowing information to be public and keeping information private and secure.",
  verify: true,
};
const CSTA_2_DA_09: Standard = {
  code: "CSTA 2-DA-09",
  text: "Refine computational models based on the data they have generated.",
  verify: true,
};

export const CURRICULUM: Record<ModuleId, LessonCurriculum> = {
  "what-is-ai": {
    goals: [
      {
        text: "explain that AI learns patterns from examples instead of only following rules",
        bloom: "understand",
        evidence: [
          { kind: "check", stepId: "meet-ai" },
          { kind: "check", stepId: "rules-vs-learning" },
        ],
      },
      {
        text: "sort everyday tech into AI or not AI, and say why",
        bloom: "analyze",
        evidence: [{ kind: "activity", name: "AI or not AI? card sort" }],
      },
      {
        text: "predict how one-sided data leads to unfair mistakes",
        bloom: "apply",
        evidence: [
          { kind: "check", stepId: "data" },
          { kind: "challenge", stepId: "data" },
        ],
      },
      {
        text: "explain why AI's answers are guesses that should be checked",
        bloom: "understand",
        evidence: [
          { kind: "check", stepId: "guesses" },
          { kind: "check", stepId: "not-magic" },
        ],
      },
    ],
    bigIdeas: ["Learning", "Perception", "Societal Impact"],
    standards: [CSTA_2_IC_21],
  },
  "ai-in-real-world": {
    goals: [
      {
        text: "identify how familiar apps use AI and what data they learn from",
        bloom: "remember",
        evidence: [
          { kind: "check", stepId: "apps-you-use" },
          { kind: "activity", name: "Company matching game" },
        ],
      },
      {
        text: "explain why companies use AI and why it still makes mistakes",
        bloom: "understand",
        evidence: [{ kind: "check", stepId: "why-companies" }],
      },
      {
        text: "judge the risks of using AI to make decisions about people",
        bloom: "evaluate",
        evidence: [
          { kind: "challenge", stepId: "why-companies" },
          { kind: "check", stepId: "studying" },
        ],
      },
      {
        text: "design an AI helper for a school problem: its job, its data, and what could go wrong",
        bloom: "create",
        evidence: [{ kind: "activity", name: "Design your AI helper" }],
      },
    ],
    bigIdeas: ["Learning", "Natural Interaction", "Societal Impact"],
    standards: [CSTA_2_IC_20, CSTA_2_IC_23],
  },
  "pros-vs-cons": {
    goals: [
      {
        text: "describe the kinds of jobs AI does well",
        bloom: "understand",
        evidence: [{ kind: "check", stepId: "good-at" }],
      },
      {
        text: "explain four limits of AI: mistakes, bias, privacy, and leaning on it too much",
        bloom: "understand",
        evidence: [
          { kind: "check", stepId: "can-be-wrong" },
          { kind: "check", stepId: "can-be-biased" },
          { kind: "check", stepId: "privacy" },
          { kind: "check", stepId: "over-relying" },
        ],
      },
      {
        text: "figure out which group a biased AI will treat unfairly",
        bloom: "analyze",
        evidence: [{ kind: "challenge", stepId: "can-be-biased" }],
      },
      {
        text: "decide if AI should do a job alone, with a human checking, or not at all, and give a reason",
        bloom: "evaluate",
        evidence: [{ kind: "activity", name: "Should AI do this?" }],
      },
    ],
    bigIdeas: ["Societal Impact", "Natural Interaction"],
    standards: [CSTA_2_IC_20, CSTA_2_IC_21, CSTA_2_IC_23],
  },
  "coding-vs-ai": {
    goals: [
      {
        text: "compare writing rules with training on examples",
        bloom: "understand",
        evidence: [
          { kind: "check", stepId: "two-ways" },
          { kind: "check", stepId: "rules-break" },
        ],
      },
      {
        text: "test a rule on real examples and find where it breaks",
        bloom: "analyze",
        evidence: [{ kind: "activity", name: "Be the programmer" }],
      },
      {
        text: "tell when a model memorized its examples instead of learning",
        bloom: "analyze",
        evidence: [
          { kind: "check", stepId: "training" },
          { kind: "challenge", stepId: "training" },
        ],
      },
      {
        text: "choose better training data to fix a model's mistakes",
        bloom: "apply",
        evidence: [{ kind: "check", stepId: "more-examples" }],
      },
    ],
    bigIdeas: ["Learning", "Representation & Reasoning"],
    standards: [CSTA_2_DA_09],
  },
};

/** The highest Bloom's level any goal in this lesson reaches. */
export function highestBloom(id: ModuleId): BloomLevel {
  const ranks = CURRICULUM[id].goals.map((g) => BLOOM_LEVELS.indexOf(g.bloom));
  return BLOOM_LEVELS[Math.max(...ranks)];
}
