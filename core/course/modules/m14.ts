// Module 14: How AI Plans and Searches. Content only; see core/course/types.ts for the shapes.

import { check, round, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_14: CourseModuleDef = {
  number: 14,
  title: "How AI Plans and Searches",
  icon: "🧭",
  question: "How does a computer find the best path or the best move?",
  summary: "Searching mazes, choosing routes, thinking ahead in games, ranking results, and AI agents.",
  lessons: [
    {
      id: "14.1",
      number: 1,
      title: "Finding a Path",
      icon: "🗺️",
      summary: "Watch a search spread through a maze until it finds the goal.",
      goals: ["explain how a computer searches step by step to find a path"],
      steps: [
        step(
          "search",
          "🔎",
          "Search is planning",
          [
            "Not all AI learns from data. Some AI plans by searching: trying possible steps, then steps after those, until it reaches a goal.",
            "Map apps, game characters, and delivery robots all use search to find paths.",
          ],
          check(
            "How does a search-based AI find a path?",
            "It tries possibilities.",
            ["By exploring steps until it reaches the goal", "It keeps track of where it has been, so it never misses a path by accident."],
            ["By guessing one path and hoping that it works", "Search checks possibilities systematically."],
          ),
        ),
        step(
          "wave",
          "🌊",
          "Spreading like a wave",
          [
            "One simple method, called breadth-first search, checks all squares 1 step away, then all squares 2 steps away, and so on, like a wave spreading out. The first time the wave touches the goal, it has found a shortest path.",
          ],
          check(
            "Why does the wave method find a shortest path?",
            "It checks closer squares first.",
            ["It checks closer squares before farther ones", "Right. So the first path to the goal is a shortest one."],
            ["It gets lucky with the direction it tries first", "It's not luck; it's the order it searches in."],
          ),
        ),
      ],
      activityTitle: "Watch the search",
      activity: {
        kind: "sim",
        prompt: "The 🐭 needs to reach the 🧀. 🧱 are walls. Numbers show how many steps away each square is. Step through the search.",
        sim: {
          type: "stepper",
          frames: [
            { title: "The maze", text: "Start at the mouse. Search outward.", grid: ["🐭 ⬜ 🧱 ⬜", "⬜ 🧱 ⬜ ⬜", "⬜ ⬜ ⬜ 🧱", "🧱 ⬜ ⬜ 🧀"] },
            { title: "Step 1 and 2", text: "Squares 1 and 2 steps away get checked.", grid: ["🐭 1️⃣ 🧱 ⬜", "1️⃣ 🧱 ⬜ ⬜", "2️⃣ ⬜ ⬜ 🧱", "🧱 ⬜ ⬜ 🧀"] },
            { title: "Steps 3 and 4", text: "The wave spreads around the walls.", grid: ["🐭 1️⃣ 🧱 ⬜", "1️⃣ 🧱 ⬜ ⬜", "2️⃣ 3️⃣ 4️⃣ 🧱", "🧱 4️⃣ ⬜ 🧀"] },
            { title: "Steps 5 and 6", text: "Step 6 touches the cheese!", grid: ["🐭 1️⃣ 🧱 ⬜", "1️⃣ 🧱 5️⃣ ⬜", "2️⃣ 3️⃣ 4️⃣ 🧱", "🧱 4️⃣ 5️⃣ 6️⃣"] },
            { title: "Trace back the path", text: "Follow the numbers backward from 6 to the start: that's a shortest path, 6 steps.", grid: ["🐭 ⬜ 🧱 ⬜", "👣 🧱 ⬜ ⬜", "👣 👣 👣 🧱", "🧱 ⬜ 👣 🧀"] },
          ],
        },
        questions: [
          round("first", "1️⃣", "The search checked every 1-step square before any 2-step square.", check("Why does that matter?", "Closer first.", ["The first path to the goal is a shortest one", "Squares one step away are checked first, then two steps, and so on."], ["It doesn't: any order would work just as well", "That order guarantees a shortest path."])),
          round("walls", "🧱", "The walls blocked some squares.", check("What did the search do at walls?", "Walls can't be crossed.", ["Went around them", "Right. It only spreads through open squares."], ["Went through them", "Walls block the search."])),
          round("big", "🗺️", "A real city map has millions of possible routes.", check("What do real map apps do?", "The wave would be slow on huge maps.", ["Search toward the goal first", "Right. Smarter searches skip directions that obviously go the wrong way."], ["Check every single route, one by one", "That would be way too slow."])),
        ],
      },
      takeaways: [
        "Some AI plans by searching through possible steps.",
        "Breadth-first search spreads like a wave and finds a shortest path.",
        "Real map apps use smarter searches for huge maps.",
      ],
    },
    {
      id: "14.2",
      number: 2,
      title: "Best Depends on What You Care About",
      icon: "🚦",
      summary: "Pick the best route when \"best\" means different things.",
      goals: ["compare routes by different goals, like time, distance, cost, and safety"],
      steps: [
        step(
          "cost",
          "💲",
          "What's the cost?",
          [
            "A search needs to know what \"best\" means. Fastest? Shortest? Cheapest? Safest? Each is a different cost to make as small as possible.",
            "The fastest route might use a highway with tolls. The cheapest might take longer.",
          ],
          check(
            "Why can two people get different \"best\" routes to the same place?",
            "What does each one care about?",
            ["They may care about different things, like cost", "Right. Best depends on the goal."],
            ["The map must be broken for one of the two people", "Different goals give different best routes."],
          ),
        ),
        step(
          "who",
          "👥",
          "Who chooses the goal?",
          [
            "Usually the app's designers choose the default. A route that's best for drivers might send lots of traffic through quiet neighborhoods, which affects people who live there.",
          ],
          check(
            "A map app sends tons of cars down a quiet street to save drivers 1 minute. Who is affected?",
            "Think beyond the driver.",
            ["People who live on that street", "Right. Route choices affect more than the driver."],
            ["Nobody, since it's a public road", "The street's neighbors are affected."],
          ),
        ),
      ],
      activityTitle: "Choose the route",
      activity: {
        kind: "predict",
        prompt: "There are three made-up routes to the zoo. Route A: 20 min, $5 toll, highway. Route B: 30 min, no toll, main roads. Route C: 35 min, no toll, has a bike path. Choose the best route for each goal.",
        rounds: [
          round("fast", "⏱️", "Goal: get there as fast as possible.", check("Which route?", "Lowest time.", ["Route A", "Right. 20 minutes is fastest."], ["Route C", "That's the slowest."])),
          round("cheap", "💰", "Goal: spend no money, and still be fairly quick.", check("Which route?", "No toll, least time.", ["Route B", "Right. No toll and faster than C."], ["Route A", "It has a $5 toll."])),
          round("bike", "🚲", "Goal: ride a bike safely.", check("Which route?", "Which has a bike path?", ["Route C", "Right. The bike path makes it safest for bikes."], ["Route A", "Bikes can't go on most highways."])),
          round("lesson", "🎯", "Each goal had a different best route.", check("What does that show?", "What decides \"best\"?", ["\"Best\" depends on your goal", "Right. A search needs a clear goal."], ["Route A is always the best one", "Only for speed."])),
        ],
      },
      takeaways: [
        "Search needs a clear goal: fastest, cheapest, safest, and so on.",
        "Different goals give different best routes.",
        "Route choices can affect people besides the traveler.",
      ],
    },
    {
      id: "14.3",
      number: 3,
      title: "Thinking Ahead",
      icon: "❌",
      summary: "Play tic-tac-toe against a computer that checks every possible future.",
      goals: ["explain how a game AI looks ahead at future moves to choose the best one"],
      steps: [
        step(
          "ahead",
          "🔮",
          "If I go here, then you go there…",
          [
            "Game AIs often think ahead: \"If I move here, what could my opponent do? Then what could I do?\" This makes a tree of possible futures.",
            "The AI assumes the opponent plays their best, and picks the move that works out best for itself. This method is called minimax.",
          ],
          check(
            "When looking ahead, what does a minimax AI assume about its opponent?",
            "Plan for a strong opponent.",
            ["That the opponent will play their best move", "Right. Plan for the toughest opponent."],
            ["That the opponent will make some mistakes", "Counting on mistakes is risky."],
          ),
        ),
        step(
          "size",
          "🌌",
          "Tiny games vs huge games",
          [
            "Tic-tac-toe is small enough for a computer to check every possible game. So it never loses.",
            "Chess and Go have more possible games than there are atoms in the universe, so AIs can only look a limited way ahead and must estimate the rest.",
          ],
          check(
            "Why can't a computer check every possible chess game?",
            "Think about how many there are.",
            ["There are far too many of them", "Right. It has to search smartly and estimate."],
            ["Chess doesn't have clear rules", "Chess has clear rules; it's the number of games that's the problem."],
          ),
        ),
      ],
      activityTitle: "Beat the computer",
      activity: {
        kind: "sim",
        prompt: "Play a few games. The computer checks every possible future before it moves. Notice how many boards it checks.",
        sim: { type: "tictactoe" },
        questions: [
          round("result", "🏁", "You played against the look-ahead computer.", check("What usually happens if you play your best?", "Can it lose?", ["A draw", "Right. With perfect play on both sides, tic-tac-toe is always a draw."], ["You win easily", "It checks every possibility, so it never loses."])),
          round("count", "🔢", "Early in the game, it checked thousands of boards.", check("Why fewer later?", "Fewer empty squares.", ["Fewer empty squares, so fewer futures", "Every filled square removes choices, so there's less left to check."], ["It got tired after the first few moves", "Computers don't get tired; there were just fewer possibilities."])),
          round("chess", "♟️", "A chess AI can't check every possible game.", check("What does it do instead?", "Look ahead some, then…", ["Looks a few moves ahead and estimates", "It can't see the end of the game, so it scores positions that look strong."], ["Picks any of its possible moves randomly", "Chess AIs are very strong. They search and estimate."])),
        ],
      },
      takeaways: [
        "Game AIs think ahead through a tree of possible moves.",
        "Minimax assumes the opponent plays their best.",
        "Small games can be fully searched; big games need estimates.",
      ],
    },
    {
      id: "14.4",
      number: 4,
      title: "Ranking Answers",
      icon: "🥇",
      summary: "Decide which search result deserves to be on top.",
      goals: ["explain how search engines rank results"],
      steps: [
        step(
          "rank",
          "📊",
          "Billions of pages, ten spots",
          [
            "When you search, there may be millions of matching pages. A search engine uses AI to rank them: how well they match your words, how trustworthy the site seems, how recent they are, and more.",
            "Most people only click the first few results, so ranking matters a lot.",
          ],
          check(
            "Why does ranking matter so much?",
            "How many results do most people click?",
            ["Most people only look at the top few", "That gives whoever decides the order a lot of power over what people learn."],
            ["People read every result before choosing", "Most people stop at the top few."],
          ),
        ),
        step(
          "ads",
          "📢",
          "Ads and AI answers",
          [
            "Some top results are ads: companies paid to be there. They're usually marked \"Sponsored\" or \"Ad\".",
            "Many search engines now also show an AI-written summary at the top. Like any chatbot, it can make mistakes, so check the sources it links.",
          ],
          check(
            "A search result is marked \"Sponsored\". What does that mean?",
            "Who put it there?",
            ["A company paid for it to appear", "Right. It's an ad, not necessarily the best answer."],
            ["It's the most accurate result", "Being paid for doesn't make it accurate."],
          ),
        ),
      ],
      activityTitle: "Rank the results",
      activity: {
        kind: "predict",
        prompt: "You search \"how do volcanoes form\" for a science project. Pick the best result in each set.",
        rounds: [
          round("source", "🌋", "Which result should you trust most?", check("Pick one.", "Who wrote it?", ["A page from a government geology agency explaining volcanoes", "Right. Expert, trustworthy source."], ["A random forum post: \"volcanoes are just angry mountains lol\"", "Not a reliable source."])),
          round("ad", "📢", "The very first result says \"Sponsored: Buy volcano science kits!\"", check("Is it the best answer to your question?", "What does \"Sponsored\" mean?", ["No, it's an ad for products", "Right. Scroll past ads to real answers."], ["Yes, because it's listed first", "First because they paid, not because it's best."])),
          round("ai", "🤖", "An AI summary at the top gives a quick answer with links.", check("What should you do?", "AI summaries can make mistakes.", ["Read it, then check the linked sources", "Right. Use it as a starting point."], ["Copy it, since the search page wrote it", "AI summaries can get facts wrong."])),
          round("date", "📅", "Two good pages: one updated this year, one from 15 years ago.", check("For a topic where scientists keep learning, which is usually better?", "Newer information.", ["The recent one, though older ones can be right", "Right. Recent pages include newer discoveries."], ["The old one, because it's been around longer", "Older pages may miss new discoveries."])),
        ],
      },
      takeaways: [
        "Search engines rank results by match, trustworthiness, recency, and more.",
        "Ads can appear first because someone paid.",
        "AI summaries in search are a starting point; check the sources.",
      ],
    },
    {
      id: "14.5",
      number: 5,
      title: "AI Agents That Act for You",
      icon: "🕹️",
      summary: "Decide what an AI agent may do alone, only after asking, or never.",
      goals: ["decide what an AI agent should do alone, only after asking, or never"],
      steps: [
        step(
          "agent",
          "🤖",
          "From answering to doing",
          [
            "An AI agent doesn't just answer questions. It takes actions: searching the web, filling in forms, sending emails, or buying things, often several steps in a row.",
            "That's powerful, but mistakes now have real effects. An agent that misunderstands could send the wrong message or spend money.",
          ],
          check(
            "What's the big difference between a chatbot and an AI agent?",
            "Talking vs…",
            ["An agent takes actions, not just gives answers", "A chatbot tells you how to book a trip. An agent could book it."],
            ["An agent isn't able to use the internet at all", "Agents often use the internet to act."],
          ),
        ),
        step(
          "permission",
          "✋",
          "Ask first",
          [
            "A good agent design asks before important or hard-to-undo actions, like spending money, sending messages, or deleting things. Some actions should never be done by an agent at all.",
          ],
          check(
            "Which action should an AI agent always ask before doing?",
            "Can it be undone?",
            ["Buying something with your family's money", "Right. Spending money needs a human OK."],
            ["Checking what the weather is this weekend", "That's harmless and doesn't need permission."],
          ),
        ),
      ],
      activityTitle: "Allow, ask first, or never?",
      activity: {
        kind: "sort",
        prompt: "An AI agent helps a family. For each action, should it do it alone, ask first, or never do it?",
        bins: [
          { id: "allow", label: "Do it alone", emoji: "✅" },
          { id: "ask", label: "Ask first", emoji: "🙋" },
          { id: "never", label: "Never", emoji: "⛔" },
        ],
        items: [
          { id: "weather", emoji: "🌦️", text: "Look up tomorrow's weather", bin: "allow", why: "Harmless and easy to double-check." },
          { id: "buy", emoji: "🛒", text: "Order groceries using the saved credit card", bin: "ask", why: "Spending money needs a human OK." },
          { id: "email", emoji: "📧", text: "Send an email to a teacher", bin: "ask", why: "Messages can't be unsent. A person should approve them." },
          { id: "summary", emoji: "📝", text: "Summarize a long recipe", bin: "allow", why: "Low risk, and you can read the original." },
          { id: "password", emoji: "🔑", text: "Share a family password with a website that asks for it", bin: "never", why: "Passwords should never be given away by an agent." },
          { id: "delete", emoji: "🗑️", text: "Delete all old photos to free up space", bin: "ask", why: "Deleting can't always be undone. Ask first." },
          { id: "secret", emoji: "🤫", text: "Make purchases and hide them from the family", bin: "never", why: "Agents should never hide their actions from the people they serve." },
        ],
      },
      takeaways: [
        "AI agents take actions, so their mistakes have real effects.",
        "Agents should ask before spending money, sending messages, or deleting.",
        "Some actions, like giving away passwords or hiding actions, should never happen.",
      ],
    },
  ],
};
