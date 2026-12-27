// Module 25: AI That Helps People (accessibility). Content only; see core/course/types.ts.

import { check, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_25: CourseModuleDef = {
  number: 25,
  title: "AI That Helps People",
  icon: "🫶",
  question: "How can AI make the world more accessible?",
  summary: "Image descriptions, speech tools, translation, designing with people, and a helper for your community.",
  lessons: [
    {
      id: "25.1",
      number: 1,
      title: "Describing the World",
      icon: "👓",
      summary: "Find the mistakes in AI image descriptions.",
      goals: ["explain how AI image descriptions help blind and low-vision people, and where they go wrong"],
      steps: [
        step(
          "describe",
          "🗣️",
          "Pictures into words",
          [
            "Blind and low-vision people often use screen readers, which read text aloud. Pictures need a text description, called alt text, so screen readers can describe them.",
            "AI can write image descriptions automatically, and some apps can describe what a phone camera sees. That's a big help, but AI descriptions can be wrong or miss what matters.",
          ],
          check(
            "Why do pictures online need text descriptions?",
            "How does a screen reader work?",
            ["So screen readers can describe them to people", "A screen reader speaks text out loud, so a picture needs words to be heard."],
            ["So that the pictures make a page load faster", "It's about access, not speed."],
          ),
        ),
        step(
          "matters",
          "🎯",
          "Describe what matters",
          [
            "A good description focuses on what's important. For a photo of a school sign that says \"Field trip cancelled\", the words on the sign matter most.",
          ],
          check(
            "Which description of a field trip sign is most useful?",
            "What would you need to know?",
            ["\"A sign: Field trip cancelled due to rain.\"", "Right. The message is what matters."],
            ["\"A white rectangle with words on a brick wall.\"", "Accurate, but misses the important part."],
          ),
        ),
      ],
      activityTitle: "Check the description",
      activity: {
        kind: "spot",
        prompt: "An AI wrote each description for a screen reader. Tap the part that's wrong.",
        rounds: [
          {
            id: "dog",
            emoji: "🐕",
            title: "Photo: a girl walking a brown dog in a park.",
            parts: [{ text: "A girl" }, { text: "walking a brown cat", wrong: true }, { text: "in a park." }],
            explain: "It's a dog. A wrong animal can confuse the whole picture for someone who can't see it.",
          },
          {
            id: "menu",
            emoji: "🍽️",
            title: "Photo: a cafeteria menu showing \"Pizza: $3\".",
            parts: [{ text: "A cafeteria menu board." }, { text: "It says: Pizza, $8.", wrong: true }, { text: "Bright colors." }],
            explain: "The price is $3. Wrong numbers can cause real problems.",
          },
          {
            id: "sign",
            emoji: "🚧",
            title: "Photo: a sign reading \"Wet floor. Use other door.\"",
            parts: [{ text: "A yellow sign" }, { text: "in a hallway" }, { text: "that says: Welcome!", wrong: true }],
            explain: "The sign is a warning. Missing it could mean slipping. Text in images is especially important.",
          },
        ],
      },
      takeaways: [
        "Image descriptions (alt text) let screen readers describe pictures.",
        "AI can write descriptions quickly, but can get important details wrong.",
        "Good descriptions focus on what matters most, like words on signs.",
      ],
    },
    {
      id: "25.2",
      number: 2,
      title: "Talk to Type, Type to Talk",
      icon: "🗨️",
      summary: "Match speech tools to the people they help.",
      goals: ["match speech and text tools to the people they help"],
      steps: [
        step(
          "tools",
          "🧰",
          "Speech tools help many people",
          [
            "Live captions help Deaf and hard-of-hearing people follow speech. Voice typing helps people who find typing hard. Text-to-speech helps people who can't speak, and people with dyslexia who find reading tiring.",
          ],
          check(
            "Who do live captions help most?",
            "Captions turn speech into text.",
            ["Deaf and hard-of-hearing people", "Right. (They also help in noisy places!)"],
            ["People who can't see the screen", "They'd need audio, not text."],
          ),
        ),
        step(
          "curb",
          "🛤️",
          "Helping one group helps everyone",
          [
            "Curb cuts (the ramps at sidewalk corners) were made for wheelchair users but help people with strollers, bikes, and suitcases too. Accessibility features often help everyone, like captions in a loud room.",
          ],
          check(
            "What's the \"curb cut effect\"?",
            "Ramps help more than one group.",
            ["Features made for some end up helping many", "Ramps built for wheelchairs also help strollers, carts, and suitcases."],
            ["Curbs are bad and cities should remove them", "It's about features that help everyone."],
          ),
        ),
      ],
      activityTitle: "Match the tool",
      activity: {
        kind: "match",
        prompt: "Match each person to the tool that would help most.",
        pairs: [
          { id: "deaf", emoji: "🧏", left: "A Deaf student in a class lecture", right: "Live captions", why: "Captions turn speech into text in real time." },
          { id: "blind", emoji: "🦯", left: "A blind student reading a website", right: "A screen reader", why: "It reads the screen aloud." },
          { id: "nonspeaking", emoji: "🤐", left: "A person who can't speak", right: "Text-to-speech app", why: "They type, and the app speaks for them." },
          { id: "hands", emoji: "✋", left: "A person who can't use a keyboard", right: "Voice typing", why: "They speak, and it types." },
          { id: "dyslexia", emoji: "📖", left: "A student with dyslexia reading a long chapter", right: "Read-aloud with highlighted words", why: "Hearing and seeing together can make reading easier." },
        ],
      },
      takeaways: [
        "Captions, screen readers, text-to-speech, and voice typing help many people.",
        "Features for some people often help everyone (the curb cut effect).",
        "These tools still make mistakes, so they keep improving with feedback.",
      ],
    },
    {
      id: "25.3",
      number: 3,
      title: "Translation",
      icon: "🌐",
      summary: "Spot where AI translation gets idioms and slang wrong.",
      goals: ["explain where AI translation struggles, like idioms and slang"],
      steps: [
        step(
          "translate",
          "🌐",
          "Breaking language barriers",
          [
            "AI translation helps families, travelers, and students talk across languages. It has gotten much better, especially for common languages with lots of training text.",
            "It still struggles with idioms (\"break a leg\"), slang, jokes, and languages with less text online.",
          ],
          check(
            "Which is hardest for AI translation?",
            "Words that don't mean what they say.",
            ["Idioms like \"it's raining cats and dogs\"", "Right. Word-by-word translation gets them wrong."],
            ["Simple sentences like \"I like apples\"", "Simple sentences are usually translated well."],
          ),
        ),
        step(
          "important",
          "⚠️",
          "Important messages need a human",
          [
            "For important things, like medical instructions, legal papers, or school forms, a human translator is safer. A small translation mistake can change the meaning.",
          ],
          check(
            "A family needs to understand a doctor's instructions in another language. What's best?",
            "High stakes.",
            ["A professional human interpreter", "Right. Many hospitals offer them."],
            ["A quick AI translation, no checking", "Mistakes here could be dangerous."],
          ),
        ),
      ],
      activityTitle: "Lost in translation",
      activity: {
        kind: "spot",
        prompt: "An AI translated each message word by word. Tap the part that would confuse someone.",
        rounds: [
          {
            id: "leg",
            emoji: "🎭",
            title: "Message to a friend before a play: \"Break a leg tonight!\"",
            parts: [{ text: "Translated:" }, { text: "\"Please injure your leg\"", wrong: true }, { text: "tonight!" }],
            explain: "\"Break a leg\" means good luck! Word-by-word translation turns it into something alarming.",
          },
          {
            id: "cake",
            emoji: "🍰",
            title: "\"The test was a piece of cake.\"",
            parts: [{ text: "The test" }, { text: "was" }, { text: "a slice of dessert", wrong: true }],
            explain: "It means the test was easy. Idioms need meaning, not word-swaps.",
          },
          {
            id: "cool",
            emoji: "😎",
            title: "\"Your new shoes are so cool.\"",
            parts: [{ text: "Your new shoes" }, { text: "are" }, { text: "very cold in temperature", wrong: true }],
            explain: "\"Cool\" is slang for awesome. Slang is a common translation trap.",
          },
        ],
      },
      takeaways: [
        "AI translation helps people communicate across languages.",
        "Idioms, slang, and jokes often get translated wrong.",
        "For important messages, use a human translator.",
      ],
    },
    {
      id: "25.4",
      number: 4,
      title: "Design With People, Not Just for Them",
      icon: "🤲",
      summary: "See why designers should include the people they design for.",
      goals: ["judge why designers should include the people they're designing for"],
      steps: [
        step(
          "with",
          "🤲",
          "Nothing about us without us",
          [
            "Disability advocates use the phrase \"Nothing about us without us\": people affected by a design should help make it.",
            "Designers who don't include users often build things that look helpful but don't work in real life.",
          ],
          check(
            "A team is building an app for blind users. Who should test it?",
            "Who will use it?",
            ["Blind users", "Right. They know what really works."],
            ["Only the designers, wearing blindfolds", "That's not the same as real users' experience."],
          ),
        ),
        step(
          "listen",
          "👂",
          "Listen, then change",
          [
            "Including people means listening and actually changing the design based on what they say, not just asking for show.",
          ],
          check(
            "Testers say a feature is confusing. What should the team do?",
            "Listen and…",
            ["Change the design to fix it", "Asking for feedback only helps if something changes because of it."],
            ["Keep it, the team likes it", "Users' feedback should change the design."],
          ),
        ),
      ],
      activityTitle: "With or just for?",
      activity: {
        kind: "scenario",
        prompt: "Choose the best design approach in each made-up project.",
        scenes: [
          scene("captions", "💬", "A company builds a captioning tool for Deaf students.", "Best approach?", ["Work with Deaf students from the start", "They know what makes captions useful, and they'll spot problems early."], ["Build it alone, then announce it to them", "Without users, they may miss what's needed."]),
          scene("wheelchair", "♿", "A city plans an AI route app for wheelchair users.", "Best approach?", ["Ask wheelchair users what matters, and test with them", "They know about broken ramps and steep hills that a map doesn't show."], ["Use regular walking routes, since those are well known", "Stairs and curbs make many walking routes impossible."]),
          scene("feedback", "🗣️", "Testers with low vision say the buttons are too small.", "What should the team do?", ["Make the buttons bigger and test again", "If testers struggle with a button, the button is the problem, not the testers."], ["Say that people will get used to them", "Listen and fix it."]),
          scene("elder", "👵", "A team designs a voice assistant for older adults.", "Best approach?", ["Include older adults in the testing", "The people who will use it can tell you what's too quiet, too fast, or confusing."], ["Test it only with young engineers", "They're not the users."]),
        ],
      },
      takeaways: [
        "\"Nothing about us without us\": include affected people in design.",
        "Real users catch problems designers miss.",
        "Listening means actually changing the design.",
      ],
    },
    {
      id: "25.5",
      number: 5,
      title: "A Helper for Your Community",
      icon: "🏘️",
      summary: "Design an AI idea that makes something more accessible.",
      goals: ["design an assistive AI idea for a community need"],
      steps: [
        step(
          "need",
          "🔎",
          "Start with a real need",
          [
            "Good assistive tech starts with a real need, not a cool technology. Then it involves the people who have that need, protects their privacy, and has a backup if the AI fails.",
          ],
          check(
            "What should come first when designing assistive AI?",
            "Need or tech?",
            ["Understanding a real need with the people who have it", "A clever tool nobody needs doesn't help anyone."],
            ["Picking the most impressive AI that you can find online", "Start with the need, not the tech."],
          ),
        ),
        step(
          "backup",
          "🛟",
          "Always a backup",
          [
            "If an assistive AI fails, people shouldn't be stuck. A captioning app should also allow a human captioner; a talking map should work with a regular map too.",
          ],
          check(
            "Why does assistive AI need a backup?",
            "AI makes mistakes.",
            ["So people aren't stuck when the AI fails", "Someone may depend on it every day, so there has to be another way."],
            ["It doesn't, because assistive AI never fails", "All AI makes mistakes."],
          ),
        ),
      ],
      activityTitle: "Design an assistive AI",
      activity: {
        kind: "build",
        prompt: "Some families at your school speak languages other than English and miss school announcements. Design an AI helper.",
        title: "School announcement helper",
        slots: [
          {
            id: "what",
            label: "What will it do?",
            options: [
              { id: "translate", emoji: "🌐", text: "Translate announcements into families' languages, by text and audio", points: 2, note: "Meets the real need in more than one format." },
              { id: "games", emoji: "🎮", text: "Make a fun game about the school", points: 0, note: "Doesn't solve the announcement problem." },
            ],
          },
          {
            id: "who",
            label: "Who helps design and test it?",
            options: [
              { id: "families", emoji: "👨‍👩‍👧", text: "Families who speak those languages", points: 2, note: "They'll catch translation problems." },
              { id: "staff", emoji: "🧑‍💼", text: "Only school staff who speak English", points: 0, note: "They can't check the translations." },
            ],
          },
          {
            id: "check",
            label: "How will important messages be checked?",
            options: [
              { id: "human", emoji: "🧑‍🏫", text: "Bilingual staff or volunteers check important announcements", points: 2, note: "Human checks catch mistakes where they matter." },
              { id: "none", emoji: "🤖", text: "No checking, AI is good enough", points: 0, note: "Translation mistakes can change meaning." },
            ],
          },
          {
            id: "data",
            label: "What data will it collect?",
            options: [
              { id: "lang", emoji: "🗣️", text: "Just each family's preferred language", points: 2, note: "Only what's needed." },
              { id: "lots", emoji: "🗂️", text: "Families' home addresses, incomes, and phone contacts", points: 0, note: "Far more than needed." },
            ],
          },
        ],
      },
      takeaways: [
        "Start with a real need, and design with the people who have it.",
        "Check AI's work where mistakes matter, and keep a backup.",
        "Collect only the data you need.",
      ],
    },
  ],
};
