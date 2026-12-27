// Module 29: The Future of AI. Content only; see core/course/types.ts for the shapes.
// Dates: "artificial intelligence" named for the 1956 Dartmouth workshop; Deep Blue 1997;
// AlexNet/ImageNet 2012; AlphaGo 2016; ChatGPT November 2022; AlphaFold Nobel 2024.

import { check, round, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_29: CourseModuleDef = {
  number: 29,
  title: "The Future of AI",
  icon: "🚀",
  question: "Where is AI going, and what's my part in it?",
  summary: "Hype vs real, a short history, what AI still can't do, careers, and the big questions.",
  lessons: [
    {
      id: "29.1",
      number: 1,
      title: "Hype or Real?",
      icon: "📰",
      summary: "Judge made-up AI headlines.",
      goals: ["judge AI headlines as hype, realistic, or needing checking"],
      steps: [
        step(
          "hype",
          "🎈",
          "Hype",
          [
            "Hype is when something is described as way bigger or more certain than it is. AI headlines often say \"AI will replace all teachers next year!\" or \"AI is now conscious!\" These grab attention but usually aren't backed by evidence.",
          ],
          check(
            "Which headline sounds most like hype?",
            "Big, certain, and dramatic.",
            ["\"AI will solve every problem in the world by next year!\"", "Right. Huge claim, no evidence."],
            ["\"A new AI tool helps doctors spot eye disease in some clinics\"", "Specific and realistic."],
          ),
        ),
        step(
          "check",
          "🔍",
          "Checking claims",
          [
            "Ask: Who says so? Is there evidence? Does it say \"could\" or \"will\"? Is someone selling something? Realistic news is usually specific about what was tested and where.",
          ],
          check(
            "A company selling an AI app says it's \"100% accurate\". What should you think?",
            "Who's saying it?",
            ["Be skeptical: they're selling it, and no AI is perfect", "Ask who says so and what they get out of it. Then look for proof."],
            ["Trust it, because companies have to tell the whole truth", "Sellers have reasons to exaggerate."],
          ),
        ),
      ],
      activityTitle: "Judge the headline",
      activity: {
        kind: "sort",
        prompt: "These headlines are made up. Is each one hype, realistic, or does it need checking?",
        bins: [
          { id: "hype", label: "Hype", emoji: "🎈" },
          { id: "real", label: "Realistic", emoji: "🛠️" },
          { id: "check", label: "Needs checking", emoji: "🔍" },
        ],
        items: [
          { id: "conscious", emoji: "🤯", text: "\"Chatbot is secretly alive and has feelings!\"", bin: "hype", why: "No evidence; chatbots predict words." },
          { id: "jobs", emoji: "💼", text: "\"AI will take every single job by 2030!\"", bin: "hype", why: "Huge, certain claim. Jobs change, but it's more complicated." },
          { id: "weather", emoji: "🌦️", text: "\"Weather service tests AI model alongside its regular forecasts\"", bin: "real", why: "Specific and realistic." },
          { id: "cure", emoji: "💊", text: "\"Startup says its AI found a cure for colds\"", bin: "check", why: "One company's claim; look for testing and expert review." },
          { id: "captions", emoji: "💬", text: "\"School adds AI live captions to help students follow lectures\"", bin: "real", why: "A specific, common use." },
          { id: "study", emoji: "📊", text: "\"New study: AI tutors double test scores\"", bin: "check", why: "Find out who did the study, how big it was, and whether others agree." },
        ],
      },
      takeaways: [
        "Hype makes big, certain claims without evidence.",
        "Ask who says so, what evidence there is, and whether they're selling something.",
        "Realistic news is specific about what was tested.",
      ],
    },
    {
      id: "29.2",
      number: 2,
      title: "A Short History",
      icon: "⏳",
      summary: "Put key moments in AI history in the right era.",
      goals: ["place key moments in AI history in order"],
      steps: [
        step(
          "start",
          "📜",
          "Older than you think",
          [
            "The name \"artificial intelligence\" was coined for a 1956 summer workshop at Dartmouth College. Early researchers were very hopeful, but progress was slower than promised.",
            "When results didn't match the hype, money and interest dried up for years. These slow periods are called \"AI winters\".",
          ],
          check(
            "What's an \"AI winter\"?",
            "After the hype.",
            ["A time when interest and money for AI dropped", "Big promises weren't met, so people stopped paying for research for years."],
            ["A cold season when a lot of computers freeze up", "It's about interest and funding, not weather."],
          ),
        ),
        step(
          "boom",
          "💥",
          "The deep-learning boom",
          [
            "In 1997, IBM's Deep Blue beat the world chess champion. In 2012, a neural network won an image-recognition contest by a huge margin, starting the deep-learning boom. In 2016, AlphaGo beat a top Go player. In late 2022, ChatGPT made chatbots popular with millions of people.",
          ],
          check(
            "What helped start the deep-learning boom in 2012?",
            "Images.",
            ["A neural network winning an image contest", "It beat the other programs by so much that researchers everywhere switched to the idea."],
            ["The invention of the very first computer", "Computers existed long before 2012."],
          ),
        ),
      ],
      activityTitle: "Place it in time",
      activity: {
        kind: "sort",
        prompt: "Put each moment in the right time period.",
        bins: [
          { id: "early", label: "1950s to 1980s", emoji: "📼" },
          { id: "mid", label: "1990s to 2000s", emoji: "💾" },
          { id: "tens", label: "2010s", emoji: "📱" },
          { id: "now", label: "2020s", emoji: "🚀" },
        ],
        items: [
          { id: "name", emoji: "🏷️", text: "The name \"artificial intelligence\" is made up for a summer workshop", bin: "early", why: "It was coined in 1955 to plan a 1956 workshop at Dartmouth College." },
          { id: "winter", emoji: "❄️", text: "The first \"AI winter\": interest and money dry up", bin: "early", why: "The 1970s, with another slowdown in the late 1980s." },
          { id: "chess", emoji: "♟️", text: "A computer beats the world chess champion", bin: "mid", why: "Deep Blue, 1997." },
          { id: "imagenet", emoji: "🖼️", text: "A neural network wins a big image-recognition contest, starting the deep-learning boom", bin: "tens", why: "2012." },
          { id: "go", emoji: "⚫", text: "AlphaGo beats a top Go player", bin: "tens", why: "2016." },
          { id: "chatgpt", emoji: "💬", text: "ChatGPT makes chatbots popular with millions of people", bin: "now", why: "Released in late 2022." },
          { id: "nobel", emoji: "🏅", text: "AI protein research wins a Nobel Prize in Chemistry", bin: "now", why: "2024." },
        ],
      },
      takeaways: [
        "AI got its name in the 1950s, for a 1956 workshop.",
        "AI history has booms and \"AI winters\" when hype outran results.",
        "The 2012 deep-learning boom led to today's AI.",
      ],
    },
    {
      id: "29.3",
      number: 3,
      title: "What AI Still Can't Do",
      icon: "🧗",
      summary: "Predict which tasks are still hard for AI.",
      goals: ["predict which tasks are still hard for AI"],
      steps: [
        step(
          "hard",
          "🧗",
          "Surprisingly hard things",
          [
            "AI can beat chess champions but struggles with things kids find easy: folding laundry, understanding a brand-new situation, knowing when it doesn't know something, and real common sense.",
            "Researchers call this surprising pattern Moravec's paradox: what's hard for people can be easy for computers, and the reverse.",
          ],
          check(
            "Which is harder for a robot today?",
            "Moravec's paradox.",
            ["Folding a messy pile of laundry", "Right. Real-world physical tasks are tough."],
            ["Multiplying two really huge numbers", "Computers find that easy."],
          ),
        ),
        step(
          "change",
          "🔄",
          "The line keeps moving",
          [
            "What AI can do keeps changing, so it's smart to stay curious and check for yourself rather than trusting old or hyped claims. Things that need judgment, care, and responsibility will stay human jobs.",
          ],
          check(
            "Why should you be careful saying \"AI can never do X\"?",
            "Things change.",
            ["What AI can do keeps changing", "Right. Stay curious and check."],
            ["AI can already do everything", "It can't; but the line keeps moving."],
          ),
        ),
      ],
      activityTitle: "Easy or hard for AI?",
      activity: {
        kind: "predict",
        prompt: "Predict whether each task is easy or still hard for today's AI.",
        rounds: [
          round("chess", "♟️", "Winning a game of chess.", check("Easy or hard for AI?", "Clear rules.", ["Easy", "Right. Clear rules and lots of practice."], ["Hard", "Chess AI has beaten champions since 1997."])),
          round("laundry", "👕", "Folding a messy pile of different clothes.", check("Easy or hard for a robot?", "Floppy, messy, real world.", ["Still hard", "Right. Floppy fabric and messy piles are tricky."], ["Easy", "Real-world handling is still hard."])),
          round("unknown", "🤷", "Saying \"I don't know\" instead of making something up.", check("Easy or hard for chatbots?", "Remember made-up facts.", ["Still hard", "Right. Chatbots often sound sure even when wrong."], ["Easy", "Chatbots still make things up."])),
          round("sort", "🔢", "Sorting a million numbers.", check("Easy or hard?", "Computers love this.", ["Easy", "Right. Plain computer programs do it in a blink."], ["Hard", "Computers find this easy."])),
          round("new", "🌋", "Handling a totally new situation it has never seen data about.", check("Easy or hard?", "Training data.", ["Still hard", "Right. AI learns from examples; brand-new situations are tough."], ["Easy", "Without examples, AI struggles."])),
        ],
      },
      takeaways: [
        "AI is great at clear-rule tasks and struggles with messy real-world ones.",
        "Knowing when it doesn't know is still hard for AI.",
        "What AI can do keeps changing, so stay curious and check.",
      ],
    },
    {
      id: "29.4",
      number: 4,
      title: "Careers With AI",
      icon: "👩‍🚀",
      summary: "Match careers to how they use AI.",
      goals: ["match careers to how they use AI, beyond just coding"],
      steps: [
        step(
          "careers",
          "🧑‍🔧",
          "Not just coders",
          [
            "AI shows up in almost every career. Doctors use it to read scans, farmers to watch crops, artists as a tool, lawyers to search documents, and scientists to find patterns.",
            "Many AI jobs don't involve coding at all: designing AI that's fair, testing it, explaining it, and making rules for it.",
          ],
          check(
            "Do you need to be a coder to work with AI?",
            "Many roles.",
            ["No, many careers use AI or help shape it", "Artists, doctors, teachers, and lawyers all help decide how AI is used."],
            ["Yes, only coders get to work with any AI", "Lots of non-coding careers use and shape AI."],
          ),
        ),
        step(
          "skills",
          "🧠",
          "Skills that matter",
          [
            "Skills like asking good questions, checking information, being fair, working in teams, and explaining things clearly matter in every AI-related career. You've been practicing them in this course!",
          ],
          check(
            "Which skill from this course helps in many careers?",
            "You've practiced it.",
            ["Checking whether information is true", "People believe all kinds of things online. Someone who checks is valuable anywhere."],
            ["Memorizing the names of chatbots", "Thinking skills matter more."],
          ),
        ),
      ],
      activityTitle: "Match the career",
      activity: {
        kind: "match",
        prompt: "Match each career to one way it can use AI.",
        pairs: [
          { id: "farmer", emoji: "🧑‍🌾", left: "Farmer", right: "Drone photos that spot thirsty or sick crops", why: "Helps use less water and fewer chemicals." },
          { id: "doctor", emoji: "🩺", left: "Doctor", right: "A second check on X-rays and scans", why: "AI flags; the doctor decides." },
          { id: "designer", emoji: "🎨", left: "Graphic designer", right: "Quickly testing many layout ideas", why: "A tool for exploring, with the designer choosing." },
          { id: "ranger", emoji: "🌲", left: "Wildlife ranger", right: "Sorting thousands of camera trap photos", why: "Saves time counting animals." },
          { id: "policy", emoji: "🏛️", left: "Lawmaker", right: "Writing fair rules for how AI can be used", why: "Shaping AI doesn't require coding." },
          { id: "tester", emoji: "🧪", left: "AI fairness tester", right: "Checking whether AI works equally well for everyone", why: "A whole career built around testing AI." },
        ],
      },
      takeaways: [
        "AI shows up in almost every career.",
        "Many AI jobs, like testing, explaining, and rule-making, don't need coding.",
        "Asking good questions and checking facts help in every career.",
      ],
    },
    {
      id: "29.5",
      number: 5,
      title: "Big Questions",
      icon: "🌌",
      summary: "Compare different views on how far AI should go.",
      goals: ["compare different views on how far AI should go"],
      steps: [
        step(
          "views",
          "🗣️",
          "People disagree",
          [
            "Thoughtful people disagree about AI's future. Some focus on its benefits, like medicine and science. Some worry about harms happening now, like bias and misinformation. Some worry about very powerful future AI.",
            "You don't have to pick one side. Good thinkers listen to different views and look at the evidence.",
          ],
          check(
            "What's a good way to think about big AI questions?",
            "Listen and look.",
            ["Listen to different views and look at evidence", "You'll understand the question better, even if you don't change your mind."],
            ["Agree with whoever sounds the loudest about it", "Loud isn't the same as right."],
          ),
        ),
        step(
          "you",
          "🌱",
          "Your voice matters",
          [
            "Your generation will help decide how AI is used. By understanding how it works, you can make smart choices, speak up, and maybe build better AI yourself.",
          ],
          check(
            "Why does your understanding of AI matter?",
            "Who will decide?",
            ["You'll help decide how AI gets used", "Today's students will vote on it, build it, and live with it."],
            ["It doesn't, since adults decide it all", "Young people's voices shape the future too."],
          ),
        ),
      ],
      activityTitle: "Consider the view",
      activity: {
        kind: "scenario",
        prompt: "These made-up students share different views. There's no single right opinion, but there are better and worse ways to think. Choose the most thoughtful response.",
        scenes: [
          scene("excited", "🤩", "Priya says, \"AI will cure diseases! We should use it everywhere, as fast as possible.\"", "Most thoughtful response?", ["\"It could help. How do we test it first?\"", "Right. Sees benefits and asks about safety."], ["\"You're totally wrong. AI is always bad.\"", "Dismissing a view without reasons isn't thoughtful."]),
          scene("worried", "😟", "Marcus says, \"AI is biased and spreads fake news. We should ban it.\"", "Most thoughtful response?", ["\"Those are real. Could rules and testing help?\"", "Right. Takes the worry seriously and weighs options."], ["\"Nope. Nothing bad ever really happens with AI.\"", "Real harms exist; ignoring them isn't thoughtful."]),
          scene("future", "🔭", "Sam says, \"Someday AI might be smarter than people. Shouldn't we plan for that now?\"", "Most thoughtful response?", ["\"Experts disagree. What does the evidence say?\"", "Right. Curious and evidence-based."], ["\"That's silly. Nobody should ever think about it.\"", "It's a real debate among experts."]),
          scene("own", "🧑", "Someone asks what YOU think about AI's future.", "Most thoughtful approach?", ["Share your view, and stay open to new evidence", "Right. That's thinking like a scientist."], ["Refuse to have any opinion about it, just to be safe", "Your view matters; share it with reasons."]),
        ],
      },
      takeaways: [
        "Thoughtful people disagree about AI's future.",
        "Good thinkers listen, look at evidence, and stay open to changing their minds.",
        "Your generation will help decide how AI is used.",
      ],
    },
  ],
};
