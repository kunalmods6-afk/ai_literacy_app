// Module 18: AI and Creativity. Content only; see core/course/types.ts for the shapes.
// Copyright facts describe U.S. Copyright Office guidance as of 2023-2025; laws change, so re-check.

import { check, round, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_18: CourseModuleDef = {
  number: 18,
  title: "AI and Creativity",
  icon: "🎭",
  question: "If AI can make art, what does it mean to be creative?",
  summary: "What AI brings and what people bring, creative partnership, ownership, labels, and making something together.",
  lessons: [
    {
      id: "18.1",
      number: 1,
      title: "Can AI Be Creative?",
      icon: "💭",
      summary: "Sort what AI brings to creative work and what only people bring.",
      goals: ["compare what AI and people each bring to creative work"],
      steps: [
        step(
          "debate",
          "💭",
          "A real debate",
          [
            "AI can make poems, songs, and pictures that surprise people. Is that creativity? People disagree, and that's okay.",
            "Some say creativity means making something new and valuable, which AI can sometimes do. Others say real creativity needs intention, feelings, and experiences, which AI doesn't have.",
          ],
          check(
            "Is there one right answer to \"Can AI be creative?\"",
            "Do thoughtful people agree?",
            ["No. It depends on what you think creativity means", "Right. It's a real debate."],
            ["Yes. Everyone who has studied it agrees on the answer", "People have different views."],
          ),
        ),
        step(
          "human",
          "❤️",
          "What people bring",
          [
            "Whatever you believe, some things come from people: choosing what to say, meaning drawn from real life, and caring about an audience. AI brings speed and endless variations.",
          ],
          check(
            "What can a person bring to a story that AI can't?",
            "Think about lived experience.",
            ["Meaning from their own real experiences", "Right. AI hasn't lived a life."],
            ["Faster typing and much better spelling", "AI is much faster at producing text."],
          ),
        ),
      ],
      activityTitle: "AI brings, people bring",
      activity: {
        kind: "sort",
        prompt: "In a creative project, does each strength mostly come from AI or from the person?",
        bins: [
          { id: "ai", label: "AI's strength", emoji: "🤖" },
          { id: "person", label: "The person's strength", emoji: "🧑‍🎨" },
        ],
        items: [
          { id: "variations", emoji: "🔁", text: "Making 50 versions of a logo in a minute", bin: "ai", why: "Fast variations are an AI strength." },
          { id: "meaning", emoji: "❤️", text: "A song about missing a grandparent who moved away", bin: "person", why: "Personal meaning comes from real experience." },
          { id: "choose", emoji: "🎯", text: "Deciding which of 50 logos fits the team best", bin: "person", why: "Judgment about what matters to people is human." },
          { id: "styles", emoji: "🎨", text: "Showing a sketch in 10 different art styles", bin: "ai", why: "Quickly trying styles is an AI strength." },
          { id: "message", emoji: "📣", text: "Choosing the message a poster should send to classmates", bin: "person", why: "Deciding what to say and why is a human choice." },
          { id: "rhymes", emoji: "🎵", text: "Listing 30 words that rhyme with \"light\"", bin: "ai", why: "Fast lists are easy for AI." },
        ],
      },
      takeaways: [
        "Whether AI is creative is a real debate with different views.",
        "AI brings speed and variations; people bring meaning, judgment, and purpose.",
        "Great creative work often uses both.",
      ],
    },
    {
      id: "18.2",
      number: 2,
      title: "AI as a Creative Partner",
      icon: "🤝",
      summary: "Tell using AI to spark ideas from letting it do the work.",
      goals: ["tell the difference between using AI to brainstorm and letting it do the creative work"],
      steps: [
        step(
          "partner",
          "🤝",
          "Spark, not replace",
          [
            "AI can be a brainstorming partner: suggesting ideas, giving feedback, or showing possibilities. You stay the creator: you choose, change, and make it your own.",
            "If AI does all the work, you miss the fun and the learning, and it may not be allowed for school assignments.",
          ],
          check(
            "Which is using AI as a creative partner?",
            "Who's still doing the creating?",
            ["Asking for 5 ideas, then writing your own story", "Right. You did the creating."],
            ["Asking AI to write the whole story and turning it in", "That's AI doing the work."],
          ),
        ),
        step(
          "voice",
          "🗣️",
          "Keep your voice",
          [
            "AI writing often sounds similar: smooth, generic, and safe. Your weird ideas, jokes, and real details are what make your work yours.",
          ],
          check(
            "Why keep your own voice in your writing?",
            "What makes it unique?",
            ["Your ideas and style make it original", "AI tends to write in an average way. Nobody else has your stories."],
            ["You shouldn't: AI writing is always better", "AI writing is often generic. Your voice is unique."],
          ),
        ),
      ],
      activityTitle: "Partner or replacement?",
      activity: {
        kind: "scenario",
        prompt: "Choose the best way to use AI in each made-up creative project.",
        scenes: [
          scene("comic", "📚", "You're making a comic for fun and you're stuck on a villain idea.", "Best use of AI?", ["Ask for villain ideas, then add your own twist", "Right. It sparks ideas; you create."], ["Have AI make the entire comic from start to end", "Then it's not really your comic."]),
          scene("poem", "✍️", "Your English class assignment is to write a poem about a place you love. AI isn't allowed.", "What should you do?", ["Write it yourself, about a place you love", "Right. Follow the rules, and your real memories make it great."], ["Use AI anyway, and just don't mention it", "That breaks the rules and isn't honest."]),
          scene("song", "🎸", "You wrote song lyrics and want feedback before showing friends.", "Best use of AI?", ["Ask for feedback, then decide what to keep", "Right. You stay in charge of your song."], ["Let AI rewrite all of the lyrics for you", "Then they're not your lyrics anymore."]),
          scene("stuck", "🧱", "You've been stuck on a drawing for an hour.", "What might help?", ["Look at AI variations, then draw your own", "Right. Inspiration, not copying."], ["Trace an AI image and say that it's yours", "That's not your original work."]),
        ],
      },
      takeaways: [
        "AI can spark ideas and give feedback while you stay the creator.",
        "Letting AI do it all skips the learning and may break the rules.",
        "Your own voice and ideas make your work original.",
      ],
    },
    {
      id: "18.3",
      number: 3,
      title: "Who Owns It?",
      icon: "©️",
      summary: "Predict how ownership works for AI-made work.",
      goals: ["explain why, in the U.S., work made entirely by AI generally can't be copyrighted, and that the rules are still changing"],
      steps: [
        step(
          "copyright",
          "©️",
          "Copyright needs a human",
          [
            "Copyright is a law that protects creators' work, so others can't copy it without permission. In the U.S., the Copyright Office has said protection requires a human author.",
            "So a picture made entirely by AI from a short prompt generally can't be copyrighted. But if a person adds enough of their own creative work, like writing the story and arranging the pictures, their parts can be protected.",
          ],
          check(
            "In the U.S., can a picture made entirely by AI from a one-line prompt usually be copyrighted?",
            "Who has to be the author?",
            ["Generally no: it needs a human author", "Right, under current U.S. guidance."],
            ["Yes, always: every picture gets one", "U.S. guidance says a human author is required."],
          ),
        ),
        step(
          "changing",
          "🔄",
          "Rules are still changing",
          [
            "These rules are new, they differ between countries, and courts are still deciding many cases. What's true today might change.",
          ],
          check(
            "What's the smartest way to think about AI copyright rules?",
            "Are they settled?",
            ["They're still being decided, and differ by country", "Courts and governments are still working on it, so check for the newest rules."],
            ["They're finished now, and they'll never change again", "They're actively changing."],
          ),
        ),
      ],
      activityTitle: "Who owns it?",
      activity: {
        kind: "predict",
        prompt: "Based on current U.S. guidance, predict the answer in each made-up case.",
        rounds: [
          round("drawn", "✏️", "You drew a comic completely by hand.", check("Is it protected by copyright?", "Who made it?", ["Yes, you're the human author", "A person made every creative choice, and that's what copyright protects."], ["No, drawings can't be protected", "Human-made original work is protected."])),
          round("prompt", "💬", "You typed \"a dragon on a skateboard\" and AI made the whole image.", check("Can the image usually be copyrighted?", "Did a human author it?", ["Generally no, under current U.S. guidance", "Right. The AI made the image."], ["Yes, writing the prompt makes you the artist", "A short prompt generally isn't enough, under current guidance."])),
          round("mixed", "📖", "You wrote a story and arranged AI-made pictures throughout it.", check("What could be protected?", "Which parts did you make?", ["Your writing and arrangement, not the AI pictures", "Right. That's roughly what the Copyright Office decided in a 2023 comic book case."], ["Nothing at all, because some of the comic is AI", "Your own writing and arrangement can be protected."])),
          round("country", "🌍", "A student in another country asks if the same rules apply to them.", check("What's the best answer?", "Do laws differ?", ["Not necessarily. Rules differ and are changing", "Each country writes its own copyright laws, and many are updating them for AI."], ["Yes, every country in the world has the same rules", "Laws differ between countries."])),
        ],
      },
      takeaways: [
        "In the U.S., copyright requires a human author.",
        "Work made entirely by AI generally can't be copyrighted; your own added parts can be.",
        "These rules differ by country and are still changing.",
      ],
    },
    {
      id: "18.4",
      number: 4,
      title: "Should AI-Made Work Be Labeled?",
      icon: "🏷️",
      summary: "Decide when people deserve to know AI was used.",
      goals: ["judge when it matters to label AI-made work"],
      steps: [
        step(
          "label",
          "🏷️",
          "Why labels matter",
          [
            "Labels tell people when something was made or changed by AI. They matter most when people might be misled: news photos, ads with fake people, or work turned in for a grade.",
            "Some platforms and laws now require labels for some AI content.",
          ],
          check(
            "When is labeling AI content most important?",
            "When could people be misled?",
            ["When people could be fooled by it", "A label matters most for things like fake news photos or a copied voice."],
            ["Never, since labels don't matter", "Labels prevent people from being misled."],
          ),
        ),
        step(
          "low",
          "😄",
          "Not every use needs a label",
          [
            "Using spell-check, or a phone camera that automatically brightens a photo, usually doesn't need a label. The question is whether the AI changed what people would believe or how they'd judge your work.",
          ],
          check(
            "Does using spell-check on an essay need an \"AI was used\" label?",
            "Did it change what you wrote?",
            ["Usually not. It fixed spelling, not your ideas", "Right. Check your class rules to be sure, though."],
            ["Yes, always, even if it only fixed one word", "Small fixes usually don't change your work."],
          ),
        ),
      ],
      activityTitle: "Label needed?",
      activity: {
        kind: "sort",
        prompt: "Does each made-up case need an AI label?",
        bins: [
          { id: "yes", label: "Label needed", emoji: "🏷️" },
          { id: "no", label: "Usually no label needed", emoji: "👍" },
        ],
        items: [
          { id: "news", emoji: "📰", text: "A realistic AI image of a flood, posted as news", bin: "yes", why: "People might believe a fake event happened." },
          { id: "spell", emoji: "✅", text: "Spell-check fixed typos in your story", bin: "no", why: "It didn't change your ideas." },
          { id: "essay", emoji: "📝", text: "AI wrote most of an essay you're turning in", bin: "yes", why: "Your teacher is grading your work, and needs to know. It may not be allowed at all." },
          { id: "ad", emoji: "📺", text: "An ad shows an AI-made \"customer\" praising a product", bin: "yes", why: "Viewers think it's a real person's opinion." },
          { id: "brighten", emoji: "🌅", text: "Your phone automatically brightened a dark photo", bin: "no", why: "It didn't change what the photo shows." },
          { id: "voice", emoji: "🎙️", text: "A video uses an AI copy of a real person's voice saying things they never said", bin: "yes", why: "It could seriously mislead people, and should have the person's permission." },
        ],
      },
      takeaways: [
        "Label AI content when people could be misled.",
        "Schoolwork that AI helped write needs honesty, if it's allowed at all.",
        "Small fixes like spell-check usually don't need labels.",
      ],
    },
    {
      id: "18.5",
      number: 5,
      title: "Make It Together",
      icon: "🛠️",
      summary: "Plan a project with AI help and give honest credit.",
      goals: ["plan a creative project that uses AI responsibly and gives honest credit"],
      steps: [
        step(
          "plan",
          "🗺️",
          "Planning a project with AI",
          [
            "A responsible creative project with AI: you choose the idea and message, use AI for specific jobs, make the important choices yourself, check the rules, and give honest credit.",
          ],
          check(
            "Which is part of using AI responsibly in a project?",
            "Honesty.",
            ["Giving honest credit for what AI did", "It shows which work is yours and lets people judge the project fairly."],
            ["Hiding that you used AI to help you", "Honesty matters."],
          ),
        ),
        step(
          "respect",
          "🙏",
          "Respect other creators",
          [
            "Avoid asking AI to copy a specific living artist's style, or to use real people's faces or voices without permission. Make something new.",
          ],
          check(
            "Which prompt is most respectful of other creators?",
            "Avoid copying living artists.",
            ["\"A cheerful robot mascot in a bright cartoon style\"", "Right. Original and not copying anyone."],
            ["\"A mascot in the exact style of [a living illustrator]\"", "That copies a specific living artist's style."],
          ),
        ),
      ],
      activityTitle: "Plan the project",
      activity: {
        kind: "build",
        prompt: "You're making a short illustrated story for a class book fair, and your teacher allows AI for pictures if you credit it.",
        title: "Your book fair story plan",
        slots: [
          {
            id: "idea",
            label: "Who comes up with the story idea?",
            options: [
              { id: "me", emoji: "💡", text: "I do, from something I care about", points: 2, note: "Your idea makes the story yours." },
              { id: "ai", emoji: "🤖", text: "AI picks a random idea", points: 1, note: "Allowed maybe, but the story will feel less like yours." },
            ],
          },
          {
            id: "write",
            label: "Who writes the words?",
            options: [
              { id: "me", emoji: "✍️", text: "I write them; AI gives feedback", points: 2, note: "You're the author, and feedback helps you improve." },
              { id: "ai", emoji: "📋", text: "AI writes them all", points: 0, note: "Your teacher only allowed AI for pictures." },
            ],
          },
          {
            id: "pics",
            label: "How will you make the pictures?",
            options: [
              { id: "original", emoji: "🎨", text: "AI pictures from my own descriptions, in an original style", points: 2, note: "Allowed and respectful of other artists." },
              { id: "copy", emoji: "🪞", text: "AI pictures copying a famous living illustrator's style", points: 0, note: "That copies another artist's work." },
              { id: "draw", emoji: "🖍️", text: "I draw them myself", points: 2, note: "Also great!" },
            ],
          },
          {
            id: "credit",
            label: "How will you give credit?",
            options: [
              { id: "honest", emoji: "🏷️", text: "\"Story by me. Pictures made with an AI tool from my descriptions.\"", points: 2, note: "Clear and honest." },
              { id: "none", emoji: "🤫", text: "No credit; just my name", points: 0, note: "Readers deserve to know how it was made." },
            ],
          },
        ],
      },
      takeaways: [
        "You choose the idea and the message; AI helps with specific jobs.",
        "Follow the rules, respect other creators, and avoid copying living artists.",
        "Give honest credit for what AI did.",
      ],
    },
  ],
};
