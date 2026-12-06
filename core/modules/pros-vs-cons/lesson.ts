// The short lesson steps for Lesson 3, shown before "Should AI do this?".
// Same shape as the other lessons (see core/lesson/types.ts). Edit the wording freely.

import type { LessonStep } from "../../lesson/types";

export const PROS_CONS_LESSON: readonly LessonStep[] = [
  {
    id: "good-at",
    emoji: "💪",
    title: "What AI is great at",
    body: ["AI shines at jobs that involve huge amounts of data and lots of repeating:"],
    visual: {
      kind: "chips",
      items: [
        { emoji: "⚡", label: "Speed", detail: "checks millions of things in seconds" },
        { emoji: "🔁", label: "Never gets tired", detail: "does the same task all day and night" },
        { emoji: "🔍", label: "Spotting patterns", detail: "like helping doctors notice problems in medical scans" },
        { emoji: "🌐", label: "Translating", detail: "turns text into dozens of languages instantly" },
      ],
    },
    check: {
      hint: "AI shines with huge amounts of data and a pattern to look for. Which job has both?",
      question: "Which job is AI especially good at?",
      options: [
        {
          id: "fraud",
          text: "Checking millions of credit card purchases for anything suspicious",
          correct: true,
          feedback: "Yes. Huge amounts of data and a pattern to look for: that's exactly where AI shines.",
        },
        {
          id: "fair",
          text: "Deciding who's right in an argument between two friends",
          correct: false,
          feedback:
            "That takes understanding feelings, history, and fairness. AI doesn't understand people the way you do.",
        },
        {
          id: "feel",
          text: "Knowing how you feel today",
          correct: false,
          feedback: "AI can't feel or truly understand emotions. The people in your life are much better at this.",
        },
      ],
    },
  },
  {
    id: "can-be-wrong",
    emoji: "❌",
    title: "Limit 1: AI can be wrong",
    body: [
      "Remember, AI makes guesses. Chatbots sometimes make up facts, quotes, or even sources that don't exist, and they say it in a confident voice.",
      "This is sometimes called \"hallucinating.\" The AI isn't lying on purpose. It's predicting words that sound right, whether or not they're true.",
    ],
    check: {
      hint: "Chatbots predict words that sound right. Where could you find out if the quote is real?",
      question:
        "A chatbot gives you a quote from a book for your report, with a page number. What's the best move?",
      options: [
        {
          id: "check",
          text: "Find the quote in the actual book before using it",
          correct: true,
          feedback:
            "Exactly. Chatbots sometimes invent quotes and page numbers that look real. Always check the original source.",
        },
        {
          id: "use",
          text: "Use it. It has a page number, so it must be real.",
          correct: false,
          feedback: "A made-up quote can come with a made-up page number too. Looking official doesn't make it true.",
        },
        {
          id: "ask-again",
          text: "Ask the chatbot if it's sure",
          correct: false,
          feedback:
            "It might just say \"yes!\" Chatbots can be confidently wrong. Checking the real book is the only way to know.",
        },
      ],
    },
  },
  {
    id: "can-be-biased",
    emoji: "⚖️",
    title: "Limit 2: AI can be unfair",
    body: [
      "AI learns from data made by people. If the data is one-sided or unfair, the AI copies that unfairness. This is called bias.",
      "Real example: researchers found that some face recognition systems made more mistakes on people with darker skin, because they learned mostly from photos of lighter-skinned faces.",
    ],
    check: {
      hint: "AI doesn't have feelings. So where do unfair results come from?",
      question: "Why might an AI treat some people unfairly?",
      options: [
        {
          id: "data",
          text: "It learned from data that was one-sided or unfair",
          correct: true,
          feedback: "Right. An AI is only as fair as its data. That's why the people building it need to test it on everyone.",
        },
        {
          id: "mean",
          text: "It decided to be mean",
          correct: false,
          feedback: "AI doesn't have feelings or intentions. Unfair results come from unfair or incomplete data.",
        },
        {
          id: "impossible",
          text: "It can't. Computers are always fair.",
          correct: false,
          feedback: "Computers repeat the patterns in their data, including unfair ones. Being a computer doesn't make it fair.",
        },
      ],
    },
    challenge: {
      question:
        "A voice assistant learned mostly from recordings of adults. Who will it probably understand the worst?",
      hint: "Whose voices were missing from its data?",
      options: [
        {
          id: "kids",
          text: "Kids, because their voices sound different and were missing from the data",
          correct: true,
          feedback: "Right. Kids' voices are higher and they say things differently. Missing data means more mistakes for that group.",
        },
        {
          id: "adults",
          text: "Adults, because it heard them too many times",
          correct: false,
          feedback: "Hearing lots of adults makes it better at adults, not worse. The group it rarely heard is the one it struggles with.",
        },
        {
          id: "everyone",
          text: "Everyone the same, because computers treat everyone equally",
          correct: false,
          feedback: "An AI copies the patterns in its data. If a group is missing from the data, the AI does worse for that group.",
        },
      ],
    },
  },
  {
    id: "privacy",
    emoji: "🔒",
    title: "Limit 3: Privacy",
    body: [
      "AI apps run on data, and a lot of that data comes from users like you. Many AI apps save what you type, and some use it to train their AI.",
      "So treat a chatbot like a public place: don't share your full name, address, school, passwords, or photos of your friends.",
    ],
    check: {
      hint: "Treat a chatbot like a public place. Which one would you be okay with a stranger seeing?",
      question: "Which of these is safe to type into a chatbot?",
      options: [
        {
          id: "homework",
          text: "\"Explain photosynthesis in simple words\"",
          correct: true,
          feedback: "Safe. It's a general question with no personal information.",
        },
        {
          id: "address",
          text: "Your full name, school, and home address",
          correct: false,
          feedback: "Never share this. It could be saved, and it's exactly the kind of info strangers shouldn't have.",
        },
        {
          id: "secret",
          text: "A secret your friend told you",
          correct: false,
          feedback: "That's your friend's private information. Once you type it, you can't control where it goes.",
        },
      ],
    },
  },
  {
    id: "over-relying",
    emoji: "😴",
    title: "Limit 4: Leaning on it too much",
    body: [
      "If AI does all your thinking, you stop building your own skills, like writing, problem-solving, and checking facts.",
      "For important decisions, the best choice is often a team: AI does the fast work, and a human checks it and makes the final call. In the next activity, you'll decide when that's needed.",
    ],
    check: {
      hint: "What are essays supposed to help you get better at?",
      question: "Your friend uses AI to write every essay. What's the biggest problem?",
      options: [
        {
          id: "skills",
          text: "They're not learning how to write or think it through themselves",
          correct: true,
          feedback:
            "Yes. Essays are practice for your brain. Skipping the practice means skipping the learning, and it may break school rules.",
        },
        {
          id: "slow",
          text: "AI is too slow at writing essays",
          correct: false,
          feedback: "AI writes very fast. The problem is that your friend isn't learning anything.",
        },
        {
          id: "no-problem",
          text: "No problem. That's what AI is for.",
          correct: false,
          feedback: "AI can help you brainstorm or check your work, but if it does everything, you don't build the skill.",
        },
      ],
    },
  },
];

/** Shown on the results screen. */
export const PROS_CONS_TAKEAWAYS: readonly string[] = [
  "AI is great at fast, repetitive jobs with lots of data.",
  "AI can be wrong, even when it sounds sure. Check important facts.",
  "AI can be unfair if it learned from one-sided data.",
  "Protect your privacy: don't share personal info with AI apps.",
  "For serious decisions, a human should check AI's work and make the final call.",
];
