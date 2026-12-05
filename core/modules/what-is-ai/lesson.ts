// The short lesson steps for Module 1, shown before the card sort.
// Each step = a few sentences + an optional picture-like example + one quick-check question.
// All text is written ahead of time. Edit the wording here; no code changes needed.

export interface CheckOption {
  id: string;
  text: string;
  correct: boolean;
  /** Shown after the student picks this option. Explain WHY, not just right/wrong. */
  feedback: string;
}

export interface QuickCheck {
  question: string;
  options: CheckOption[];
}

/** Optional example shown under the text. */
export type LessonVisual =
  | { kind: "compare"; items: { emoji: string; title: string; text: string }[] }
  | { kind: "chips"; items: { emoji: string; label: string; detail?: string }[] }
  | { kind: "guesses"; caption: string; items: { label: string; percent: number }[] };

export interface LessonStep {
  id: string;
  emoji: string;
  title: string;
  /** Paragraphs shown before the visual. Keep each one short. */
  body: string[];
  visual?: LessonVisual;
  /** Paragraphs shown after the visual (optional). */
  after?: string[];
  check: QuickCheck;
}

export const WHAT_IS_AI_LESSON: readonly LessonStep[] = [
  {
    id: "meet-ai",
    emoji: "🤖",
    title: "Meet AI",
    body: [
      "You've probably used AI today without noticing. It picks the videos you see, unlocks phones with your face, and answers questions in chatbots.",
      "AI (artificial intelligence) is a computer program that learns from examples so it can make guesses about new things.",
    ],
    check: {
      question: "Which of these best describes AI?",
      options: [
        {
          id: "robot",
          text: "A robot that thinks and feels like a person",
          correct: false,
          feedback:
            "Movies show AI that way, but real AI doesn't think or feel. Most AI has no robot body at all. It's a program on a computer or phone.",
        },
        {
          id: "learns",
          text: "A program that learns from examples to make guesses",
          correct: true,
          feedback: "Exactly. Learning from examples is the big idea of this whole module.",
        },
        {
          id: "electric",
          text: "Any machine that uses electricity",
          correct: false,
          feedback:
            "A toaster uses electricity, but it never learns anything. Being electronic doesn't make something AI.",
        },
      ],
    },
  },
  {
    id: "rules-vs-learning",
    emoji: "📋",
    title: "Rules vs. learning",
    body: [
      "Most computer programs follow rules a person wrote, like a recipe: \"When the oven reaches 350°, beep.\" They do the exact same thing every time.",
      "AI works differently. Nobody gives it every rule. It studies lots of examples and figures out the pattern itself.",
    ],
    visual: {
      kind: "compare",
      items: [
        {
          emoji: "📋",
          title: "Normal program",
          text: "A person writes every step. Same input, same result, every time.",
        },
        {
          emoji: "🧠",
          title: "AI",
          text: "Learns the pattern from examples, like how you learned what a dog looks like without a rulebook.",
        },
      ],
    },
    check: {
      question: "A programmer wants a computer to spot cats in photos. Why is writing rules for this so hard?",
      options: [
        {
          id: "too-many",
          text: "Cats come in so many colors, shapes, and poses that no list of rules covers them all",
          correct: true,
          feedback:
            "Right. \"Pointy ears and whiskers\" fails for a cat facing away. That's why people show AI thousands of cat photos instead.",
        },
        {
          id: "cant-follow",
          text: "Computers can't follow rules",
          correct: false,
          feedback:
            "Computers are great at following rules. The problem is that nobody can write enough rules to describe every cat.",
        },
        {
          id: "easy",
          text: "It isn't hard. Rules work perfectly for this.",
          correct: false,
          feedback:
            "Try it: \"has fur and four legs\" also describes dogs, foxes, and rabbits. Rules break fast on messy real-world things.",
        },
      ],
    },
  },
  {
    id: "data",
    emoji: "📚",
    title: "Data: what AI learns from",
    body: [
      "The examples an AI learns from are called data. Here are some examples of data different AIs learn from:",
    ],
    visual: {
      kind: "chips",
      items: [
        { emoji: "📧", label: "Emails people marked as spam", detail: "for a spam filter" },
        { emoji: "🎵", label: "Songs you skip or replay", detail: "for a music app" },
        { emoji: "📸", label: "Photos labeled \"cat\" or \"dog\"", detail: "for a photo app" },
        { emoji: "🗣️", label: "Hours of recorded speech", detail: "for a voice assistant" },
      ],
    },
    after: [
      "An AI is only as good as its data. Lots of varied examples lead to good guesses. Too few or one-sided examples lead to bad guesses.",
    ],
    check: {
      question:
        "An AI learned what dogs look like only from photos of golden retrievers. What will probably happen?",
      options: [
        {
          id: "perfect",
          text: "It will recognize every kind of dog perfectly",
          correct: false,
          feedback: "It never saw a chihuahua or a poodle, so it has no pattern for them.",
        },
        {
          id: "misses",
          text: "It might not recognize small or dark-colored dogs",
          correct: true,
          feedback:
            "Yes! It can only learn from what it was shown. One-sided data leads to unfair mistakes. This is called bias, and you'll see it again in Module 3.",
        },
        {
          id: "self-learn",
          text: "It will go learn about other dogs on its own",
          correct: false,
          feedback:
            "AI can't go out and find new examples by itself. If something isn't in its data, it can't learn it.",
        },
      ],
    },
  },
  {
    id: "guesses",
    emoji: "🎯",
    title: "AI makes guesses",
    body: [
      "AI doesn't know answers for sure. It makes its best guess based on patterns, and gives each guess a score for how confident it is.",
    ],
    visual: {
      kind: "guesses",
      caption: "What a photo app might think about a picture of a husky 🐕:",
      items: [
        { label: "Dog", percent: 81 },
        { label: "Wolf", percent: 17 },
        { label: "Cat", percent: 2 },
      ],
    },
    after: [
      "Usually the top guess is right. But sometimes AI is confidently wrong, which is why people should double-check answers that matter.",
    ],
    check: {
      question: "A homework chatbot gives you an answer that sounds very sure of itself. What should you do?",
      options: [
        {
          id: "trust",
          text: "Trust it, because AI is always right",
          correct: false,
          feedback:
            "AI can sound confident and still be wrong. It's guessing from patterns, not checking facts.",
        },
        {
          id: "check",
          text: "Check it against your notes, textbook, or teacher",
          correct: true,
          feedback:
            "Smart move. Treat AI like a helpful friend who's sometimes wrong, not like an answer key.",
        },
        {
          id: "never",
          text: "Never use AI for anything",
          correct: false,
          feedback: "AI can be really useful. The key is checking its work, especially when it matters.",
        },
      ],
    },
  },
  {
    id: "four-jobs",
    emoji: "🧰",
    title: "What AI does",
    body: ["Most AI you'll run into is doing one of four jobs:"],
    visual: {
      kind: "chips",
      items: [
        { emoji: "👀", label: "Recognize", detail: "faces, voices, handwriting" },
        { emoji: "👍", label: "Recommend", detail: "videos, songs, things to buy" },
        { emoji: "🔮", label: "Predict", detail: "traffic, weather, your next word" },
        { emoji: "✍️", label: "Create", detail: "chatbot answers, images, music" },
      ],
    },
    after: [
      "Chatbots like ChatGPT learned from huge amounts of writing. They write by predicting which words are likely to come next.",
    ],
    check: {
      question: "When YouTube picks your next video, which job is it doing?",
      options: [
        {
          id: "recognize",
          text: "Recognize",
          correct: false,
          feedback:
            "Recognizing means figuring out what something is, like a face. YouTube is choosing something you might like.",
        },
        {
          id: "recommend",
          text: "Recommend",
          correct: true,
          feedback:
            "Yes. It learned from what you and similar viewers watched, then suggests what you'll probably click.",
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
      "AI can seem magical, but it's really pattern-finding on a huge scale.",
      "It doesn't understand things the way you do, and it doesn't have feelings or opinions, even when it sounds like it does.",
    ],
    check: {
      question: "A chatbot says \"I love pizza!\" What's really going on?",
      options: [
        {
          id: "loves",
          text: "It actually loves pizza",
          correct: false,
          feedback: "It has never tasted anything. It doesn't have likes or feelings.",
        },
        {
          id: "patterns",
          text: "It learned that people often write sentences like that",
          correct: true,
          feedback:
            "Exactly. It copies patterns from human writing, so it sounds human without feeling anything.",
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
  "AI is a program that learns patterns from examples (data) instead of only following rules.",
  "AI is only as good as its data. One-sided data leads to unfair mistakes.",
  "AI makes guesses, not promises. Double-check answers that matter.",
  "AI doesn't think or feel. It copies patterns, even when it sounds human.",
];
