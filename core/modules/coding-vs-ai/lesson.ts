// The short lesson steps for Lesson 4, shown before "Be the programmer".
// Same shape as the other lessons (see core/lesson/types.ts). Edit the wording freely.

import type { LessonStep } from "../../lesson/types";

export const CODING_VS_AI_LESSON: readonly LessonStep[] = [
  {
    id: "two-ways",
    emoji: "🧑‍💻",
    title: "Two ways to teach a computer",
    body: [
      "There are two main ways to get a computer to do a job. You can write the rules yourself, or you can give it examples and let it find the rules.",
    ],
    visual: {
      kind: "compare",
      items: [
        {
          emoji: "📜",
          title: "Coding rules",
          text: "A programmer writes exact steps: \"IF the email says FREE MONEY, move it to spam.\"",
        },
        {
          emoji: "🧠",
          title: "Training AI",
          text: "Show it thousands of emails labeled \"spam\" or \"not spam,\" and it figures out the pattern.",
        },
      ],
    },
    check: {
      hint: "Training means learning from examples. Which choice has lots of examples?",
      question: "Which of these is training an AI, not writing rules?",
      options: [
        {
          id: "examples",
          text: "Showing a program 10,000 labeled photos of cats and dogs",
          correct: true,
          feedback: "Yes. Labeled examples are how AI learns. Nobody tells it the rules; it finds them.",
        },
        {
          id: "if-then",
          text: "Writing \"IF the temperature is over 75°, turn on the fan\"",
          correct: false,
          feedback: "That's a rule a person wrote. The program will do exactly that, every time, and never learn.",
        },
        {
          id: "calculator",
          text: "Programming a calculator to add numbers",
          correct: false,
          feedback: "Adding follows exact math rules, so normal code works perfectly. No training needed.",
        },
      ],
    },
  },
  {
    id: "rules-break",
    emoji: "💥",
    title: "Why rules break",
    body: [
      "Rules work great when the world is neat, like math. But the real world is messy.",
      "Say you write the rule \"IF an email contains FREE, it's spam.\" Then your coach emails about \"free throw practice,\" and it lands in spam. Every rule you add creates new exceptions.",
    ],
    check: {
      hint: "Rules work when the steps never change. Which problem always works the same way?",
      question: "Rules work best for which kind of problem?",
      options: [
        {
          id: "neat",
          text: "Problems with clear, exact steps, like converting inches to centimeters",
          correct: true,
          feedback: "Right. When the steps never change, normal code is simple, fast, and always right.",
        },
        {
          id: "messy",
          text: "Messy problems, like recognizing faces in photos",
          correct: false,
          feedback: "Faces change with lighting, angles, glasses, and haircuts. No list of rules can cover them all.",
        },
        {
          id: "any",
          text: "Every problem. Rules never break.",
          correct: false,
          feedback: "Remember the \"free throw practice\" email? Rules break as soon as something unexpected shows up.",
        },
      ],
    },
  },
  {
    id: "training",
    emoji: "🏋️",
    title: "How training works",
    body: ["Training an AI happens in three steps:"],
    visual: {
      kind: "chips",
      items: [
        { emoji: "🏷️", label: "1. Collect labeled examples", detail: "photos tagged \"cat\" or \"dog\"" },
        { emoji: "🔁", label: "2. Guess, check, adjust", detail: "it guesses, sees if it was right, and tweaks itself, thousands of times" },
        { emoji: "🧪", label: "3. Test on new examples", detail: "photos it has never seen, to check that it really learned" },
      ],
    },
    after: [
      "The thing that gets trained is called a model. After training, the model can make guesses about new things on its own.",
    ],
    check: {
      hint: "Think about tests at school. Why does your teacher use new questions instead of the homework ones?",
      question: "Why do we test the model on examples it has never seen?",
      options: [
        {
          id: "really-learned",
          text: "To check that it learned the pattern, not just memorized the examples",
          correct: true,
          feedback:
            "Exactly. Memorizing answers isn't learning, for AI or for you. New examples show whether it can handle the real world.",
        },
        {
          id: "faster",
          text: "To make it train faster",
          correct: false,
          feedback: "Testing doesn't speed up training. It checks whether the training actually worked.",
        },
        {
          id: "no-reason",
          text: "There's no reason. Testing on the same examples works just as well.",
          correct: false,
          feedback: "A model can score 100% on examples it memorized and still fail on new ones. That's why we test on fresh data.",
        },
      ],
    },
    challenge: {
      question:
        "A model got 100% right on its training photos, but only 55% on new photos. What happened?",
      hint: "Think about a student who memorizes the homework answers, then sees new questions on the test.",
      options: [
        {
          id: "memorized",
          text: "It memorized the training photos instead of learning the pattern",
          correct: true,
          feedback:
            "Yes. Acing the examples it already saw doesn't mean it learned. The new photos showed it can't handle the real world yet.",
        },
        {
          id: "broken-test",
          text: "The new photos must be broken",
          correct: false,
          feedback: "The new photos are the honest test. A big drop on new examples means the model memorized instead of learning.",
        },
        {
          id: "great",
          text: "It's a great model, since it got 100%",
          correct: false,
          feedback: "100% on photos it already saw doesn't count. What matters is how it does on photos it has never seen.",
        },
      ],
    },
  },
  {
    id: "more-examples",
    emoji: "📈",
    title: "More (and better) examples",
    body: [
      "A model gets better with more examples, and especially with more variety: different breeds, colors, angles, and lighting.",
      "But even a well-trained model makes some mistakes. That's normal. The goal is to make it right most of the time, and to know when a human should check.",
    ],
    check: {
      hint: "From Lesson 1: AI only knows what it was shown. What kind of photo is it missing?",
      question: "Your cat-vs-dog model keeps calling small dogs \"cat.\" What's the best fix?",
      options: [
        {
          id: "more-small-dogs",
          text: "Train it with more photos of small dogs",
          correct: true,
          feedback: "Yes! It probably didn't see enough small dogs. Adding the missing kind of example is the usual fix.",
        },
        {
          id: "rule",
          text: "Add a rule: \"small animals are cats\"",
          correct: false,
          feedback: "That rule would make the small-dog problem even worse. Better examples are the fix.",
        },
        {
          id: "give-up",
          text: "Give up. AI can't tell cats from dogs.",
          correct: false,
          feedback: "AI can be very good at this. It just needs the right examples to learn from.",
        },
      ],
    },
  },
];

export const CODING_VS_AI_TAKEAWAYS: readonly string[] = [
  "Normal code follows rules a person writes. It's perfect for neat problems, like math.",
  "Rules break on messy real-world things, like photos, because there are too many exceptions.",
  "AI is trained: labeled examples, then guess-check-adjust, then a test on new examples.",
  "More varied examples make a model better, but it will still make some mistakes.",
];
