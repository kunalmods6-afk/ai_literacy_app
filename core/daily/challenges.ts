// Daily challenges, written ahead of time (61 so far: each one comes up about every two months).
// To add more, add objects to this list. The day-picking logic (daily.ts) handles the rest,
// and every challenge is checked by daily.test.ts (one right answer, feedback on every option).

import type { DailyChallenge } from "./daily";
import { MORE_DAILY_CHALLENGES } from "./moreChallenges";

export const DAILY_CHALLENGES: readonly DailyChallenge[] = [
  {
    id: "dog-mop",
    emoji: "🐶",
    title: "Why did the AI call a dog a mop?",
    question: "A photo app labels a fluffy white dog as a \"mop.\" What's the most likely reason?",
    hint: "Think about what the app learned from. Did it see many dogs like this one?",
    options: [
      {
        id: "few-fluffy",
        text: "It saw very few fluffy dogs like this when learning",
        correct: true,
        feedback:
          "Yes! A fluffy white dog and a mop can look alike. With too few fluffy-dog examples, the AI guessed wrong. More varied data would help.",
      },
      {
        id: "joke",
        text: "The AI was making a joke about how fluffy the dog is",
        correct: false,
        feedback: "AI doesn't make jokes on purpose. It made its best guess from patterns, and the guess was wrong.",
      },
      {
        id: "typed",
        text: "Someone at the company typed \"mop\" for that photo by hand",
        correct: false,
        feedback: "Photo apps label millions of pictures automatically. No person typed this. The AI's pattern guessed wrong.",
      },
    ],
  },
  ...MORE_DAILY_CHALLENGES,
];
