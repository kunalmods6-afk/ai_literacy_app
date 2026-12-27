// Module 26: Thinking With AI. Content only; see core/course/types.ts for the shapes.

import { check, round, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_26: CourseModuleDef = {
  number: 26,
  title: "Thinking With AI",
  icon: "🧩",
  question: "How do I use AI as a tool without losing my own thinking?",
  summary: "Breaking tasks into steps, giving examples, checking reasoning, knowing when not to use AI, and teaming up.",
  lessons: [
    {
      id: "26.1",
      number: 1,
      title: "Break It Into Steps",
      icon: "🪜",
      summary: "Plan a big task in steps before asking for help.",
      goals: ["split a big task into steps before asking AI for help"],
      steps: [
        step(
          "steps",
          "🪜",
          "Big tasks, small steps",
          [
            "\"Help me with my science project\" is too big. Breaking it into steps (pick a question, plan an experiment, collect data, explain results) makes it clearer what you need help with, and keeps you in charge.",
          ],
          check(
            "Why break a project into steps before asking AI?",
            "Who stays in charge?",
            ["You know what help you need and stay in charge", "A small, clear step is easy to check, and you decide what comes next."],
            ["So that the AI can do every one of the steps for you", "The point is that you lead."],
          ),
        ),
        step(
          "which",
          "🎯",
          "Pick where AI helps",
          [
            "Some steps are great for AI help (brainstorming questions, checking spelling). Others are yours (doing the experiment, drawing your own conclusions).",
          ],
          check(
            "Which science project step should you definitely do yourself?",
            "The real experiment.",
            ["Collecting your own data from the experiment", "Right. AI can't do your experiment."],
            ["Getting ideas for a question to investigate", "That's a fine place for some AI brainstorming."],
          ),
        ),
      ],
      activityTitle: "Plan the project",
      activity: {
        kind: "predict",
        prompt: "Plan a project: \"Which paper airplane design flies farthest?\" Choose the best answer for each step.",
        rounds: [
          round("first", "1️⃣", "Step 1 of your plan.", check("What comes first?", "Before building…", ["Decide your question and what to measure", "Right. Everything builds on this."], ["Write the conclusion, so you know the goal", "You can't conclude before testing."])),
          round("ai", "💡", "You want a few airplane designs to try.", check("Good use of AI?", "Brainstorming.", ["Yes, ask for a few ideas, then choose", "Right. A good brainstorming use."], ["No, AI can't ever help with a design", "Brainstorming is a good use."])),
          round("data", "📏", "Measuring how far each plane flies.", check("Who does it?", "Real-world data.", ["You, by actually throwing and measuring", "Right. Your data is what makes it science."], ["AI, by making up some likely numbers", "Made-up data isn't science, and it isn't honest."])),
          round("conclusion", "✍️", "Explaining why one design flew farthest.", check("Best approach?", "Your thinking.", ["Write it yourself, then maybe ask AI for feedback", "The conclusion is where you show what you figured out."], ["Have AI write it, then put your own name on it", "The conclusion is your thinking."])),
        ],
      },
      takeaways: [
        "Break big tasks into steps before asking for help.",
        "Choose specific steps where AI helps, like brainstorming.",
        "Your own data and conclusions are yours to do.",
      ],
    },
    {
      id: "26.2",
      number: 2,
      title: "Show It Examples",
      icon: "🧪",
      summary: "See how examples in a request change what you get.",
      goals: ["explain how including examples in a request changes AI's answers"],
      steps: [
        step(
          "examples",
          "📝",
          "Show, don't just tell",
          [
            "If you want a specific style, showing an example helps a lot. \"Make 5 quiz questions like this one: Q: What gas do plants take in? A: Carbon dioxide.\"",
            "AI copies the pattern from your examples, so give good ones.",
          ],
          check(
            "Why include an example in your request?",
            "Patterns.",
            ["The AI follows your example's pattern", "One good example can explain more than a long description."],
            ["You shouldn't: examples confuse the AI", "Examples usually help a lot."],
          ),
        ),
        step(
          "bad",
          "⚠️",
          "Bad examples, bad results",
          [
            "If your example has a mistake, the AI may copy it. If all your examples are about one topic, its answers might stick to that topic too.",
          ],
          check(
            "Your example quiz question has a spelling mistake. What might happen?",
            "It copies patterns.",
            ["The AI might copy that kind of mistake", "Right. Check your examples."],
            ["The AI always notices and fixes it", "It might copy it instead."],
          ),
        ),
      ],
      activityTitle: "Example power",
      activity: {
        kind: "predict",
        prompt: "Predict how examples change what an AI gives you.",
        rounds: [
          round("format", "📋", "You ask for vocabulary flashcards and show one example: \"Word: brave. Meaning: not afraid. Sentence: The brave kid spoke up.\"", check("What will the flashcards look like?", "It follows patterns.", ["Word, meaning, and sentence, like yours", "It copies the format you showed, piece by piece."], ["A different random format on every card", "It follows your example's format."])),
          round("level", "🎒", "Your example uses simple words for 6th graders.", check("What level will the answers be?", "Same pattern.", ["A similar, simple level", "It matches your word choice as well as your format."], ["College level, with big words", "It follows your example's level."])),
          round("mistake", "❌", "Your example says \"Meaning: brave means scared.\"", check("What might happen?", "Bad examples.", ["Other cards may be wrong too, so fix the example", "AI copies mistakes just as easily as it copies good patterns."], ["Everything will be perfect anyway, since AI knows words", "Mistakes in examples can spread."])),
          round("none", "🤷", "You ask \"Make flashcards\" with no example.", check("What happens?", "No pattern to follow.", ["You get whatever format the AI picks", "With nothing to copy, the AI has to guess what you had in mind."], ["You get exactly the format you wanted", "Without an example, it has to guess."])),
        ],
      },
      takeaways: [
        "Examples show AI the pattern you want.",
        "AI copies mistakes in examples too.",
        "Check your examples before using them.",
      ],
    },
    {
      id: "26.3",
      number: 3,
      title: "Check the Reasoning",
      icon: "🔗",
      summary: "Find the broken step in AI explanations.",
      goals: ["find the broken step in an AI's reasoning"],
      steps: [
        step(
          "chain",
          "🔗",
          "Reasoning is a chain",
          [
            "AI often explains its thinking step by step. That's useful, because you can check each step. One weak link breaks the whole chain, even if the final answer sounds confident.",
          ],
          check(
            "Why check each step, not just the final answer?",
            "Chains.",
            ["One wrong step can make the answer wrong", "Later steps are built on earlier ones, so a mistake gets carried along."],
            ["You don't need to: only the answer matters", "Every step matters."],
          ),
        ),
        step(
          "logic",
          "🧐",
          "Common broken links",
          [
            "Watch for: math slips, using a fact that isn't true, jumping to a conclusion that doesn't follow, and assuming something without saying so.",
          ],
          check(
            "\"All cats like fish. My pet likes fish. So my pet is a cat.\" What's wrong?",
            "Do only cats like fish?",
            ["It doesn't follow: other animals like fish too", "Right. And not all cats like fish anyway!"],
            ["Nothing's wrong: both facts lead to that answer", "Liking fish doesn't prove it's a cat."],
          ),
        ),
      ],
      activityTitle: "Find the broken link",
      activity: {
        kind: "spot",
        prompt: "Tap the step where each made-up AI explanation goes wrong.",
        rounds: [
          {
            id: "pizza",
            emoji: "🍕",
            title: "\"4 friends share 3 pizzas with 8 slices each. How many slices each?\"",
            parts: [{ text: "3 pizzas × 8 slices = 24 slices." }, { text: "24 ÷ 4 friends = 8 slices each." }, { text: "So each friend gets 4 slices.", wrong: true }],
            explain: "The math said 8 slices each, but the last step said 4. The conclusion didn't follow the work.",
          },
          {
            id: "rain",
            emoji: "☔",
            title: "\"Will the picnic be wet?\"",
            parts: [{ text: "The forecast says rain." }, { text: "Rain makes grass wet." }, { text: "So it will definitely rain at exactly noon.", wrong: true }],
            explain: "A forecast gives a chance of rain, not an exact time. That step claims more than the facts show.",
          },
          {
            id: "speed",
            emoji: "🚲",
            title: "\"A bike goes 10 miles in 1 hour. How far in 3 hours?\"",
            parts: [{ text: "It goes 10 miles each hour." }, { text: "3 hours × 10 miles = 13 miles.", wrong: true }, { text: "So 30 miles is the answer." }],
            explain: "3 × 10 = 30, not 13. A slip in the middle, even though the final line happens to be right.",
          },
        ],
      },
      takeaways: [
        "Check AI reasoning one step at a time.",
        "Look for math slips, false facts, and conclusions that don't follow.",
        "A confident final answer can hide a broken step.",
      ],
    },
    {
      id: "26.4",
      number: 4,
      title: "When Not to Use AI",
      icon: "🚫",
      summary: "Sort tasks where AI isn't the right tool.",
      goals: ["judge when AI isn't the right tool for a task"],
      steps: [
        step(
          "not",
          "🚫",
          "Not every job needs AI",
          [
            "Don't use AI when: the rules say not to, the task is about your own feelings or experiences, it involves someone's private information, you need guaranteed facts with no time to check, or the point is to practice the skill yourself.",
          ],
          check(
            "Which is a time NOT to use AI?",
            "Practice.",
            ["When the assignment is to practice the skill", "If AI does the practice, AI gets the practice and you don't."],
            ["When you want ideas for a fun story to write", "That's a fine use."],
          ),
        ),
        step(
          "people",
          "🫂",
          "Some things are for people",
          [
            "Writing a thank-you note to your grandma, apologizing to a friend, or deciding something important about your life: these mean more coming from you, and may need real people's advice.",
          ],
          check(
            "Why write an apology to a friend yourself?",
            "What does it show?",
            ["Your own words show you really mean it", "An apology is about how you feel, and only you know that."],
            ["You shouldn't: AI writes much better ones", "Real apologies come from you."],
          ),
        ),
      ],
      activityTitle: "AI or not?",
      activity: {
        kind: "sort",
        prompt: "Is AI a good tool for each task, or should you skip it?",
        bins: [
          { id: "ok", label: "AI can help", emoji: "👍" },
          { id: "skip", label: "Skip the AI", emoji: "🧠" },
        ],
        items: [
          { id: "brainstorm", emoji: "💡", text: "Brainstorming names for your pet goldfish", bin: "ok", why: "Fun, low stakes." },
          { id: "apology", emoji: "💌", text: "Apologizing to a friend you hurt", bin: "skip", why: "It should come from you." },
          { id: "quiz", emoji: "❓", text: "Quizzing yourself on state capitals", bin: "ok", why: "Practice testing is a great use." },
          { id: "spelling", emoji: "✍️", text: "A spelling test where the whole point is practice", bin: "skip", why: "The point is to build the skill yourself." },
          { id: "friend", emoji: "🧑", text: "Pasting a friend's private messages into a chatbot", bin: "skip", why: "That shares someone else's private info." },
          { id: "explain", emoji: "🔬", text: "Getting a confusing science idea explained differently", bin: "ok", why: "A good use, then check with your textbook." },
        ],
      },
      takeaways: [
        "Skip AI when the rules say no, or the point is practice.",
        "Personal messages and feelings mean more coming from you.",
        "Never share other people's private information with AI.",
      ],
    },
    {
      id: "26.5",
      number: 5,
      title: "You, AI, or Both?",
      icon: "🤝",
      summary: "Decide which tasks go best alone, with AI, or together.",
      goals: ["decide when a task is best done by a person, by AI, or by both together"],
      steps: [
        step(
          "team",
          "🤝",
          "Team up wisely",
          [
            "Some tasks are best done by you (your opinions, your art). Some are fine to hand to a simple AI tool (spell-check, sorting a list). Many are best together: you lead, AI helps, you check.",
          ],
          check(
            "What does \"together\" usually look like?",
            "Who leads?",
            ["You lead, AI helps, and you check the result", "You choose the goal and catch the mistakes. AI speeds up the middle."],
            ["AI leads, and you watch to see how it turns out", "You should stay in charge."],
          ),
        ),
        step(
          "you",
          "⭐",
          "You're the most important part",
          [
            "Your judgment, values, and knowledge are what make AI useful. AI is a tool. You're the one deciding what's true, what's fair, and what matters.",
          ],
          check(
            "What's the most important part of using AI well?",
            "Who decides?",
            ["Your own judgment", "The AI can suggest things, but only you know what's right and fair here."],
            ["Having the newest AI", "Judgment matters more than the tool."],
          ),
        ),
      ],
      activityTitle: "You, AI, or both?",
      activity: {
        kind: "sort",
        prompt: "Who should do each task?",
        bins: [
          { id: "you", label: "You", emoji: "🧑" },
          { id: "ai", label: "An AI tool", emoji: "🤖" },
          { id: "both", label: "Both together", emoji: "🤝" },
        ],
        items: [
          { id: "opinion", emoji: "💭", text: "Writing your opinion about a book you read", bin: "you", why: "It's your opinion." },
          { id: "spell", emoji: "✅", text: "Catching typos in a finished essay", bin: "ai", why: "Spell-check is a simple, reliable tool for this." },
          { id: "research", emoji: "🔎", text: "Researching a history topic", bin: "both", why: "AI can suggest where to start; you read sources and check facts." },
          { id: "drawing", emoji: "🎨", text: "Drawing a birthday card for your mom", bin: "you", why: "It means more coming from you." },
          { id: "study", emoji: "📚", text: "Studying for a test with practice questions", bin: "both", why: "AI makes questions; you do the remembering." },
          { id: "sort", emoji: "🔤", text: "Putting 200 names in alphabetical order", bin: "ai", why: "Computers sort lists perfectly." },
        ],
      },
      takeaways: [
        "Some tasks are yours, some fit simple tools, many work best together.",
        "Together means you lead, AI helps, you check.",
        "Your judgment is the most important part.",
      ],
    },
  ],
};
