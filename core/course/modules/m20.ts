// Module 20: Rules for AI: Who Decides? Content only; see core/course/types.ts for the shapes.
// EU AI Act examples follow its four risk levels (in force since August 2024, applied in phases).

import { check, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_20: CourseModuleDef = {
  number: 20,
  title: "Rules for AI: Who Decides?",
  icon: "📜",
  question: "Who should make the rules for AI?",
  summary: "Why rules matter, who makes them, sorting AI by risk, school AI policies, and your own rulebook.",
  lessons: [
    {
      id: "20.1",
      number: 1,
      title: "Why Rules?",
      icon: "🚦",
      summary: "Decide which AI situations need rules.",
      goals: ["identify harms that AI rules try to prevent"],
      steps: [
        step(
          "why",
          "🚦",
          "Rules prevent harm",
          [
            "We have rules for cars (seat belts, speed limits) and medicine (testing before selling). As AI affects jobs, schools, health, and safety, people are making rules for it too.",
            "Rules try to prevent harms like unfair decisions, privacy invasions, dangerous mistakes, and people being tricked.",
          ],
          check(
            "Why do we need rules for AI?",
            "Think about seat belts.",
            ["To prevent harms like unfairness and mistakes", "Good rules stop harm before it happens and say who has to fix it."],
            ["To make AI less fun for the people who use it", "Rules are about preventing harm."],
          ),
        ),
        step(
          "balance",
          "⚖️",
          "Balancing safety and progress",
          [
            "Too few rules can let harmful AI spread. Too many, or badly designed rules, can slow down helpful uses. Rule-makers try to balance both, and people disagree about where the balance should be.",
          ],
          check(
            "What's the challenge in making AI rules?",
            "Two goals.",
            ["Protecting people while allowing helpful uses", "Rules that are too loose let people get hurt. Too strict, and helpful tools never get made."],
            ["There isn't one: good rules are easy to write", "Balancing safety and progress is hard."],
          ),
        ),
      ],
      activityTitle: "Needs a rule?",
      activity: {
        kind: "sort",
        prompt: "Does each AI situation need a rule, or is it fine without special rules?",
        bins: [
          { id: "rule", label: "Needs a rule", emoji: "📜" },
          { id: "fine", label: "Fine without special rules", emoji: "👌" },
        ],
        items: [
          { id: "deepfake", emoji: "🎭", text: "AI-made videos of real people saying things they never said", bin: "rule", why: "Can trick people and harm reputations." },
          { id: "games", emoji: "🎮", text: "AI that controls enemies in a video game", bin: "fine", why: "Low risk to anyone." },
          { id: "hiring", emoji: "💼", text: "AI that decides who gets job interviews", bin: "rule", why: "Can be unfair and affects people's lives." },
          { id: "spam", emoji: "📧", text: "A spam filter", bin: "fine", why: "Low risk, and you can check your spam folder." },
          { id: "medical", emoji: "🩺", text: "AI that helps diagnose diseases", bin: "rule", why: "Mistakes could hurt patients, so it needs testing like medicine." },
          { id: "kids", emoji: "🧒", text: "Apps that collect kids' data to train AI", bin: "rule", why: "Kids' privacy needs protection." },
        ],
      },
      takeaways: [
        "AI rules aim to prevent unfairness, privacy harms, dangerous mistakes, and deception.",
        "Low-risk uses usually don't need special rules.",
        "Rule-makers balance protecting people with allowing helpful uses.",
      ],
    },
    {
      id: "20.2",
      number: 2,
      title: "Who Makes the Rules",
      icon: "🏛️",
      summary: "Match rule-makers to the rules they set.",
      goals: ["identify who makes rules for AI: governments, companies, schools, families, and users"],
      steps: [
        step(
          "who",
          "🏛️",
          "Many rule-makers",
          [
            "Governments pass laws. Companies set rules for their own products (like age limits). Schools set policies for class. Families set house rules. And you make your own choices.",
          ],
          check(
            "Who usually sets the rule \"you must be 13 to use this chatbot\"?",
            "The product's own rules.",
            ["The company that makes the chatbot", "Right. It's in their terms of use, often because of laws like COPPA."],
            ["The teacher who runs your class", "Teachers set class rules, not app age limits."],
          ),
        ),
        step(
          "voice",
          "📣",
          "You have a voice",
          [
            "Students can influence rules too: by giving feedback on school policies, joining student councils, or writing to leaders. Young people are some of the most affected by AI, so their views matter.",
          ],
          check(
            "How can a student influence their school's AI policy?",
            "Speak up.",
            ["Share feedback through the student council", "You're one of the people the policy is about, so your view is useful."],
            ["They can't: students never influence rules", "Students can and do influence school rules."],
          ),
        ),
      ],
      activityTitle: "Match the rule-maker",
      activity: {
        kind: "match",
        prompt: "Match each rule to who usually makes it.",
        pairs: [
          { id: "law", emoji: "🏛️", left: "A national law limiting how companies use kids' data", right: "Government", why: "Laws come from governments." },
          { id: "terms", emoji: "🏢", left: "A chatbot's minimum age in its terms of use", right: "The company", why: "Companies set their own product rules." },
          { id: "school", emoji: "🏫", left: "\"AI is allowed for brainstorming but not for final essays\"", right: "The school or teacher", why: "Schools set class policies." },
          { id: "home", emoji: "🏠", left: "\"No AI chat apps after 9 p.m.\"", right: "Your family", why: "Families set house rules." },
          { id: "me", emoji: "🧑", left: "\"I always check AI answers before using them\"", right: "You", why: "Your own habits are rules you set." },
        ],
      },
      takeaways: [
        "Governments, companies, schools, families, and you all make AI rules.",
        "Each sets different kinds of rules.",
        "Students can influence rules by speaking up.",
      ],
    },
    {
      id: "20.3",
      number: 3,
      title: "Sorting by Risk",
      icon: "🚥",
      summary: "Sort AI uses into risk levels, like the EU AI Act does.",
      goals: ["sort AI uses by risk level, like the European Union's AI Act"],
      steps: [
        step(
          "act",
          "🇪🇺",
          "The EU AI Act",
          [
            "In 2024, the European Union passed the AI Act, one of the first big AI laws. It sorts AI by risk.",
            "Banned: uses seen as too harmful, like governments giving people \"social scores\". High risk: allowed with strict checks, like AI used in hiring or grading exams. Transparency: people must be told, like when talking to a chatbot or seeing a deepfake. Minimal risk: few extra rules, like spam filters.",
          ],
          check(
            "Under the EU AI Act, what happens with high-risk AI like hiring tools?",
            "Allowed, but…",
            ["It's allowed, but only with strict checks", "High-risk tools can change someone's life, so they need testing and human oversight."],
            ["It's completely banned in every country there", "Banned is the top level; high-risk is allowed with checks."],
          ),
        ),
        step(
          "idea",
          "🎚️",
          "Why sort by risk?",
          [
            "Sorting by risk means the strictest rules go where harm is most likely, without burdening low-risk uses like game AI. Other places are making their own approaches.",
          ],
          check(
            "What's the main idea of sorting AI by risk?",
            "Strict where it matters.",
            ["Strictest rules for the most harmful uses", "A tool that can cost someone a job needs more care than one that picks songs."],
            ["The very same rules for every kind of AI", "Risk-based rules treat uses differently."],
          ),
        ),
      ],
      activityTitle: "Risk sorter",
      activity: {
        kind: "sort",
        prompt: "Sort each AI use into the EU AI Act's risk levels.",
        bins: [
          { id: "banned", label: "Banned", emoji: "🔒" },
          { id: "high", label: "High risk: strict checks", emoji: "🔶" },
          { id: "transparent", label: "Must tell people", emoji: "📢" },
          { id: "minimal", label: "Minimal risk", emoji: "🟢" },
        ],
        items: [
          { id: "social", emoji: "🔢", text: "A government scoring citizens' behavior to decide how they're treated", bin: "banned", why: "Social scoring is banned." },
          { id: "emotion", emoji: "😐", text: "AI that reads students' emotions in class", bin: "banned", why: "The Act bans emotion recognition in schools and workplaces (with narrow exceptions)." },
          { id: "exam", emoji: "📝", text: "AI that grades exams that decide school placements", bin: "high", why: "Education decisions are high risk." },
          { id: "cv", emoji: "💼", text: "AI that screens job applications", bin: "high", why: "Hiring is high risk." },
          { id: "chatbot", emoji: "💬", text: "A customer-service chatbot", bin: "transparent", why: "People must be told they're talking to AI." },
          { id: "deepfake", emoji: "🎭", text: "An AI-made video that looks real", bin: "transparent", why: "Deepfakes must be labeled." },
          { id: "spamfilter", emoji: "📧", text: "An email spam filter", bin: "minimal", why: "Low risk." },
          { id: "gameai", emoji: "🎮", text: "AI characters in a video game", bin: "minimal", why: "Low risk." },
        ],
      },
      takeaways: [
        "The EU AI Act sorts AI into banned, high-risk, transparency, and minimal-risk levels.",
        "The strictest rules go to the most harmful uses.",
        "Different places are taking different approaches to AI rules.",
      ],
    },
    {
      id: "20.4",
      number: 4,
      title: "AI Rules at School",
      icon: "🏫",
      summary: "Apply a sample school AI policy to real-feeling situations.",
      goals: ["apply a school AI policy to different situations"],
      steps: [
        step(
          "policy",
          "📋",
          "A sample policy",
          [
            "Here's a made-up school's AI policy. 1: AI may be used for brainstorming and practice. 2: AI may not write work you turn in, unless the teacher says so. 3: If you use AI, say how. 4: Never put personal info into AI tools. 5: Check AI facts.",
            "Real schools' policies differ, so always check yours.",
          ],
          check(
            "The school policy allows AI for brainstorming and practice. Can you use AI to quiz yourself before a test?",
            "Rule 1.",
            ["Yes, that's practice", "Practicing with AI is what rule 1 allows, because you're still doing the learning."],
            ["No, AI is never allowed", "Rule 1 allows practice."],
          ),
        ),
        step(
          "spirit",
          "🧭",
          "The spirit of the rules",
          [
            "Policies can't list every situation. When unsure, think about why the rules exist (learning, honesty, privacy) and ask your teacher.",
          ],
          check(
            "A situation isn't covered by the policy. What should you do?",
            "When unsure…",
            ["Ask the teacher", "A quick question now is easier than getting in trouble later."],
            ["Assume anything goes", "When unsure, ask."],
          ),
        ),
      ],
      activityTitle: "Apply the policy",
      activity: {
        kind: "scenario",
        prompt: "Use the sample school policy from the lesson. Choose the response that follows it.",
        scenes: [
          scene("ideas", "💡", "You use AI to brainstorm topics for a science fair, then pick one and do the project yourself.", "Is it allowed?", ["Yes, if you mention you used it for ideas", "Right. Rules 1 and 3."], ["No, using AI is never allowed in this class", "Rule 1 allows brainstorming."]),
          scene("essay", "📝", "You ask AI to write your history essay, then turn it in.", "Is it allowed?", ["No, rule 2 says AI can't write your work", "Changing a few words doesn't make it your work."], ["Yes, as long as you change a few of the words", "It's still AI's work."]),
          scene("name", "📛", "A homework app asks for your full name and school before helping.", "What does the policy say?", ["Don't share it: rule 4 says no personal info", "A homework app doesn't need to know who you are or where you go to school."], ["Share it, because it's needed for your homework", "Rule 4 applies to all AI tools."]),
          scene("facts", "📅", "AI tells you a date for your report.", "What does the policy say?", ["Check it in a trusted source (rule 5)", "AI can sound sure and be wrong, so facts need a second source."], ["Use it as is, since the AI sounded sure", "Rule 5 says check AI facts."]),
          scene("unclear", "❓", "You're not sure if using AI to fix grammar in your essay is okay.", "What should you do?", ["Ask your teacher", "Right. When unsure, ask."], ["Do it and hope", "Ask first."]),
        ],
      },
      takeaways: [
        "School AI policies usually allow learning uses and protect honesty and privacy.",
        "Say how you used AI, and check its facts.",
        "When unsure, think about the purpose and ask your teacher.",
      ],
    },
    {
      id: "20.5",
      number: 5,
      title: "Make a Class Rulebook",
      icon: "📘",
      summary: "Build a set of AI rules for a class and get feedback.",
      goals: ["build a set of AI rules and explain why each one matters"],
      steps: [
        step(
          "good",
          "📘",
          "What makes a good rule?",
          [
            "Good rules are clear, have a reason, can actually be followed, and protect what matters: learning, honesty, privacy, and fairness.",
          ],
          check(
            "Which is a better rule?",
            "Clear and possible to follow.",
            ["\"Say when and how you used AI on it.\"", "Right. Clear and doable."],
            ["\"Be good and responsible with AI.\"", "Too vague to follow."],
          ),
        ),
        step(
          "fair",
          "🤝",
          "Rules should be fair to everyone",
          [
            "A rule that requires paid AI tools would be unfair to students who can't afford them. Good rules work for everyone in the class.",
          ],
          check(
            "Why is \"everyone must use a paid AI app\" a problem?",
            "Can everyone afford it?",
            ["Not everyone can afford it", "A fair rule has to work for every student in the class."],
            ["Paid apps are always worse", "It's about fairness, not quality."],
          ),
        ),
      ],
      activityTitle: "Build your rulebook",
      activity: {
        kind: "build",
        prompt: "Write your class's AI rulebook by choosing one rule for each topic.",
        title: "Our class AI rulebook",
        slots: [
          {
            id: "learning",
            label: "Learning",
            options: [
              { id: "practice", emoji: "📚", text: "AI is for practice and explanations, not for doing graded work", points: 2, note: "Protects learning while allowing helpful uses." },
              { id: "ban", emoji: "🔒", text: "AI is banned for everything, always", points: 1, note: "Simple, but blocks helpful uses like practice." },
              { id: "anything", emoji: "🎉", text: "Use AI for anything, anytime", points: 0, note: "Students could skip the learning." },
            ],
          },
          {
            id: "honesty",
            label: "Honesty",
            options: [
              { id: "say", emoji: "🗣️", text: "Always say when and how you used AI", points: 2, note: "Clear and builds trust." },
              { id: "none", emoji: "🤐", text: "No need to mention AI", points: 0, note: "Hides how work was made." },
            ],
          },
          {
            id: "privacy",
            label: "Privacy",
            options: [
              { id: "noinfo", emoji: "🔒", text: "Never put personal info (names, addresses, photos) into AI", points: 2, note: "Protects everyone." },
              { id: "some", emoji: "🤷", text: "Personal info is fine if the app seems safe", points: 0, note: "Hard to judge, and risky." },
            ],
          },
          {
            id: "checking",
            label: "Checking",
            options: [
              { id: "check", emoji: "🔍", text: "Check AI facts in a trusted source before using them", points: 2, note: "Catches made-up facts." },
              { id: "trust", emoji: "😌", text: "AI facts are always right", points: 0, note: "AI makes things up sometimes." },
            ],
          },
          {
            id: "fairness",
            label: "Fairness",
            options: [
              { id: "free", emoji: "🆓", text: "Only use AI tools that are free for everyone, or provided by the school", points: 2, note: "Everyone has the same chance." },
              { id: "paid", emoji: "💳", text: "Students who pay for better AI get to use it", points: 0, note: "Unfair to students who can't afford it." },
            ],
          },
        ],
      },
      takeaways: [
        "Good rules are clear, doable, and have a reason.",
        "AI rules should protect learning, honesty, privacy, and fairness.",
        "Rules should work for every student.",
      ],
    },
  ],
};
