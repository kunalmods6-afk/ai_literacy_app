// The end-of-module quiz for AI Basics (Lessons 1-4). 12 questions, 3 per lesson.
// The scenarios are NEW (not copies of the lesson quick checks), so the quiz shows whether
// students can use what they learned, not just remember it. Each question notes the learning
// goal it checks (see core/curriculum/goals.ts). All answers and feedback are written ahead of time.

import type { Quiz } from "./quiz";

export const AI_BASICS_QUIZ: Quiz = {
  id: "ai-basics",
  title: "AI Basics quiz",
  questions: [
    // --- Lesson 1: What is AI? ---
    {
      // Goal: explain that AI learns patterns from examples (understand)
      id: "music-app",
      lessonId: "what-is-ai",
      question: "A music app starts suggesting songs like the ones you replay. What is it doing?",
      options: [
        {
          id: "one-rule",
          text: "Following one rule a person wrote just for you",
          correct: false,
          feedback: "Nobody writes rules for each listener. The AI learned from your examples on its own.",
        },
        {
          id: "pattern",
          text: "Learning a pattern from what you listen to",
          correct: true,
          feedback: "Yes. Your replays are examples. The AI finds the pattern and guesses what you'll like next.",
        },
        {
          id: "random",
          text: "Picking songs at random",
          correct: false,
          feedback: "If it were random, the songs wouldn't match what you like. It's using your replays as data.",
        },
      ],
    },
    {
      // Goal: sort everyday tech into AI or not AI (analyze)
      id: "which-is-ai",
      lessonId: "what-is-ai",
      question: "Which one is AI?",
      options: [
        {
          id: "filter",
          text: "A face filter that finds your eyes in any photo",
          correct: true,
          feedback: "Right. It learned what eyes look like from lots of faces, so it can find them in photos it's never seen.",
        },
        {
          id: "timer",
          text: "A microwave timer",
          correct: false,
          feedback: "A timer counts down the same way every time. It follows a rule and never learns.",
        },
        {
          id: "lights",
          text: "Lights that turn on at 7 p.m. every night",
          correct: false,
          feedback: "That's one fixed rule: at 7 p.m., turn on. Nothing is learned from examples.",
        },
      ],
    },
    {
      // Goal: predict how one-sided data leads to unfair mistakes (apply)
      id: "handwriting",
      lessonId: "what-is-ai",
      question:
        "A handwriting app learned only from adults' neat handwriting. What will probably happen when a 6th grader writes quickly?",
      options: [
        {
          id: "perfect",
          text: "It will read it perfectly",
          correct: false,
          feedback: "It only learned neat adult writing. Writing that looks different is harder for it.",
        },
        {
          id: "learn-itself",
          text: "It will instantly teach itself kids' handwriting",
          correct: false,
          feedback: "AI can't go find new examples by itself. It needs people to give it more varied data.",
        },
        {
          id: "more-mistakes",
          text: "It will make more mistakes reading it",
          correct: true,
          feedback: "Yes. Quick kid handwriting wasn't in its data, so it has no good pattern for it.",
        },
      ],
    },

    // --- Lesson 2: AI in the Real World ---
    {
      // Goal: identify how apps use AI and what data they learn from (remember)
      id: "traffic",
      lessonId: "ai-in-real-world",
      question: "A map app warns you about traffic ahead. What data did it most likely learn from?",
      options: [
        {
          id: "homework",
          text: "Your homework",
          correct: false,
          feedback: "Homework has nothing to do with traffic. Map apps learn from where and how fast phones are moving.",
        },
        {
          id: "phones",
          text: "Speed and location data from lots of phones on the road",
          correct: true,
          feedback: "Right. When many phones slow down in one spot, the AI learns there's traffic there.",
        },
        {
          id: "same-every-day",
          text: "Nothing. It shows the same traffic every day.",
          correct: false,
          feedback: "Traffic changes every day. The app keeps learning from fresh location data.",
        },
      ],
    },
    {
      // Goal: explain why companies use AI and why it still makes mistakes (understand)
      id: "bank",
      lessonId: "ai-in-real-world",
      question: "Why would a bank use AI to watch for stolen credit cards?",
      options: [
        {
          id: "never-wrong",
          text: "Because AI never makes mistakes",
          correct: false,
          feedback: "AI does make mistakes, like blocking a real purchase. Banks use it because it's fast, not perfect.",
        },
        {
          id: "not-allowed",
          text: "Because people aren't allowed to look at purchases",
          correct: false,
          feedback: "People can look. There are just far too many purchases for people to check them all.",
        },
        {
          id: "too-many",
          text: "There are millions of purchases every minute, too many for people to check",
          correct: true,
          feedback: "Exactly. AI's big strength is handling huge amounts of data fast. It still gets some wrong.",
        },
      ],
    },
    {
      // Goal: judge the risks of using AI for decisions about people (evaluate)
      id: "extra-help",
      lessonId: "ai-in-real-world",
      question:
        "Your class designs an AI that suggests which students might need extra help. What's the most important thing to plan for?",
      options: [
        {
          id: "when-wrong",
          text: "What happens when it's wrong, and having a teacher check its suggestions",
          correct: true,
          feedback: "Yes. It's about real people, and it will sometimes be wrong. A teacher should always check.",
        },
        {
          id: "fast",
          text: "Making it as fast as possible",
          correct: false,
          feedback: "Speed matters less than fairness here. A fast wrong guess about a student still causes harm.",
        },
        {
          id: "name",
          text: "Picking a cool name for it",
          correct: false,
          feedback: "A good name is fun, but planning for mistakes matters most when an AI makes suggestions about people.",
        },
      ],
    },

    // --- Lesson 3: Pros vs Cons ---
    {
      // Goal: explain AI's limits: privacy (understand)
      id: "animal-quiz",
      lessonId: "pros-vs-cons",
      question:
        "A free online quiz asks for your full name, school, and birthday to tell you \"which animal you are.\" What should you do?",
      options: [
        {
          id: "fill-in",
          text: "Fill it in. It's just a fun quiz.",
          correct: false,
          feedback: "Fun quizzes can still save and share what you type. Your name, school, and birthday should stay private.",
        },
        {
          id: "skip",
          text: "Skip it or ask a trusted adult. It doesn't need that information.",
          correct: true,
          feedback: "Smart. A fun quiz doesn't need personal info. Once you share it, you can't take it back.",
        },
        {
          id: "friend-info",
          text: "Use your friend's information instead",
          correct: false,
          feedback: "That shares your friend's private information. Skipping it protects both of you.",
        },
      ],
    },
    {
      // Goal: explain AI's limits: AI can be wrong (understand)
      id: "made-up-quote",
      lessonId: "pros-vs-cons",
      question:
        "A chatbot says a famous scientist once said a certain quote. You can't find it anywhere else. What's most likely?",
      options: [
        {
          id: "real",
          text: "It's real. Chatbots don't make things up.",
          correct: false,
          feedback: "Chatbots can \"hallucinate\" facts and quotes. If no real source has it, don't trust it.",
        },
        {
          id: "deleted",
          text: "The internet deleted it",
          correct: false,
          feedback: "A famous quote would show up in many places. If it's nowhere else, the chatbot likely invented it.",
        },
        {
          id: "made-up",
          text: "The chatbot made it up",
          correct: true,
          feedback: "Probably. Chatbots predict words that sound right, and sometimes invent quotes that never existed.",
        },
      ],
    },
    {
      // Goal: decide if AI should do a job alone, with a human checking, or not at all (evaluate)
      id: "suspension",
      lessonId: "pros-vs-cons",
      question: "Should an AI decide on its own whether a student gets suspended from school?",
      options: [
        {
          id: "human",
          text: "No. A person should decide, because it's serious and AI can be wrong or unfair.",
          correct: true,
          feedback: "Yes. Big decisions about people need a human who can listen, understand, and take responsibility.",
        },
        {
          id: "fair",
          text: "Yes, because AI is always fair",
          correct: false,
          feedback: "AI copies patterns in its data, including unfair ones. It isn't automatically fair.",
        },
        {
          id: "faster",
          text: "Yes, because it would be faster",
          correct: false,
          feedback: "Faster isn't better when a mistake could hurt a real student. A person should make this call.",
        },
      ],
    },

    // --- Lesson 4: Coding vs AI ---
    {
      // Goal: compare writing rules with training on examples (understand)
      id: "best-for-rules",
      lessonId: "coding-vs-ai",
      question: "Which job is best done with normal rules, with no training needed?",
      options: [
        {
          id: "voice",
          text: "Recognizing your friend's voice",
          correct: false,
          feedback: "Voices change with mood, colds, and background noise. That's messy, so it needs training.",
        },
        {
          id: "spam",
          text: "Spotting spam emails",
          correct: false,
          feedback: "Spam keeps changing, and rules break fast. Spam filters are trained on examples.",
        },
        {
          id: "minutes",
          text: "Changing minutes into seconds",
          correct: true,
          feedback: "Right. It's always \"times 60.\" Neat, exact steps are perfect for normal code.",
        },
      ],
    },
    {
      // Goal: test a rule on examples and find where it breaks (analyze)
      id: "stripes",
      lessonId: "coding-vs-ai",
      question: "Maya writes the rule \"IF it has stripes, it's a tiger.\" Which animal breaks her rule?",
      options: [
        {
          id: "tiger",
          text: "A tiger",
          correct: false,
          feedback: "A tiger has stripes, so the rule gets it right. Look for an animal with stripes that ISN'T a tiger.",
        },
        {
          id: "zebra",
          text: "A zebra",
          correct: true,
          feedback: "Yes! A zebra has stripes, so her rule calls it a tiger. That's how rules break on messy things.",
        },
        {
          id: "lion",
          text: "A lion",
          correct: false,
          feedback: "A lion has no stripes, so the rule says \"not a tiger.\" That's correct. Try a striped animal.",
        },
      ],
    },
    {
      // Goal: choose better training data to fix a model's mistakes (apply)
      id: "recycling",
      lessonId: "coding-vs-ai",
      question: "A recycling-sorting model keeps calling crushed cans \"trash.\" What's the best fix?",
      options: [
        {
          id: "more-crushed",
          text: "Train it with more photos of crushed cans labeled \"recycling\"",
          correct: true,
          feedback: "Exactly. It probably saw mostly uncrushed cans. Adding the missing kind of example is the fix.",
        },
        {
          id: "rule",
          text: "Add a rule: \"anything crushed is trash\"",
          correct: false,
          feedback: "That rule would make crushed cans go to trash every time. Better examples fix the real problem.",
        },
        {
          id: "stop-testing",
          text: "Stop testing it so the mistakes go away",
          correct: false,
          feedback: "The mistakes would still happen, you just wouldn't see them. Testing is how you find what to fix.",
        },
      ],
    },
  ],
};
