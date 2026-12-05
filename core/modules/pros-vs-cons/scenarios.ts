// "Should AI do this?" for Lesson 3. For each scenario, students pick a decision
// (yes / only with a human checking / no), then the reason behind it.
// Content and grading live here so they're easy to edit and test.

export type Decision = "yes" | "human" | "no";

export const DECISIONS: readonly { id: Decision; emoji: string; label: string }[] = [
  { id: "yes", emoji: "✅", label: "Yes" },
  { id: "human", emoji: "👀", label: "Only with a human checking" },
  { id: "no", emoji: "⛔", label: "No" },
];

export interface ReasonOption {
  id: string;
  text: string;
  best: boolean;
}

export interface Scenario {
  id: string;
  emoji: string;
  /** Finishes the sentence "Should AI ..." */
  task: string;
  answer: Decision;
  reasons: ReasonOption[];
  /** Shown after answering. Explains the best decision. */
  explanation: string;
}

export const SCENARIOS: readonly Scenario[] = [
  {
    id: "movie",
    emoji: "🎬",
    task: "recommend a movie for you to watch tonight?",
    answer: "yes",
    reasons: [
      { id: "low-stakes", text: "If it's wrong, no big deal. You just pick another movie.", best: true },
      { id: "always-right", text: "AI always knows what you like.", best: false },
      { id: "private", text: "Movies are too private for AI.", best: false },
    ],
    explanation: "Low stakes, easy to fix. A bad recommendation costs you a few minutes, so AI is a fine choice here.",
  },
  {
    id: "spam",
    emoji: "📧",
    task: "filter spam out of your email?",
    answer: "yes",
    reasons: [
      { id: "too-many", text: "There are too many emails for a person to sort, and mistakes are easy to fix.", best: true },
      { id: "perfect", text: "Spam filters never make mistakes.", best: false },
      { id: "read", text: "Because people at the email company are reading everything anyway.", best: false },
    ],
    explanation: "Perfect AI job: tons of data, a clear pattern, and if it slips up you can check your spam folder.",
  },
  {
    id: "translate",
    emoji: "🍜",
    task: "translate a restaurant menu while you're on vacation?",
    answer: "yes",
    reasons: [
      { id: "helpful", text: "It's fast and helpful, and a small mistake won't hurt much.", best: true },
      { id: "flawless", text: "AI translation is always flawless.", best: false },
      { id: "learn", text: "So you never have to learn another language.", best: false },
    ],
    explanation:
      "A great everyday use. One tip: if you have a serious food allergy, double-check with the restaurant staff, because translations can be wrong.",
  },
  {
    id: "xray",
    emoji: "🩻",
    task: "look at X-rays to spot signs of disease?",
    answer: "human",
    reasons: [
      { id: "help-doctor", text: "AI can catch things fast, but mistakes are serious, so a doctor should confirm.", best: true },
      { id: "better", text: "AI is better than every doctor, so it should decide alone.", best: false },
      { id: "never-hospital", text: "AI should never be used in hospitals.", best: false },
    ],
    explanation:
      "AI is really useful here as a second set of eyes, but a wrong answer could hurt someone. A doctor should check and make the final call.",
  },
  {
    id: "grading",
    emoji: "📝",
    task: "grade your essay test and give your final grade?",
    answer: "human",
    reasons: [
      { id: "miss", text: "AI could give quick feedback, but it might miss creative ideas or be unfair, so a teacher should review.", best: true },
      { id: "faster", text: "AI is faster, so its grade is automatically right.", best: false },
      { id: "cant-read", text: "AI can't read essays at all.", best: false },
    ],
    explanation:
      "Grades matter to you, and AI can misjudge writing that's unusual or creative. AI can help, but your teacher should make the final call.",
  },
  {
    id: "news",
    emoji: "🗞️",
    task: "write news articles for a website?",
    answer: "human",
    reasons: [
      { id: "facts", text: "AI can make up facts, so a human editor needs to check everything first.", best: true },
      { id: "no-writing", text: "AI can't write sentences.", best: false },
      { id: "nobody-reads", text: "It doesn't matter because nobody believes the news anyway.", best: false },
    ],
    explanation:
      "AI can draft quickly, but it can \"hallucinate\" facts. Publishing false news can mislead thousands of people, so a person must check it.",
  },
  {
    id: "jail",
    emoji: "⚖️",
    task: "decide whether someone should go to jail?",
    answer: "no",
    reasons: [
      { id: "serious", text: "It's too serious, and AI can be biased. People's lives deserve human judgment.", best: true },
      { id: "slow", text: "AI would be too slow.", best: false },
      { id: "boring", text: "Judges would get bored.", best: false },
    ],
    explanation:
      "Some courts use AI tools to give suggestions, but studies have found that some of these tools can be biased. A decision this big should be made by people, not AI.",
  },
  {
    id: "book-report",
    emoji: "📚",
    task: "write your whole book report for you?",
    answer: "no",
    reasons: [
      { id: "learning", text: "You'd skip the learning, and it's probably against your teacher's rules.", best: true },
      { id: "bad-writer", text: "AI is a bad writer.", best: false },
      { id: "takes-long", text: "It would take AI too long.", best: false },
    ],
    explanation:
      "The point of a book report is practicing your own reading and thinking. AI can help you brainstorm or check grammar, but the report should be yours.",
  },
  {
    id: "sad",
    emoji: "💬",
    task: "be the only one you talk to when you're feeling sad?",
    answer: "no",
    reasons: [
      { id: "care", text: "AI doesn't actually understand or care. Trusted people can really help.", best: true },
      { id: "busy", text: "AI is too busy to answer.", best: false },
      { id: "mean", text: "AI will be mean to you.", best: false },
    ],
    explanation:
      "A chatbot can sound kind, but it doesn't feel anything and can give bad advice. When you're sad, talk to a friend, family member, teacher, or counselor.",
  },
];

export interface ScenarioResult {
  decisionCorrect: boolean;
  reasonCorrect: boolean;
  answer: Decision;
  bestReason: ReasonOption;
  explanation: string;
}

export function gradeScenario(scenario: Scenario, decision: Decision, reasonId: string): ScenarioResult {
  const bestReason = scenario.reasons.find((r) => r.best);
  if (!bestReason) throw new Error(`Scenario "${scenario.id}" has no best reason`);
  if (!scenario.reasons.some((r) => r.id === reasonId)) {
    throw new Error(`Unknown reason "${reasonId}" for scenario "${scenario.id}"`);
  }
  return {
    decisionCorrect: decision === scenario.answer,
    reasonCorrect: reasonId === bestReason.id,
    answer: scenario.answer,
    bestReason,
    explanation: scenario.explanation,
  };
}

/** One point for the right decision and one for the best reason. */
export function scenarioScore(results: readonly ScenarioResult[]): { correct: number; total: number } {
  const correct = results.reduce((n, r) => n + (r.decisionCorrect ? 1 : 0) + (r.reasonCorrect ? 1 : 0), 0);
  return { correct, total: results.length * 2 };
}

export function decisionLabel(d: Decision): string {
  return DECISIONS.find((x) => x.id === d)?.label ?? d;
}
