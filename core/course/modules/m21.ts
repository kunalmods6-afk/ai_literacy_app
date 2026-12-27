// Module 21: AI for Learning and Schoolwork. Content only; see core/course/types.ts for the shapes.

import { check, round, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_21: CourseModuleDef = {
  number: 21,
  title: "AI for Learning and Schoolwork",
  icon: "🎒",
  question: "When does AI help you learn, and when does it take the learning away?",
  summary: "Helper vs shortcut, asking for hints, checking AI help, honesty, and why your brain still matters.",
  lessons: [
    {
      id: "21.1",
      number: 1,
      title: "Helper or Shortcut?",
      icon: "🛤️",
      summary: "Sort AI uses into ones that help you learn and ones that skip the learning.",
      goals: ["sort AI uses into \"helps me learn\" and \"skips the learning\""],
      steps: [
        step(
          "gym",
          "🏋️",
          "Like a gym for your brain",
          [
            "Homework is practice, like lifting weights. If a robot lifts the weights for you, the weights still go up, but you don't get stronger.",
            "AI can help you learn (explaining, quizzing, giving feedback) or skip the learning (doing the work for you). The difference is who does the thinking.",
          ],
          check(
            "What decides whether an AI use helps you learn?",
            "Who's doing the thinking?",
            ["Whether you're still doing the thinking", "Your brain learns by working things out, not by watching a tool do it."],
            ["Whether the final answer comes out correct", "Even a correct answer doesn't help if you didn't think."],
          ),
        ),
        step(
          "struggle",
          "🧗",
          "Struggle is part of learning",
          [
            "Feeling stuck for a bit is normal, and it's often when your brain is learning the most. Jumping straight to AI for the answer can skip that.",
          ],
          check(
            "You've been stuck on a problem for 2 minutes. What's a good move?",
            "Try a bit more first.",
            ["Keep trying a bit, then ask for a hint", "Being stuck for a little while is part of learning. A hint keeps you moving."],
            ["Ask AI for the full answer right away", "That skips the learning."],
          ),
        ),
      ],
      activityTitle: "Helper or shortcut?",
      activity: {
        kind: "sort",
        prompt: "Does each AI use help you learn, or skip the learning?",
        bins: [
          { id: "helper", label: "Helps me learn", emoji: "🧠" },
          { id: "shortcut", label: "Skips the learning", emoji: "⏩" },
        ],
        items: [
          { id: "quiz", emoji: "❓", text: "Asking AI to quiz you on vocab words", bin: "helper", why: "You're practicing remembering." },
          { id: "write", emoji: "📝", text: "Having AI write your book report", bin: "shortcut", why: "AI did the reading-and-thinking work." },
          { id: "explain", emoji: "💡", text: "Asking AI to explain fractions a different way after class", bin: "helper", why: "You're building understanding." },
          { id: "answers", emoji: "✅", text: "Pasting math homework into AI and copying the answers", bin: "shortcut", why: "No practice happened." },
          { id: "feedback", emoji: "🗒️", text: "Asking AI what's unclear in a paragraph you wrote", bin: "helper", why: "Feedback helps you improve your own writing." },
          { id: "summary", emoji: "📚", text: "Reading only an AI summary instead of the assigned chapter", bin: "shortcut", why: "You miss the reading and details your teacher wanted you to learn." },
        ],
      },
      takeaways: [
        "AI helps learning when you still do the thinking.",
        "Using AI to do the work skips the practice.",
        "Being stuck for a while is part of learning.",
      ],
    },
    {
      id: "21.2",
      number: 2,
      title: "Ask for Hints, Not Answers",
      icon: "💡",
      summary: "Choose requests that keep you thinking.",
      goals: ["choose AI requests that give hints and keep them thinking"],
      steps: [
        step(
          "hint",
          "💡",
          "Tutor mode",
          [
            "A good tutor doesn't just give answers. They ask questions and give hints. You can ask AI to act like that: \"Don't give me the answer, give me a hint\" or \"Ask me questions to help me figure it out.\"",
          ],
          check(
            "Which request keeps you doing the thinking?",
            "Hint vs answer.",
            ["\"Give me a hint for the first step.\"", "A hint gets you started, and you still solve the problem yourself."],
            ["\"Solve this one for me, step by step.\"", "That gives the answer away."],
          ),
        ),
        step(
          "check",
          "🔁",
          "Check your own work",
          [
            "Another great use: solve it yourself first, then ask AI to check your steps. You'll find your mistakes and learn from them. (AI can also be wrong, so if you disagree, double-check with your textbook or teacher.)",
          ],
          check(
            "What's the best order?",
            "You first.",
            ["Solve it yourself, then have AI check your steps", "You get the practice first, then find out exactly where you slipped."],
            ["Ask AI for the answer first, then copy its steps", "That skips the practice."],
          ),
        ),
      ],
      activityTitle: "Tutor mode",
      activity: {
        kind: "scenario",
        prompt: "Pick the best request to send to an AI tutor in each made-up situation.",
        scenes: [
          scene("algebra", "➗", "You're stuck on solving 3x + 5 = 20.", "Best request?", ["\"What should I do first? Just a hint.\"", "Right. A hint keeps you solving."], ["\"What's x? I just need the number.\"", "That just gives the answer."]),
          scene("essay", "✍️", "You wrote an essay intro but it feels boring.", "Best request?", ["\"What makes a good hook? Tips only, no rewrite.\"", "Right. Tips help you write a better one yourself."], ["\"Rewrite my intro so that it hooks the reader better.\"", "Then it's not your writing."]),
          scene("test", "📅", "You have a science test on Friday.", "Best request?", ["\"Quiz me, one question at a time.\"", "Right. Practice testing is one of the best ways to study."], ["\"Tell me everything about the water cycle.\"", "Reading a wall of text is less effective than practicing."]),
          scene("solved", "✔️", "You solved a word problem and want to know if you're right.", "Best request?", ["\"Is there a mistake in my steps, and where?\"", "Right. You'll learn from your own mistakes."], ["\"Just tell me the answer so that I can compare.\"", "Checking your steps teaches more than comparing answers."]),
        ],
      },
      takeaways: [
        "Ask AI for hints and questions, not answers.",
        "Solve it yourself first, then ask AI to check your steps.",
        "Practice quizzes are a great way to use AI for studying.",
      ],
    },
    {
      id: "21.3",
      number: 3,
      title: "Check the Homework Help",
      icon: "🔍",
      summary: "Find the mistake in AI explanations.",
      goals: ["find the mistake in an AI explanation"],
      steps: [
        step(
          "wrong",
          "⚠️",
          "AI explanations can be wrong",
          [
            "AI can explain things clearly and still be wrong, especially with math steps, dates, and details. A wrong explanation can teach you the wrong thing.",
          ],
          check(
            "An AI explanation sounds very clear. What should you do?",
            "Clear isn't always correct.",
            ["Still check it against your textbook or notes", "Explaining clearly and being correct are two different skills."],
            ["Trust it, because a clear answer is a correct one", "Clear explanations can be wrong."],
          ),
        ),
        step(
          "how",
          "🔎",
          "How to check",
          [
            "Redo math steps yourself. Compare facts with your textbook. If something seems off, trust that feeling and ask your teacher.",
          ],
          check(
            "Which is a good way to check an AI's math explanation?",
            "Do it yourself.",
            ["Redo each step yourself", "If you can redo it on your own, you'll find mistakes and really learn it."],
            ["Ask the same AI if it's sure", "It may just say yes."],
          ),
        ),
      ],
      activityTitle: "Find the mistake",
      activity: {
        kind: "spot",
        prompt: "Each AI explanation has one wrong step or fact. Tap it.",
        rounds: [
          {
            id: "fraction",
            emoji: "🍕",
            title: "\"What is 1/2 + 1/4?\"",
            parts: [{ text: "First, make the bottoms the same." }, { text: "1/2 is the same as 2/4." }, { text: "So 2/4 + 1/4 = 3/8.", wrong: true }, { text: "Fractions are fun!" }],
            explain: "2/4 + 1/4 = 3/4. You add the tops but keep the bottom the same.",
          },
          {
            id: "history",
            emoji: "🗽",
            title: "\"When did the U.S. declare independence?\"",
            parts: [{ text: "The Declaration of Independence was adopted on July 4," }, { text: "1876,", wrong: true }, { text: "in Philadelphia." }],
            explain: "It was 1776. 1876 was the 100th anniversary. One wrong digit changes the whole fact.",
          },
          {
            id: "science",
            emoji: "🌱",
            title: "\"What do plants need for photosynthesis?\"",
            parts: [{ text: "Plants use sunlight," }, { text: "water," }, { text: "and oxygen from the air", wrong: true }, { text: "to make their own food." }],
            explain: "Plants take in carbon dioxide, not oxygen, for photosynthesis. They give off oxygen.",
          },
          {
            id: "area",
            emoji: "📐",
            title: "\"Find the area of a rectangle 5 cm by 3 cm.\"",
            parts: [{ text: "Area = length × width." }, { text: "5 × 3 = 15." }, { text: "So the area is 15 cm.", wrong: true }],
            explain: "Area uses square units: 15 square centimeters (cm²), not 15 cm.",
          },
        ],
      },
      takeaways: [
        "AI explanations can be clear and still wrong.",
        "Redo math steps and compare facts with your textbook.",
        "If something seems off, ask your teacher.",
      ],
    },
    {
      id: "21.4",
      number: 4,
      title: "Being Honest About AI",
      icon: "🙌",
      summary: "Decide when and how to say you used AI.",
      goals: ["decide when and how to tell a teacher they used AI"],
      steps: [
        step(
          "honest",
          "🙌",
          "Honesty builds trust",
          [
            "If you used AI on schoolwork, saying how you used it is honest and builds trust with your teacher. Turning in AI work as your own is cheating, even if no one notices.",
            "A simple note works: \"I used an AI chatbot to brainstorm topics and check my grammar.\"",
          ],
          check(
            "What's an honest way to show you used AI?",
            "Say what you did.",
            ["Add a short note saying how you used it", "Your teacher can see what's yours, and you never have to worry about hiding it."],
            ["Leave it out if no one is going to notice", "Honesty doesn't depend on getting caught."],
          ),
        ),
        step(
          "detectors",
          "🕵️",
          "AI detectors aren't perfect",
          [
            "Some schools use AI detectors, but they make mistakes, sometimes flagging work students really wrote. That's another reason teachers and students should talk openly about AI use, and why keeping your drafts and notes is smart.",
          ],
          check(
            "Your own essay gets wrongly flagged as AI-written. What helps?",
            "Proof of your process.",
            ["Showing your drafts and talking with your teacher", "Drafts show how your ideas grew, which a detector can't see."],
            ["Nothing will: AI detectors are right every time", "Detectors make mistakes."],
          ),
        ),
      ],
      activityTitle: "Honest or not?",
      activity: {
        kind: "scenario",
        prompt: "Choose the honest choice in each made-up situation.",
        scenes: [
          scene("grammar", "✏️", "You used AI to fix grammar in an essay. Your teacher allows it if you say so.", "What do you do?", ["Add a note: \"AI helped check grammar.\"", "Right. Honest and follows the rule."], ["Say nothing, because it was only grammar", "The rule says to mention it."]),
          scene("friend", "👫", "A friend says, \"Just use AI for the whole project. Everyone does.\"", "What do you do?", ["Do it yourself, using AI only where it's allowed", "Right. \"Everyone does it\" doesn't make it okay."], ["Go along with it, since your friend offered to do it", "It's still cheating, and you'd miss the learning."]),
          scene("flag", "🚩", "Your teacher's AI detector flags your essay, but you wrote it yourself.", "What do you do?", ["Calmly show your drafts and explain", "Right. Drafts show your work."], ["Get angry and refuse to talk about it", "Calmly explaining with evidence works best."]),
          scene("mistake", "😬", "You turned in work with too much AI help and feel bad.", "What's the best step?", ["Talk to your teacher and be honest", "Right. Owning mistakes builds trust."], ["Hope that nobody ever finds out", "Honesty is the better path."]),
        ],
      },
      takeaways: [
        "Say how you used AI on schoolwork.",
        "Turning in AI work as your own is cheating, noticed or not.",
        "AI detectors make mistakes, so keep your drafts and notes.",
      ],
    },
    {
      id: "21.5",
      number: 5,
      title: "Your Brain Still Matters",
      icon: "🧠",
      summary: "Predict what happens to two students with different study habits.",
      goals: ["explain why practice builds memory and skill, even with AI available"],
      steps: [
        step(
          "memory",
          "🧠",
          "Practice builds your brain",
          [
            "When you practice remembering and solving, your brain builds stronger connections. That's why practice tests and explaining things in your own words work so well.",
            "If you always look things up, you might feel like you know them, but they won't stick.",
          ],
          check(
            "Why does practice matter even when AI can answer questions?",
            "What happens in your brain?",
            ["It builds skills in your own brain", "You can't think with facts and skills you never learned."],
            ["It doesn't matter anymore, thanks to AI", "You need knowledge in your head to think, create, and check AI."],
          ),
        ),
        step(
          "check",
          "🔍",
          "You need knowledge to check AI",
          [
            "To notice when AI is wrong, you need to know something about the topic. Knowledge in your head is what makes you a smart AI user.",
          ],
          check(
            "Who's better at spotting an AI's math mistake?",
            "Who knows the math?",
            ["Someone who practiced math themselves", "Practice teaches you what a sensible answer looks like, so a wrong one stands out."],
            ["Someone who always used AI for math", "They may not notice the mistake."],
          ),
        ),
      ],
      activityTitle: "Two study styles",
      activity: {
        kind: "predict",
        prompt: "Sam (made up) has AI do the homework. Riley (also made up) does the homework and uses AI only for hints and quizzes. Predict what happens.",
        rounds: [
          round("homework", "📝", "Homework grades for the month.", check("Who does better on homework?", "AI did Sam's homework.", ["Maybe Sam, at first", "Right. Sam's homework might look perfect."], ["Definitely Riley", "Sam's AI-made homework might score high."])),
          round("test", "📅", "The test, with no AI allowed.", check("Who does better?", "Who practiced?", ["Riley", "Right. Riley's practice built real skills."], ["Sam", "Sam didn't practice, so the skills aren't there."])),
          round("aiwrong", "⚠️", "AI makes a mistake on a homework problem.", check("Who notices?", "Who knows the material?", ["Riley", "Right. Knowledge helps you spot AI mistakes."], ["Sam", "Sam hasn't learned enough to notice."])),
          round("future", "🚀", "Next year builds on this year's skills.", check("Who's more ready?", "Skills stack up.", ["Riley", "Right. Each year's skills build on the last."], ["Sam", "Sam is missing the foundation."])),
        ],
      },
      takeaways: [
        "Practice builds real knowledge and skills in your brain.",
        "You need knowledge to spot when AI is wrong.",
        "Using AI for hints and practice beats using it for answers.",
      ],
    },
  ],
};
