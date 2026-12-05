// Content for Lesson 1's "AI or not AI?" activity.
// Every answer and explanation is written ahead of time. Nothing is generated live.

export type SortChoice = "ai" | "not-ai";

export interface SortCard {
  id: string;
  name: string;
  /** Emoji used as the picture for now; can be swapped for a prepared image later. */
  emoji: string;
  answer: SortChoice;
  /** Shown after the student answers, right or wrong. */
  explanation: string;
}

export const WHAT_IS_AI_CARDS: readonly SortCard[] = [
  {
    id: "calculator",
    name: "Calculator",
    emoji: "🔢",
    answer: "not-ai",
    explanation:
      "A calculator follows exact math rules a person programmed. 2 + 2 is always 4. It never learns anything new.",
  },
  {
    id: "netflix",
    name: "Netflix show recommendations",
    emoji: "🍿",
    answer: "ai",
    explanation:
      "Netflix learns from what you and millions of others watch, then guesses what you'll like next. Learning from data is what makes it AI.",
  },
  {
    id: "light-switch",
    name: "Light switch",
    emoji: "💡",
    answer: "not-ai",
    explanation:
      "A light switch just connects or breaks a circuit. Flip it and the same thing happens every time. No learning, no decisions.",
  },
  {
    id: "voice-assistant",
    name: "Voice assistant (like Siri or Alexa)",
    emoji: "🗣️",
    answer: "ai",
    explanation:
      "Voice assistants learned to understand speech by studying huge amounts of recorded talking. That's why they can understand lots of different voices.",
  },
  {
    id: "spam-filter",
    name: "Email spam filter",
    emoji: "📧",
    answer: "ai",
    explanation:
      "Spam filters learn from millions of emails that people marked as spam, so they can catch new spam they've never seen before.",
  },
  {
    id: "microwave-timer",
    name: "Microwave timer",
    emoji: "⏲️",
    answer: "not-ai",
    explanation:
      "A microwave counts down the exact time you type in. It does the same thing every time and doesn't learn from you.",
  },
  {
    id: "face-unlock",
    name: "Face unlock on a phone",
    emoji: "📱",
    answer: "ai",
    explanation:
      "Face unlock learned what faces look like from lots of examples, so it can still recognize you with new glasses or a different haircut.",
  },
  {
    id: "alarm-clock",
    name: "Alarm clock",
    emoji: "⏰",
    answer: "not-ai",
    explanation:
      "An alarm clock rings at the time you set. It's following one simple rule, not learning or guessing.",
  },
  {
    id: "map-traffic",
    name: "Map app guessing traffic delays",
    emoji: "🗺️",
    answer: "ai",
    explanation:
      "Map apps learn from past traffic and live phone data to predict how long your trip will take. Predicting from patterns is a classic AI job.",
  },
  {
    id: "tv-remote",
    name: "TV remote",
    emoji: "📺",
    answer: "not-ai",
    explanation:
      "Each button on a remote sends one fixed signal to the TV. Press it 100 times and it does the exact same thing 100 times.",
  },
  {
    id: "chatbot",
    name: "Chatbot (like ChatGPT)",
    emoji: "💬",
    answer: "ai",
    explanation:
      "Chatbots learned from huge amounts of writing, then answer by predicting which words should come next. That's AI, even though it sounds like a person.",
  },
  {
    id: "elevator",
    name: "Elevator buttons",
    emoji: "🛗",
    answer: "not-ai",
    explanation:
      "Press 5 and it goes to floor 5. It follows simple rules a person programmed and never learns anything from its riders.",
  },
];
