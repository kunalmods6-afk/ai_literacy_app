// The short lesson steps for Lesson 1, shown before the card sort.
// Each step = a few sentences + an optional example + one quick-check question (shapes in core/lesson/types.ts).
// All text is written ahead of time. Edit the wording here; no code changes needed.
// Reading level: ages 11–14. Short sentences. Each step ends in a question the student answers.

import type { LessonStep } from "../../lesson/types";

export const WHAT_IS_AI_LESSON: readonly LessonStep[] = [
  {
    id: "meet-ai",
    emoji: "🤖",
    title: "Meet AI",
    body: [
      "You've probably used AI today. It picks your next video. It unlocks a phone with a face. It answers questions in a chatbot.",
      "AI is a computer program that learns from examples. Then it uses what it learned to guess about new things.",
    ],
    check: {
      hint: "Look at the second sentence again. What does AI learn from?",
      question: "Your turn: which one best describes AI?",
      options: [
        {
          id: "robot",
          text: "A robot that thinks and feels like a person",
          correct: false,
          feedback:
            "That's movie AI. Real AI doesn't think or feel. Most AI has no robot body. It's just a program on a computer or phone.",
        },
        {
          id: "learns",
          text: "A program that learns from examples",
          correct: true,
          feedback: "Yes! Learning from examples is the big idea of this lesson.",
        },
        {
          id: "electric",
          text: "Any machine that uses electricity",
          correct: false,
          feedback: "A toaster uses electricity. But it never learns anything. So it isn't AI.",
        },
      ],
    },
  },
  {
    id: "rules-vs-learning",
    emoji: "📋",
    title: "Rules vs. learning",
    body: [
      "Most programs follow rules a person wrote. Press 30 seconds on a microwave, and it heats for 30 seconds. Every time.",
      "AI is different. Nobody writes every rule. It looks at lots of examples and finds the pattern itself.",
    ],
    visual: {
      kind: "compare",
      items: [
        {
          emoji: "📋",
          title: "Normal program",
          text: "A person writes every step. Same input, same result.",
        },
        {
          emoji: "🧠",
          title: "AI",
          text: "Finds the pattern from examples. That's how you learned what a dog looks like. No rulebook needed.",
        },
      ],
    },
    check: {
      hint: "Picture cats sleeping, jumping, and hiding in a box. Could one list of rules fit every one?",
      question: "Try it: you want a computer to spot cats in photos. Why is writing rules for this so hard?",
      options: [
        {
          id: "too-many",
          text: "Cats come in too many colors and shapes",
          correct: true,
          feedback:
            "Right. \"Pointy ears\" fails when a cat faces away. So people show AI thousands of cat photos instead.",
        },
        {
          id: "cant-follow",
          text: "Computers can't follow rules",
          correct: false,
          feedback:
            "Computers are great at rules. The problem is that no one can write enough rules for every cat.",
        },
        {
          id: "easy",
          text: "It isn't hard. A few good rules work fine for this.",
          correct: false,
          feedback:
            "Try one: \"fur and four legs.\" That also fits dogs, foxes, and rabbits. Rules break fast on messy real things.",
        },
      ],
    },
  },
  {
    id: "data",
    emoji: "📚",
    title: "Data: what AI learns from",
    body: ["The examples AI learns from are called data. Look at what these AIs learn from:"],
    visual: {
      kind: "chips",
      items: [
        { emoji: "📧", label: "Emails marked as spam", detail: "for a spam filter" },
        { emoji: "🎵", label: "Songs you skip or replay", detail: "for a music app" },
        { emoji: "📸", label: "Photos labeled \"cat\" or \"dog\"", detail: "for a photo app" },
        { emoji: "🗣️", label: "Hours of recorded speech", detail: "for a voice assistant" },
      ],
    },
    after: [
      "AI is only as good as its data. Lots of different examples? Good guesses. Too few, or all the same kind? Bad guesses.",
    ],
    check: {
      hint: "AI can only learn from what's in its data. What kind of dog was missing from these photos?",
      question:
        "Predict: an AI learned what dogs look like only from photos of golden retrievers. What will probably happen?",
      options: [
        {
          id: "perfect",
          text: "It will spot every kind of dog",
          correct: false,
          feedback: "It never saw a chihuahua or a poodle. So it has no pattern for them.",
        },
        {
          id: "misses",
          text: "It might miss small or dark-colored dogs",
          correct: true,
          feedback:
            "Yes! It only knows what it was shown. One-sided data causes unfair mistakes. That's called bias. You'll see it again in Lesson 3.",
        },
        {
          id: "self-learn",
          text: "It will go and find other dogs to learn from on its own",
          correct: false,
          feedback: "AI can't go find new examples by itself. If it's not in the data, it can't learn it.",
        },
      ],
    },
    challenge: {
      question:
        "Two photo apps learned to spot dogs. App A saw 1,000 photos of one breed. App B saw 1,000 photos of 50 breeds. Which will do better with your friend's poodle?",
      hint: "Both saw the same number of photos. What else is different?",
      options: [
        {
          id: "app-b",
          text: "App B, because its examples had more variety",
          correct: true,
          feedback: "Yes! Same amount of data, but App B saw many kinds of dogs. Variety matters as much as amount.",
        },
        {
          id: "app-a",
          text: "App A, because it became an expert on one breed",
          correct: false,
          feedback: "App A only knows one breed. A poodle looks different, so App A has no pattern for it.",
        },
        {
          id: "same",
          text: "They'll do the same, because both saw 1,000 photos",
          correct: false,
          feedback: "The amount is the same, but the variety isn't. App B saw poodle-like dogs. App A didn't.",
        },
      ],
    },
  },
  {
    id: "guesses",
    emoji: "🎯",
    title: "AI makes guesses",
    body: [
      "AI doesn't know answers for sure. It makes its best guess. It also gives each guess a score for how sure it is.",
    ],
    visual: {
      kind: "guesses",
      caption: "A photo app looks at a picture of a husky 🐕. Here's what it thinks:",
      items: [
        { label: "Dog", percent: 81 },
        { label: "Wolf", percent: 17 },
        { label: "Cat", percent: 2 },
      ],
    },
    after: ["The top guess is usually right. But AI can be sure and still be wrong. So check answers that matter."],
    check: {
      hint: "AI guesses from patterns. Can a guess be wrong even when it sounds sure?",
      question: "A homework chatbot gives you an answer. It sounds very sure. What should you do?",
      options: [
        {
          id: "trust",
          text: "Trust it. AI only sounds sure when it's right.",
          correct: false,
          feedback: "AI can sound sure and still be wrong. It's guessing from patterns, not checking facts.",
        },
        {
          id: "check",
          text: "Check it with your notes, textbook, or teacher",
          correct: true,
          feedback: "Smart move. Treat AI like a helpful friend who is sometimes wrong. It's not an answer key.",
        },
        {
          id: "never",
          text: "Never use AI for anything",
          correct: false,
          feedback: "AI can be really useful. Just check its work, especially when it matters.",
        },
      ],
    },
  },
  {
    id: "four-jobs",
    emoji: "🧰",
    title: "What AI does",
    body: ["Most AI you see does one of four jobs:"],
    visual: {
      kind: "chips",
      items: [
        { emoji: "👀", label: "Recognize", detail: "faces, voices, handwriting" },
        { emoji: "👍", label: "Recommend", detail: "videos, songs, things to buy" },
        { emoji: "🔮", label: "Predict", detail: "traffic, weather, your next word" },
        { emoji: "✍️", label: "Create", detail: "chatbot answers, images, music" },
      ],
    },
    after: ["Chatbots like ChatGPT learned from tons of writing. They write by guessing which word comes next."],
    check: {
      hint: "Is YouTube making something new, or choosing something for you?",
      question: "YouTube picks your next video. Which job is that?",
      options: [
        {
          id: "recognize",
          text: "Recognize",
          correct: false,
          feedback:
            "Recognize means figuring out what something is, like a face. YouTube is picking something you might like.",
        },
        {
          id: "recommend",
          text: "Recommend",
          correct: true,
          feedback:
            "Yes. It learned from what you and people like you watched. Then it suggests what you'll probably click.",
        },
        {
          id: "create",
          text: "Create",
          correct: false,
          feedback: "YouTube isn't making a new video. It's picking from videos that already exist.",
        },
      ],
    },
  },
  {
    id: "not-magic",
    emoji: "✨",
    title: "AI isn't magic",
    body: [
      "AI can seem like magic. Really, it's finding patterns in huge amounts of data.",
      "It doesn't understand things like you do. It has no feelings or opinions, even when it sounds like it does.",
    ],
    after: [
      "Next up: sort real things into AI or not AI. For each one, ask: does it learn from examples, or follow the same rule every time?",
    ],
    check: {
      hint: "Has a chatbot ever tasted food? Where did it learn to talk like that?",
      question: "A chatbot says \"I love pizza!\" What's really going on?",
      options: [
        {
          id: "loves",
          text: "It really loves pizza, just like many people do",
          correct: false,
          feedback: "It has never tasted anything. It has no likes or feelings.",
        },
        {
          id: "patterns",
          text: "It learned that people often write things like that",
          correct: true,
          feedback: "Exactly. It copies patterns from human writing. So it sounds human without feeling anything.",
        },
        {
          id: "person",
          text: "A real person is secretly typing",
          correct: false,
          feedback: "Nope, it's a program. That's how it can answer millions of people at once.",
        },
      ],
    },
  },
];

/** Shown on the results screen. */
export const WHAT_IS_AI_TAKEAWAYS: readonly string[] = [
  "AI is a program that learns patterns from examples (data). Normal programs only follow rules.",
  "AI is only as good as its data. One-sided data causes unfair mistakes.",
  "AI makes guesses, not promises. Check answers that matter.",
  "AI doesn't think or feel. It copies patterns, even when it sounds human.",
];
