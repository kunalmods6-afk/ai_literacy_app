// Module 30: Capstone: Design an AI for Good. Content only; see core/course/types.ts for the shapes.
// The certificate shows only scores and the project choices; no names or free text (privacy rules).

import { check, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_30: CourseModuleDef = {
  number: 30,
  title: "Capstone: Design an AI for Good",
  icon: "🏆",
  question: "Can I design an AI that helps my community, safely and fairly?",
  summary: "Pick a problem, plan the data, plan for fairness and safety, test with users, and pitch your project.",
  lessons: [
    {
      id: "30.1",
      number: 1,
      title: "Pick a Problem",
      icon: "🎯",
      summary: "Decide which community problems AI might help with, and which don't need AI.",
      goals: ["choose a community problem where AI might help, or might not be needed"],
      steps: [
        step(
          "problem",
          "🎯",
          "Start with the problem",
          [
            "Good projects start with a real problem, not with \"let's use AI\". Ask: What's the problem? Who has it? What would help?",
            "Sometimes the best answer isn't AI. A simple sign, a schedule, or a conversation might work better.",
          ],
          check(
            "What should a project start with?",
            "Problem first.",
            ["A real problem that people have", "If you start with the tool, you might build something nobody needs."],
            ["The coolest AI tool you can find", "Tools come after the problem."],
          ),
        ),
        step(
          "fit",
          "🧩",
          "When AI fits",
          [
            "AI fits best when there's a pattern to learn from lots of examples, like sorting, recognizing, or predicting. If the task is simple, rare, or needs human care, AI may not be the right tool.",
          ],
          check(
            "Which problem fits AI best?",
            "Patterns in lots of data.",
            ["Sorting thousands of recycling photos into bins", "Right. Lots of examples, a clear pattern."],
            ["Telling students the cafeteria is closed Friday", "A simple announcement works."],
          ),
        ),
      ],
      activityTitle: "Does AI fit?",
      activity: {
        kind: "sort",
        prompt: "For each community problem, could AI help, or is a simpler solution better?",
        bins: [
          { id: "ai", label: "AI might help", emoji: "🤖" },
          { id: "simple", label: "Simpler solution is better", emoji: "📝" },
        ],
        items: [
          { id: "recycle", emoji: "♻️", text: "People put trash in the wrong recycling bins", bin: "ai", why: "An AI could learn to recognize items from many photos and suggest the right bin." },
          { id: "lostfound", emoji: "🧢", text: "The lost-and-found box is a mess", bin: "simple", why: "A shelf with labels and a weekly reminder would work." },
          { id: "translate", emoji: "🌐", text: "Families who speak other languages miss announcements", bin: "ai", why: "Translation AI could help, with human checks." },
          { id: "bell", emoji: "🔔", text: "Students forget when the library closes", bin: "simple", why: "A clear sign works fine." },
          { id: "litter", emoji: "🗑️", text: "Litter piles up in certain park spots, and no one knows where", bin: "ai", why: "AI could help count litter in photos to find hotspots." },
          { id: "lonely", emoji: "🫂", text: "New students feel lonely", bin: "simple", why: "A buddy program with real people helps most." },
        ],
      },
      takeaways: [
        "Start with a real problem, not with the technology.",
        "AI fits problems with patterns and lots of examples.",
        "Sometimes a simpler solution is better.",
      ],
    },
    {
      id: "30.2",
      number: 2,
      title: "Plan the Data",
      icon: "🗂️",
      summary: "Choose what data to use, and what not to collect.",
      goals: ["choose data to use and data not to collect"],
      steps: [
        step(
          "need",
          "🗂️",
          "Only what you need",
          [
            "Your project: an AI that helps people sort recycling by looking at a photo of an item. It needs lots of labeled photos of items. It does NOT need people's faces, names, or locations.",
            "Collecting less data is safer and still works.",
          ],
          check(
            "Does a recycling sorter need people's names?",
            "What does it actually look at?",
            ["No, it only needs photos of items", "If you never collect names, they can't leak."],
            ["Yes, an AI always needs people's names", "Only collect what's needed."],
          ),
        ),
        step(
          "variety",
          "🌈",
          "Variety in the data",
          [
            "Remember Module 6: an AI learns from its examples. If every photo is a clean bottle in good light, it may fail on a crushed bottle in a dark bin. Include many kinds of examples.",
          ],
          check(
            "Your training photos are all clean, brand-new bottles. What might happen?",
            "Variety.",
            ["It may fail on crushed or dirty bottles", "It has only seen perfect bottles, and real trash is messy."],
            ["It'll work well on every kind of bottle", "It learns only from what it sees."],
          ),
        ),
      ],
      activityTitle: "Plan your data",
      activity: {
        kind: "build",
        prompt: "Plan the data for your recycling-sorting AI.",
        title: "Recycling AI: data plan",
        slots: [
          {
            id: "photos",
            label: "Training photos",
            options: [
              { id: "varied", emoji: "🌈", text: "Many items: crushed, dirty, different lighting, different angles", points: 2, note: "Variety helps it work in real life." },
              { id: "clean", emoji: "✨", text: "Only clean items on a white table", points: 1, note: "A start, but it may fail in real bins." },
              { id: "few", emoji: "🔟", text: "Ten photos total", points: 0, note: "Far too few to learn from." },
            ],
          },
          {
            id: "labels",
            label: "Labels",
            options: [
              { id: "checked", emoji: "✅", text: "Labels checked by two people using the city's recycling rules", points: 2, note: "Careful labels make a careful AI." },
              { id: "guess", emoji: "🤷", text: "Whoever's around guesses the bin", points: 0, note: "Wrong labels teach wrong answers." },
            ],
          },
          {
            id: "people",
            label: "People in photos",
            options: [
              { id: "none", emoji: "🙅", text: "No faces or people: just the items", points: 2, note: "Protects privacy and isn't needed." },
              { id: "faces", emoji: "🤳", text: "Keep photos with people's faces in them", points: 0, note: "Collects personal data it doesn't need." },
            ],
          },
          {
            id: "app",
            label: "What the app collects",
            options: [
              { id: "photoonly", emoji: "📷", text: "Only the item photo, deleted after sorting", points: 2, note: "The least data needed." },
              { id: "location", emoji: "📍", text: "Photo, user's name, and exact location", points: 0, note: "Names and locations aren't needed." },
            ],
          },
        ],
      },
      takeaways: [
        "Collect only the data you need.",
        "Varied examples help AI work in the real world.",
        "Careful labels make a careful AI.",
      ],
    },
    {
      id: "30.3",
      number: 3,
      title: "Plan for Fairness and Safety",
      icon: "🛡️",
      summary: "Add tests, a human check, and a way to report problems.",
      goals: ["add tests, a human check, and a way to report problems to your design"],
      steps: [
        step(
          "test",
          "🧪",
          "Test before launch",
          [
            "Before people use your AI, test it on new examples it hasn't seen, including tricky ones. Check that it works for everyone who'll use it, in every place it'll be used.",
          ],
          check(
            "Why test on new examples the AI hasn't seen?",
            "Remember test sets.",
            ["To see how it does in real use", "It could have memorized its training photos. New ones show what it really learned."],
            ["You don't have to: testing isn't needed", "Always test before launch."],
          ),
        ),
        step(
          "report",
          "📣",
          "A way to report problems",
          [
            "Every AI makes some mistakes. A good design lets people easily report errors, has a human who checks hard cases, and gets fixed over time.",
          ],
          check(
            "What should happen when users find a mistake?",
            "Feedback loop.",
            ["They can report it, and the team fixes it", "Users will find mistakes you never thought to test for."],
            ["Nothing, because the AI is already finished", "Good AI keeps improving."],
          ),
        ),
      ],
      activityTitle: "Plan for safety",
      activity: {
        kind: "build",
        prompt: "Add fairness and safety features to your recycling AI.",
        title: "Recycling AI: safety plan",
        slots: [
          {
            id: "testing",
            label: "Testing",
            options: [
              { id: "new", emoji: "🧪", text: "Test on new photos from different neighborhoods and bins", points: 2, note: "Checks it works everywhere." },
              { id: "train", emoji: "🔁", text: "Test on the same photos it trained on", points: 0, note: "That only shows what it memorized." },
            ],
          },
          {
            id: "unsure",
            label: "When it's unsure",
            options: [
              { id: "say", emoji: "🤔", text: "Say \"Not sure. Check the sign on the bin.\"", points: 2, note: "Honest about uncertainty." },
              { id: "guess", emoji: "🎲", text: "Always give a confident answer", points: 0, note: "Confident wrong answers mislead people." },
            ],
          },
          {
            id: "report",
            label: "Reporting mistakes",
            options: [
              { id: "button", emoji: "🚩", text: "A \"Wrong bin?\" button that sends the photo to the team to review", points: 2, note: "Lets the team find and fix errors." },
              { id: "none", emoji: "🙈", text: "No way to report mistakes", points: 0, note: "Errors never get fixed." },
            ],
          },
          {
            id: "human",
            label: "Human check",
            options: [
              { id: "review", emoji: "🧑‍🔬", text: "A person reviews reported mistakes and updates the training data", points: 2, note: "Keeps people in the loop." },
              { id: "auto", emoji: "🤖", text: "The AI decides alone forever", points: 0, note: "No one catches its mistakes." },
            ],
          },
        ],
      },
      takeaways: [
        "Test on new, varied examples before launch.",
        "Be honest when the AI is unsure.",
        "Let users report mistakes, and keep a human checking.",
      ],
    },
    {
      id: "30.4",
      number: 4,
      title: "Test With Users",
      icon: "🧑‍🤝‍🧑",
      summary: "Respond to feedback from people testing your AI.",
      goals: ["respond to feedback from people testing your design"],
      steps: [
        step(
          "feedback",
          "🗣️",
          "Feedback is a gift",
          [
            "When people test your project, they'll find problems you didn't. That's good! It's much better to find problems before launch than after.",
            "Listen without getting defensive, figure out the real problem, and decide how to fix it.",
          ],
          check(
            "A tester says your app is confusing. Best reaction?",
            "Listen.",
            ["Ask what confused them, and fix it", "If one tester is confused, other people will be too."],
            ["Tell them they're using it wrong", "Their confusion is useful information."],
          ),
        ),
        step(
          "patterns",
          "📊",
          "Look for patterns",
          [
            "If one person has a problem, note it. If many people have the same problem, it's a top priority. And watch for problems that only some groups have, which can be fairness issues.",
          ],
          check(
            "Several testers using older phones say the app is very slow. What is that?",
            "A group pattern.",
            ["A sign the app is unfair to people with older phones", "When one group has the same problem, look at the design, not the group."],
            ["Nothing important, since they can buy a newer phone", "Patterns in one group can be fairness issues."],
          ),
        ),
      ],
      activityTitle: "Respond to feedback",
      activity: {
        kind: "scenario",
        prompt: "These made-up testers tried your recycling AI. Choose the best response to each.",
        scenes: [
          scene("pizza", "🍕", "\"It told me a greasy pizza box goes in recycling. My town says greasy boxes go in trash.\"", "Best response?", ["Check the rules, fix the label, and add greasy boxes", "It fixes this mistake, and the new photos help stop the next one."], ["Ignore it, because the AI is usually right about boxes", "Real mistakes need fixing."]),
          scene("dark", "🌙", "Several testers say it fails on photos taken at night in outdoor bins.", "Best response?", ["Add more dark, outdoor photos and retest", "Right. A data gap."], ["Tell people to only use it in the daylight", "Better to fix the gap."]),
          scene("language", "🌐", "\"My grandma only reads Spanish and couldn't use it.\"", "Best response?", ["Add Spanish, and test it with Spanish speakers", "Right. Making it work for more people."], ["Leave it, since only English speakers matter here", "Everyone in the community should be able to use it."]),
          scene("praise", "🎉", "\"I love it! It's so fast!\"", "Best response?", ["Say thanks, and keep watching for problems", "Right. Enjoy praise, keep improving."], ["Stop testing now, because it's perfect", "There's always more to learn."]),
        ],
      },
      takeaways: [
        "Feedback finds problems you missed.",
        "Look for patterns, especially ones affecting certain groups.",
        "Fix the data, the design, and the instructions based on what you learn.",
      ],
    },
    {
      id: "30.5",
      number: 5,
      title: "Pitch It",
      icon: "🎤",
      summary: "Put together your project card and finish the course.",
      goals: ["put together a project card that explains your AI design"],
      steps: [
        step(
          "pitch",
          "🎤",
          "A good pitch",
          [
            "A pitch explains your project quickly: the problem, how your AI helps, what data it uses, how you keep it fair and safe, and what you learned from testing.",
            "Being honest about limits makes a pitch stronger, not weaker.",
          ],
          check(
            "Should your pitch mention your AI's limits?",
            "Honesty builds trust.",
            ["Yes, being honest about limits builds trust", "People can plan around a limit they know about. A hidden one hurts them."],
            ["No, a good pitch should only say good things", "Hiding limits hurts trust."],
          ),
        ),
        step(
          "done",
          "🏆",
          "You made it!",
          [
            "You've learned what AI is, how it learns, how chatbots and images work, how to check facts, how to spot bias, how to stay safe, and how to design AI responsibly. That's a lot!",
            "Keep asking good questions. The world needs people who understand AI and care about using it well.",
          ],
          check(
            "What's the most important thing to keep doing with AI?",
            "Thinking.",
            ["Asking good questions and checking its answers", "AI will keep changing, but those two habits will always work."],
            ["Believing everything it says, since it keeps improving", "Always think for yourself."],
          ),
        ),
      ],
      activityTitle: "Your project card",
      activity: {
        kind: "build",
        prompt: "Build the project card for your recycling AI by choosing the strongest statement for each part.",
        title: "Project card: Recycling Helper AI",
        slots: [
          {
            id: "problem",
            label: "The problem",
            options: [
              { id: "clear", emoji: "♻️", text: "People in our community often put items in the wrong recycling bin", points: 2, note: "Clear and specific." },
              { id: "vague", emoji: "🌍", text: "The world has problems", points: 0, note: "Too vague to solve." },
            ],
          },
          {
            id: "how",
            label: "How the AI helps",
            options: [
              { id: "photo", emoji: "📷", text: "Snap a photo of an item, and it suggests the right bin, or says when it's unsure", points: 2, note: "Clear, honest, and useful." },
              { id: "magic", emoji: "🪄", text: "It magically fixes all recycling forever", points: 0, note: "Hype, not a plan." },
            ],
          },
          {
            id: "data",
            label: "Data and privacy",
            options: [
              { id: "min", emoji: "🔒", text: "Trained on varied item photos; the app keeps no names, faces, or locations", points: 2, note: "Strong privacy." },
              { id: "all", emoji: "🗂️", text: "Collects as much user data as possible", points: 0, note: "Collects far more than needed." },
            ],
          },
          {
            id: "safety",
            label: "Fairness and safety",
            options: [
              { id: "tested", emoji: "🧪", text: "Tested in different neighborhoods and languages, with a \"Wrong bin?\" button and human review", points: 2, note: "Tested, fair, and fixable." },
              { id: "trust", emoji: "😎", text: "No testing needed, trust us", points: 0, note: "Untested AI can't be trusted." },
            ],
          },
          {
            id: "limits",
            label: "Honest limits",
            options: [
              { id: "honest", emoji: "🙋", text: "It can still make mistakes, especially with rare items, so check the bin sign when unsure", points: 2, note: "Honesty builds trust." },
              { id: "perfect", emoji: "💯", text: "It's 100% accurate", points: 0, note: "No AI is perfect." },
            ],
          },
        ],
      },
      takeaways: [
        "A good pitch covers the problem, the solution, data, safety, and limits.",
        "Being honest about limits makes your project stronger.",
        "You finished the course! Keep asking good questions about AI.",
      ],
    },
  ],
};
