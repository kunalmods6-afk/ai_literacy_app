// Module 23: AI in Games and Entertainment. Content only; see core/course/types.ts for the shapes.

import { check, round, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_23: CourseModuleDef = {
  number: 23,
  title: "AI in Games and Entertainment",
  icon: "🕹️",
  question: "How does AI shape the games and shows you love?",
  summary: "Game characters, recommendations, worlds from rules, attention tricks, and designing a fair opponent.",
  lessons: [
    {
      id: "23.1",
      number: 1,
      title: "Game Characters",
      icon: "👾",
      summary: "Tell scripted game characters from ones that learn.",
      goals: ["tell scripted game characters from ones that use learning AI"],
      steps: [
        step(
          "npc",
          "👾",
          "Most game AI is rules",
          [
            "Characters you don't control are called NPCs (non-player characters). Most game NPCs follow rules written by designers: \"If the player is close, chase. If health is low, run away.\"",
            "Games call this \"AI\", but it usually doesn't learn. Designers want characters to be fun and predictable enough to play against.",
          ],
          check(
            "A guard in a game always walks the same path and chases you if you get close. What kind of AI is that?",
            "Does it change over time?",
            ["Scripted rules written by designers", "It does the same thing every time, so nothing is being learned."],
            ["A learning AI that improves every game", "It does the same thing every time, so it's following rules."],
          ),
        ),
        step(
          "learning",
          "📈",
          "Some games use learning",
          [
            "Some games use machine learning: to tune difficulty, catch cheaters, test levels, or create characters that adapt. And researchers use games to train AI (remember Module 10).",
          ],
          check(
            "Which is a good use of learning AI in games?",
            "Patterns in lots of data.",
            ["Spotting cheaters by their unusual play", "Cheaters often do things real players almost never can, and AI is good at spotting that."],
            ["Making every single enemy unbeatable", "That wouldn't be fun."],
          ),
        ),
      ],
      activityTitle: "Scripted or learning?",
      activity: {
        kind: "sort",
        prompt: "Is each game feature most likely scripted rules or learning AI?",
        bins: [
          { id: "script", label: "Scripted rules", emoji: "📜" },
          { id: "learn", label: "Learning AI", emoji: "🧠" },
        ],
        items: [
          { id: "ghost", emoji: "👻", text: "Ghosts that each follow their own chasing pattern", bin: "script", why: "Classic arcade enemies follow designer-written patterns." },
          { id: "cheat", emoji: "🕵️", text: "A system that spots players using cheat software", bin: "learn", why: "It learns patterns from huge amounts of play data." },
          { id: "shop", emoji: "🧑‍🌾", text: "A shopkeeper who says the same lines every time", bin: "script", why: "Fixed lines written by designers." },
          { id: "tester", emoji: "🤖", text: "A bot that plays a level thousands of times to find bugs", bin: "learn", why: "Learning bots can explore levels much faster than people." },
          { id: "boss", emoji: "🐉", text: "A boss that uses attack A, then B, then C, in order", bin: "script", why: "A fixed pattern players can learn." },
          { id: "match", emoji: "🎯", text: "Matchmaking that learns players' skill to make fair matches", bin: "learn", why: "It learns from results to estimate skill." },
        ],
      },
      takeaways: [
        "Most game characters follow scripted rules, even when called AI.",
        "Learning AI helps with cheat detection, testing, and matchmaking.",
        "Designers want game AI to be fun, not unbeatable.",
      ],
    },
    {
      id: "23.2",
      number: 2,
      title: "\"Because You Watched…\"",
      icon: "🍿",
      summary: "Predict recommendations using a tiny table of ratings.",
      goals: ["explain how \"people like you also liked\" recommendations work"],
      steps: [
        step(
          "cf",
          "👥",
          "People like you",
          [
            "Streaming apps often recommend shows by finding people whose likes match yours, then suggesting what they liked that you haven't seen. This is called collaborative filtering.",
            "It doesn't need to understand the show at all, just who liked what.",
          ],
          check(
            "How does \"people like you also liked\" work?",
            "Matching tastes.",
            ["It suggests what people with similar likes enjoyed", "It compares lists of likes. It doesn't know what any show is about."],
            ["It watches all of the shows and judges them for you", "It only uses who liked what."],
          ),
        ),
        step(
          "cold",
          "🥶",
          "The new-show problem",
          [
            "A brand-new show has no likes yet, so this method can't recommend it. Apps mix in other info, like the show's genre, to help. This is called the cold-start problem.",
          ],
          check(
            "Why are brand-new shows hard to recommend this way?",
            "Who has liked it?",
            ["Nobody has rated them yet", "The method needs other people's ratings, and a new show doesn't have any."],
            ["New shows are always bad", "They just have no ratings yet."],
          ),
        ),
      ],
      activityTitle: "Recommend a show",
      activity: {
        kind: "predict",
        prompt: "Use this made-up table of who liked which shows (👍 liked, 👎 didn't, ❔ hasn't watched).",
        rounds: [
          round(
            "you",
            "🧑",
            "You liked Space Pals and Robot Rumble. Who has tastes most like yours?",
            check("Who matches you best?", "Look for the same thumbs.", ["Ava, who also liked both", "Right. Same likes = similar taste."], ["Ben, who disliked both", "Ben's tastes are the opposite of yours."]),
            { kind: "chips", items: [{ emoji: "👩", label: "Ava", detail: "Space Pals 👍 · Robot Rumble 👍 · Dragon Bakery 👍" }, { emoji: "👦", label: "Ben", detail: "Space Pals 👎 · Robot Rumble 👎 · Dragon Bakery 👍" }, { emoji: "🧑", label: "You", detail: "Space Pals 👍 · Robot Rumble 👍 · Dragon Bakery ❔" }] },
          ),
          round(
            "suggest",
            "🍿",
            "Ava liked Dragon Bakery. You haven't seen it.",
            check("Will the app recommend Dragon Bakery to you?", "Your match liked it.", ["Probably yes: your closest match liked it", "You and Ava like the same things, so her favorites are good guesses for you."], ["No, because Ben is the one who liked it", "Ben's taste doesn't match yours; Ava's does."]),
            { kind: "chips", items: [{ emoji: "👩", label: "Ava", detail: "Dragon Bakery 👍" }] },
          ),
          round("bubble", "🫧", "You only ever watch shows the app recommends.", check("What might happen?", "Remember feed bubbles.", ["You might see less variety over time", "Right. Search for new things sometimes."], ["You'll see every kind of show there is", "Recommendations tend to narrow over time."])),
          round("new", "🆕", "A brand-new show has zero ratings.", check("Can \"people like you\" recommend it?", "No ratings yet.", ["Not yet. That's the cold-start problem", "With no ratings, there's nobody to match you with, so apps look at the genre instead."], ["Yes, easily, since it's a brand-new show", "Without ratings, there's no one to match."])),
        ],
      },
      takeaways: [
        "Collaborative filtering recommends what similar people liked.",
        "It doesn't need to understand the shows, only who liked what.",
        "New shows have a cold-start problem, and recommendations can narrow your choices.",
      ],
    },
    {
      id: "23.3",
      number: 3,
      title: "Worlds From Rules",
      icon: "🗺️",
      summary: "See how a game builds new maps from rules and a random seed.",
      goals: ["explain how games generate worlds from rules plus randomness"],
      steps: [
        step(
          "procgen",
          "🎲",
          "Procedural generation",
          [
            "Some games build huge worlds automatically using rules plus randomness. This is called procedural generation. Rules might say \"water is low, mountains are high, trees grow near water\".",
            "A random number called a seed decides the details. The same seed always makes the same world, so players can share seeds.",
          ],
          check(
            "What happens if two players use the same seed?",
            "Same seed, same…",
            ["They get the same world", "The seed controls every \"random\" choice, so the same start gives the same result."],
            ["They get totally different worlds", "Same seed means same world."],
          ),
        ),
        step(
          "ai",
          "🤖",
          "Is this AI?",
          [
            "Classic procedural generation is rules plus randomness, not learning. Some newer tools use machine learning to generate levels or textures, trained on many examples.",
          ],
          check(
            "Does classic procedural generation learn from data?",
            "Rules plus random numbers.",
            ["No, it follows rules with random numbers", "People wrote the rules. The numbers only change the details."],
            ["Yes, it always studies lots of real worlds", "Classic methods use rules, not learning."],
          ),
        ),
      ],
      activityTitle: "Seeds and worlds",
      activity: {
        kind: "sim",
        prompt: "The rules: 🌊 water at the edges, ⛰️ mountains in the middle, 🌲 trees next to water. Step through different seeds.",
        sim: {
          type: "stepper",
          frames: [
            { title: "Seed 42", text: "An island with a mountain in the middle.", grid: ["🌊 🌊 🌊 🌊 🌊", "🌊 🌲 🟩 🌲 🌊", "🌊 🟩 ⛰️ 🟩 🌊", "🌊 🌲 🟩 🌲 🌊", "🌊 🌊 🌊 🌊 🌊"] },
            { title: "Seed 7", text: "Different seed, different details, same rules.", grid: ["🌊 🌊 🌊 🌊 🌊", "🌊 🌲 ⛰️ ⛰️ 🌊", "🌊 🟩 ⛰️ 🟩 🌊", "🌊 🌊 🌲 🌲 🌊", "🌊 🌊 🌊 🌊 🌊"] },
            { title: "Seed 42 again", text: "Back to seed 42: exactly the same island as the first time.", grid: ["🌊 🌊 🌊 🌊 🌊", "🌊 🌲 🟩 🌲 🌊", "🌊 🟩 ⛰️ 🟩 🌊", "🌊 🌲 🟩 🌲 🌊", "🌊 🌊 🌊 🌊 🌊"] },
            { title: "Seed 1999", text: "Water flows into the middle, making a lake. Trees still grow by water.", grid: ["🌊 🌊 🌊 🌊 🌊", "🌊 🌲 🌲 ⛰️ 🌊", "🌊 🌲 🌊 🌲 🌊", "🌊 ⛰️ 🌲 🟩 🌊", "🌊 🌊 🌊 🌊 🌊"] },
          ],
        },
        questions: [
          round("same", "🔁", "Seed 42 made the same island twice.", check("Why?", "Same seed.", ["The same seed always gives the same world", "The numbers aren't truly random. They all come from the seed."], ["It's a coincidence that the worlds match", "It's guaranteed, not luck."])),
          round("rules", "📜", "Every world had water at the edges.", check("Why?", "What stayed the same?", ["The rules said water goes at the edges", "Right. Rules stay fixed; the seed changes details."], ["It was random luck that it ended up there", "That was a rule."])),
          round("big", "🌌", "Some games have billions of possible worlds.", check("How is that possible?", "Rules + seeds.", ["Rules plus many seeds can make them", "A few good rules and billions of seeds add up to more worlds than anyone could draw."], ["Designers built each world by hand", "That would take forever."])),
        ],
      },
      takeaways: [
        "Procedural generation builds worlds from rules plus randomness.",
        "The same seed always makes the same world.",
        "Classic generation uses rules, not learning; some newer tools use ML.",
      ],
    },
    {
      id: "23.4",
      number: 4,
      title: "Designed to Keep You Playing",
      icon: "🎰",
      summary: "Spot the design tricks that keep players hooked.",
      goals: ["spot design tricks like streaks, endless feeds, and limited-time offers"],
      steps: [
        step(
          "tricks",
          "🪝",
          "Hooks",
          [
            "Many apps and games are designed to keep you coming back: daily streaks you don't want to lose, endless scrolling, limited-time offers, and surprise rewards.",
            "AI can make these stronger by learning exactly what keeps you playing. Some of these designs are fun; some push you to spend more time or money than you'd want.",
          ],
          check(
            "Why do apps use streaks?",
            "What happens if you miss a day?",
            ["So you feel you have to come back daily", "Losing a streak feels bad, and the app uses that feeling to bring you back."],
            ["Just to be nice and cheer you on", "Streaks are designed to bring you back."],
          ),
        ),
        step(
          "control",
          "🎛️",
          "Staying in control",
          [
            "Noticing a hook helps you decide for yourself. Set time limits, turn off notifications, and remember that a streak isn't worth stress.",
            "(This site has a daily challenge streak too! It's okay to skip days.)",
          ],
          check(
            "A game says \"Only 10 minutes left to get this deal!\" What's a smart response?",
            "Who made the timer?",
            ["Pause and decide if you really want it", "If it's a good deal, it will still seem like one after you've thought about it."],
            ["Buy it fast, before the time runs out", "The timer is designed to rush you."],
          ),
        ),
      ],
      activityTitle: "Spot the hook",
      activity: {
        kind: "spot",
        prompt: "Each made-up game message contains one design trick meant to hook you. Tap it.",
        rounds: [
          {
            id: "streak",
            emoji: "🔥",
            title: "Daily message from WordQuest",
            parts: [{ text: "Great job yesterday!" }, { text: "Here's today's puzzle." }, { text: "Don't lose your 87-day streak! Play before midnight or it's gone forever!", wrong: true }],
            explain: "Fear of losing a streak pushes you to play even when you don't want to.",
          },
          {
            id: "timer",
            emoji: "⏳",
            title: "PetPark shop",
            parts: [{ text: "Welcome to the shop!" }, { text: "New hats available." }, { text: "SALE ENDS IN 04:59! Only 3 left!", wrong: true }, { text: "Browse outfits." }],
            explain: "Countdown timers and \"only 3 left\" rush you into buying.",
          },
          {
            id: "box",
            emoji: "🎁",
            title: "Hero Clash rewards",
            parts: [{ text: "You finished level 12!" }, { text: "You earned 50 coins." }, { text: "Open a mystery box for a chance at a SUPER RARE hero! (Only 2% get one!)", wrong: true }],
            explain: "Random surprise rewards keep people paying and opening, a lot like gambling.",
          },
          {
            id: "autoplay",
            emoji: "📺",
            title: "TubeTime video app",
            parts: [{ text: "Video finished." }, { text: "Next video starts in 3… 2… 1…", wrong: true }, { text: "Comments" }, { text: "Share" }],
            explain: "Autoplay removes the natural moment to stop.",
          },
        ],
      },
      takeaways: [
        "Streaks, timers, mystery boxes, and autoplay are designed to hook you.",
        "AI can make hooks stronger by learning what keeps you playing.",
        "Noticing hooks helps you stay in control of your time and money.",
      ],
    },
    {
      id: "23.5",
      number: 5,
      title: "Design a Fair Game Opponent",
      icon: "🤺",
      summary: "Design a computer opponent that's fun and fair.",
      goals: ["design a computer opponent that stays fun and fair"],
      steps: [
        step(
          "fun",
          "🎉",
          "Unbeatable isn't fun",
          [
            "A computer can be made unbeatable at many games, but that's not fun. Good game AI is challenging but beatable, adapts to the player's skill, and plays by the same rules as the player.",
          ],
          check(
            "What makes a game opponent fun?",
            "Challenging but…",
            ["It's challenging but beatable", "Too easy gets boring and impossible gets frustrating. Fun is in the middle."],
            ["It wins every single time", "Always losing isn't fun."],
          ),
        ),
        step(
          "fair",
          "⚖️",
          "No secret cheating",
          [
            "Some game AIs secretly cheat, like seeing through walls. Players often notice and feel it's unfair. Being open about how the AI works builds trust.",
          ],
          check(
            "A racing game's AI cars secretly get a speed boost whenever they fall behind. How might players feel?",
            "Fair?",
            ["Cheated, once they notice", "Right. Hidden advantages feel unfair."],
            ["Happy, since it's a close race", "Most players dislike secret cheating."],
          ),
        ),
      ],
      activityTitle: "Design the opponent",
      activity: {
        kind: "build",
        prompt: "Design the computer opponent for a new soccer video game.",
        title: "Your soccer game AI",
        slots: [
          {
            id: "difficulty",
            label: "Difficulty",
            options: [
              { id: "adapt", emoji: "📈", text: "Adjusts to the player's skill, with easy, medium, and hard settings", points: 2, note: "Fun for beginners and experts." },
              { id: "max", emoji: "💀", text: "Always plays perfectly", points: 0, note: "Most players would never win." },
            ],
          },
          {
            id: "rules",
            label: "Rules",
            options: [
              { id: "same", emoji: "⚖️", text: "Follows the same rules and speed limits as the player", points: 2, note: "Fair and trustworthy." },
              { id: "cheat", emoji: "🕶️", text: "Secretly sees the whole field and runs faster", points: 0, note: "Hidden cheating feels unfair." },
            ],
          },
          {
            id: "learn",
            label: "Learning from players",
            options: [
              { id: "anon", emoji: "📊", text: "Learn from anonymous game stats to improve tactics", points: 2, note: "Improves the game without personal data." },
              { id: "personal", emoji: "🎙️", text: "Record players' voices and chats to learn", points: 0, note: "Collects personal data it doesn't need." },
            ],
          },
          {
            id: "spend",
            label: "Making money",
            options: [
              { id: "upfront", emoji: "🏷️", text: "One clear price, no pay-to-win", points: 2, note: "Everyone plays on equal terms." },
              { id: "boxes", emoji: "🎁", text: "Mystery boxes with super-rare players you can only get by paying", points: 0, note: "Gambling-like and pay-to-win." },
            ],
          },
        ],
      },
      takeaways: [
        "Good game AI is challenging but beatable.",
        "It should follow the same rules as players, with no secret cheating.",
        "Fair games avoid pay-to-win and unneeded personal data.",
      ],
    },
  ],
};
