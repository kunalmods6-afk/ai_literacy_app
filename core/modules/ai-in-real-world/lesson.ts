// The short lesson steps for Lesson 2, shown before the matching game.
// Same shape as Lesson 1's lesson (see core/lesson/types.ts). Edit the wording freely.

import type { LessonStep } from "../../lesson/types";

export const REAL_WORLD_LESSON: readonly LessonStep[] = [
  {
    id: "apps-you-use",
    emoji: "📱",
    title: "AI inside the apps you use",
    body: [
      "Big companies use AI to make their apps feel like they know you. Each one learns from data, just like you saw in Lesson 1.",
    ],
    visual: {
      kind: "chips",
      items: [
        { emoji: "🍿", label: "Recommendations", detail: "learns from what you watch, then suggests more" },
        { emoji: "🗺️", label: "Maps", detail: "learns from traffic to predict the fastest route" },
        { emoji: "📧", label: "Spam filters", detail: "learns from emails people reported as spam" },
        { emoji: "📸", label: "Photo apps", detail: "learns to recognize faces, pets, and places" },
      ],
    },
    check: {
      hint: "Remember Lesson 1: what does an AI need so it can learn?",
      question: "Why does a streaming app keep track of what you watch?",
      options: [
        {
          id: "data",
          text: "It's data the AI learns from, so it can recommend shows you'll like",
          correct: true,
          feedback:
            "Right. Your watch history is the AI's data. The more you watch, the better its guesses get (and the more it knows about you).",
        },
        {
          id: "storage",
          text: "To save space on your device",
          correct: false,
          feedback: "Tracking what you watch doesn't save space. It gives the AI examples to learn from.",
        },
        {
          id: "nothing",
          text: "It doesn't. Apps only show the same list to everyone.",
          correct: false,
          feedback:
            "Compare your home screen with a friend's. They're probably different, because the AI learned what each of you likes.",
        },
      ],
    },
  },
  {
    id: "why-companies",
    emoji: "🏢",
    title: "Why companies use AI",
    body: [
      "Billions of emails get sent every day. No team of people could read them all to catch spam. AI can sort them in a split second.",
      "That's the main reason companies use AI: it handles huge amounts of data quickly. It also makes mistakes sometimes, like sending a real email to your spam folder.",
    ],
    check: {
      hint: "Could people read billions of emails? And does AI ever guess wrong?",
      question: "An email from your coach ends up in your spam folder. What happened?",
      options: [
        {
          id: "guess",
          text: "The spam filter guessed wrong, because AI makes mistakes",
          correct: true,
          feedback:
            "Yes. The email looked a bit like spam to the AI's pattern. That's why it's worth checking your spam folder now and then.",
        },
        {
          id: "coach-spam",
          text: "Your coach must be sending spam",
          correct: false,
          feedback: "Probably not! AI filters make wrong guesses sometimes, even on real emails.",
        },
        {
          id: "person",
          text: "A worker at the email company read it and decided it was spam",
          correct: false,
          feedback: "There are far too many emails for people to read. An AI made that guess automatically.",
        },
      ],
    },
    challenge: {
      question:
        "A school wants an AI to flag essays that might be copied. What's the biggest risk?",
      hint: "Remember the coach's email in the spam folder. Can this AI guess wrong too?",
      options: [
        {
          id: "false-flag",
          text: "It could wrongly flag a student who wrote their own essay, so a teacher should check",
          correct: true,
          feedback:
            "Exactly. AI makes mistakes, and here a mistake could get an honest student in trouble. A human should check before anything happens.",
        },
        {
          id: "slow",
          text: "It will be too slow to check all the essays",
          correct: false,
          feedback: "Speed is AI's strength. It can check every essay fast. The real risk is a wrong guess about a real person.",
        },
        {
          id: "no-risk",
          text: "There's no risk, because AI doesn't make mistakes",
          correct: false,
          feedback: "Like the spam filter, this AI will sometimes guess wrong. That's why a person should look before deciding.",
        },
      ],
    },
  },
  {
    id: "studying",
    emoji: "📖",
    title: "AI for studying",
    body: [
      "AI can be a great study buddy. You can ask it to explain a confusing topic in simpler words, or to quiz you on your class notes.",
      "But if AI does your homework for you, you don't learn anything, and it might be wrong. Always follow your teacher's rules about using AI.",
    ],
    check: {
      hint: "Which choice keeps YOU doing the thinking, and checks the AI's work?",
      question: "Which is the smartest way to use AI to get ready for a science test?",
      options: [
        {
          id: "quiz",
          text: "Ask it to quiz you on your notes, then check its answers in your textbook",
          correct: true,
          feedback: "Perfect. You do the thinking, the AI helps you practice, and you double-check its work.",
        },
        {
          id: "copy",
          text: "Have it answer the worksheet, then copy the answers",
          correct: false,
          feedback:
            "Then the AI learned the material instead of you. On the test, you won't have it. Its answers might also be wrong.",
        },
        {
          id: "skip",
          text: "Skip studying, since AI can answer anything",
          correct: false,
          feedback: "You can't bring AI into the test, and AI makes mistakes. Your own understanding is what counts.",
        },
      ],
    },
  },
  {
    id: "creating",
    emoji: "🎨",
    title: "AI for making things",
    body: ["People your age use AI to make things, not just to look things up:"],
    visual: {
      kind: "chips",
      items: [
        {
          emoji: "💻",
          label: "Vibecoding",
          detail: "describe an app or game in plain words and AI writes the code",
        },
        { emoji: "✉️", label: "Drafting emails", detail: "like a polite note to a teacher or coach" },
        { emoji: "💡", label: "Brainstorming", detail: "ideas for stories, art, or science projects" },
        { emoji: "🎵", label: "Creative projects", detail: "music, drawings, and videos" },
      ],
    },
    after: [
      "Heads up: many AI tools require you to be at least 13, and some need a parent's permission. Ask an adult before signing up for one.",
    ],
    check: {
      hint: "The word mixes \"vibe\" (an idea or feeling) and \"coding.\" Who writes the code?",
      question: "What is vibecoding?",
      options: [
        {
          id: "describe",
          text: "Describing what you want in plain words and letting AI write the code",
          correct: true,
          feedback:
            "Yes. You still need to test the result and fix what's wrong, so knowing a little coding helps a lot.",
        },
        {
          id: "music",
          text: "Coding while listening to music",
          correct: false,
          feedback: "Ha, that's just coding with good vibes! Vibecoding means letting AI write code from your description.",
        },
        {
          id: "no-computer",
          text: "Writing code without a computer",
          correct: false,
          feedback: "Vibecoding uses a computer and an AI tool. You describe the app, and the AI writes the code.",
        },
      ],
    },
  },
];

/** Shown on the results screen. */
export const REAL_WORLD_TAKEAWAYS: readonly string[] = [
  "Apps like Netflix, Google Maps, and Gmail use AI that learns from data, including your data.",
  "Companies use AI because it handles huge amounts of data fast, but it still makes mistakes.",
  "AI can help you study and create, as long as you do the thinking and check its work.",
  "Building a good AI means thinking about its data and what could go wrong before it's used.",
];
