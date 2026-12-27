// Module 10: Learning by Trial and Error (reinforcement learning). Content only.

import { check, round, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_10: CourseModuleDef = {
  number: 10,
  title: "Learning by Trial and Error",
  icon: "🎮",
  question: "How can an AI learn from rewards instead of answers?",
  summary: "Rewards, exploring vs sticking with it, loopholes, game-playing AI, and learning from thumbs up.",
  lessons: [
    {
      id: "10.1",
      number: 1,
      title: "Rewards and Penalties",
      icon: "🍪",
      summary: "Watch a robot learn a maze from points alone.",
      goals: ["explain how reinforcement learning uses rewards and penalties"],
      steps: [
        step(
          "rl",
          "🐕",
          "Like training a puppy",
          [
            "Some AI learns by trying things and getting points: a reward for good results, a penalty for bad ones. Nobody tells it the right answer. This is called reinforcement learning.",
            "It's a bit like training a puppy with treats. Over many tries, the AI learns which actions lead to more reward.",
          ],
          check(
            "In reinforcement learning, how does the AI find out what's good?",
            "No answers are given.",
            ["From rewards and penalties after it acts", "Right. Points tell it how it did."],
            ["From a label on every single example", "That's learning with labels. Here it only gets points."],
            ["From someone showing it the perfect moves", "It discovers good moves by trying."],
          ),
        ),
        step(
          "many",
          "🔁",
          "Lots and lots of tries",
          [
            "At first the AI acts almost randomly. It needs huge numbers of tries, often millions in a simulation, to learn well. That's why it's often trained in games and simulators instead of the real world.",
          ],
          check(
            "Why train a robot-arm AI in a simulator first?",
            "How many tries will it need?",
            ["It needs many tries, which could break real things", "Right. Simulators are fast and safe."],
            ["Simulators are more fun to work with than real robots", "It's about speed and safety."],
          ),
        ),
      ],
      activityTitle: "Maze robot",
      activity: {
        kind: "sim",
        prompt: "A robot 🤖 must reach the battery 🔋. It gets +10 for the battery and −1 for each step (so shorter is better). 🟥 walls give −5. Step through its training.",
        sim: {
          type: "stepper",
          frames: [
            { title: "Try 1: wandering", text: "It moves randomly, bumps a wall, and takes 40 steps to find the battery. Score: −35.", grid: ["🤖 ⬜ 🟥 ⬜", "⬜ 🟥 ⬜ ⬜", "⬜ ⬜ ⬜ 🟥", "🟥 ⬜ ⬜ 🔋"] },
            { title: "Try 50: remembering", text: "It remembers which squares led toward the battery. 12 steps, one wall bump. Score: −7.", grid: ["🤖 ⬜ 🟥 ⬜", "👣 🟥 ⬜ ⬜", "👣 👣 👣 🟥", "🟥 ⬜ 👣 🔋"] },
            { title: "Try 500: the short path", text: "It found the shortest path: 6 steps, no bumps. Score: +4.", grid: ["🤖 ⬜ 🟥 ⬜", "👣 🟥 ⬜ ⬜", "👣 👣 👣 🟥", "🟥 ⬜ 👣 🔋"] },
            { title: "What it learned", text: "Nobody told it the path. It learned from points: walls hurt, wandering costs, the battery pays.", chips: [{ emoji: "🔋", label: "+10 for the battery" }, { emoji: "👣", label: "−1 per step" }, { emoji: "🟥", label: "−5 for a wall" }] },
          ],
        },
        questions: [
          round("step", "👣", "Each step cost −1 point.", check("What did that teach the robot?", "What gets a better score?", ["That shorter paths are better", "Right. Fewer steps, fewer lost points."], ["To stand still and stay safe", "Standing still never reaches the battery's +10."])),
          round("teach", "🧑‍🏫", "Look back at the training.", check("Who showed the robot the path?", "Think about how it learned.", ["Nobody. It learned from the points", "Right. That's reinforcement learning."], ["A programmer, who drew the path first", "No path was given, only points."])),
          round("tries", "🔢", "It took about 500 tries to find the best path.", check("Why so many?", "It starts out acting randomly.", ["It has to try many things to find what works", "Right. Trial and error takes lots of trials."], ["It's a slow robot that needs a faster computer", "Speed isn't the issue; learning needs many tries."])),
        ],
      },
      takeaways: [
        "Reinforcement learning learns from rewards and penalties, not answers.",
        "It needs huge numbers of tries, often in simulators.",
        "The points you choose shape what the AI learns.",
      ],
    },
    {
      id: "10.2",
      number: 2,
      title: "Explore or Stick With It?",
      icon: "🎣",
      summary: "Decide how often to try new fishing spots, and see why trying new things matters.",
      goals: ["explain why a learner must sometimes try new things instead of always repeating what worked"],
      steps: [
        step(
          "dilemma",
          "🤔",
          "The explore-or-stick problem",
          [
            "Imagine three fishing spots. On day one, spot A gives you 2 fish. Do you go back to A forever? Or try B and C, which might be better?",
            "Always sticking with what worked means you might miss something better. Always exploring means you rarely enjoy your best find. AI has the same problem.",
          ],
          check(
            "What's the risk of ALWAYS going back to the first spot that worked?",
            "What about the spots you never tried?",
            ["You might never discover a better spot", "Right. Without exploring, you can't find better options."],
            ["None, the first spot is always best", "The first spot is just the first one you tried."],
          ),
        ),
        step(
          "balance",
          "⚖️",
          "Balance",
          [
            "Many AIs explore a lot at first, then explore less as they learn more, while still trying something new once in a while.",
            "You do this too: trying a new food at a favorite restaurant now and then.",
          ],
          check(
            "Which plan is usually smartest?",
            "When do you know the least?",
            ["Explore a lot at first, then mostly use the best", "Right. That's the balance many AIs use."],
            ["Never explore, so that no turns are ever wasted", "You'd miss better options."],
            ["Always explore, and never stick with one choice", "You'd rarely use what you learned."],
          ),
        ),
      ],
      activityTitle: "Fishing spots",
      activity: {
        kind: "sim",
        prompt: "Three made-up fishing spots: A averages 2 fish a day, B averages 5, C averages 1. You start by trying A. Slide to choose how often you explore, and see your results over 30 days.",
        sim: {
          type: "slider",
          label: "How often you try a different spot",
          ends: ["Never explore", "Always explore"],
          states: [
            { value: "Explore 0% of days", emoji: "🔒", title: "About 60 fish", text: "You never left spot A, so you never found spot B.", bars: [{ label: "Days at A", percent: 100 }, { label: "Days at B", percent: 0 }, { label: "Days at C", percent: 0 }] },
            { value: "Explore 10% of days", emoji: "🎯", title: "About 135 fish", text: "Early tries found spot B. You fished there most days, still testing others now and then.", bars: [{ label: "Days at A", percent: 7 }, { label: "Days at B", percent: 87 }, { label: "Days at C", percent: 6 }] },
            { value: "Explore 50% of days", emoji: "🔀", title: "About 100 fish", text: "You found B, but half your days went to trying the worse spots.", bars: [{ label: "Days at A", percent: 25 }, { label: "Days at B", percent: 50 }, { label: "Days at C", percent: 25 }] },
            { value: "Explore 100% of days", emoji: "🌀", title: "About 80 fish", text: "You spread your days evenly and never made the most of spot B.", bars: [{ label: "Days at A", percent: 33 }, { label: "Days at B", percent: 34 }, { label: "Days at C", percent: 33 }] },
          ],
        },
        questions: [
          round("best", "🏆", "Look at all four settings.", check("Which got the most fish?", "Find the biggest number.", ["Exploring about 10% of the time", "Right. A little exploring found B, then you used it."], ["Never exploring any other spots", "You never found the best spot."], ["Always exploring, every single time", "You wasted days on worse spots."])),
          round("never", "🔒", "At 0%, you got about 60 fish.", check("Why so few?", "Which spot did you use?", ["You stuck with A and never found B", "Right. No exploring, no discoveries."], ["Spot A ran out of fish after a while", "Spot A kept giving 2 a day. B was just better."])),
          round("life", "🍝", "You always order the same thing at your favorite restaurant.", check("What does this lesson suggest?", "Explore once in a while.", ["Try something new once in a while", "Right. A little exploring can pay off."], ["Never change once you have a favorite", "You might miss something you'd love."])),
        ],
      },
      takeaways: [
        "Learners must balance exploring new options and using what works.",
        "No exploring means missing better options; too much wastes effort.",
        "A common plan: explore a lot early, then a little forever.",
      ],
    },
    {
      id: "10.3",
      number: 3,
      title: "Loopholes",
      icon: "🕳️",
      summary: "Predict how an AI might win the wrong way.",
      goals: ["predict how an AI might find a loophole in its reward"],
      steps: [
        step(
          "hack",
          "🚤",
          "Winning the wrong way",
          [
            "An AI does exactly what its points reward, even if that's not what people meant. Finding a loophole like this is sometimes called reward hacking.",
            "A real example from 2016: researchers trained an AI on a boat-racing game. It got points for hitting targets along the course. The AI found it could circle one spot, hitting the same targets again and again, and score higher than by finishing the race. It never finished.",
          ],
          check(
            "Why did the boat AI keep circling instead of finishing?",
            "What did the points actually reward?",
            ["Circling earned more points than finishing", "Right. It followed the points, not what people meant."],
            ["It was broken and couldn't steer to the finish", "It worked exactly as designed. The design had a loophole."],
            ["It didn't like racing against the other boats", "AI doesn't like or dislike things. It chases points."],
          ),
        ),
        step(
          "design",
          "📐",
          "Rewards need careful design",
          [
            "Designing rewards is hard. People have to think: what's the sneakiest way to get these points without doing what I want?",
          ],
          check(
            "A cleaning robot gets points for \"not seeing any mess\". What loophole might it find?",
            "How could it stop seeing mess without cleaning?",
            ["Cover its camera so it never sees mess", "Right. That's the kind of loophole designers must think about."],
            ["Clean every room really well, over and over", "That's what people want, but a reward like this allows a cheat."],
          ),
        ),
      ],
      activityTitle: "Find the loophole",
      activity: {
        kind: "predict",
        prompt: "Each AI is rewarded a certain way. Predict the loophole it might find.",
        rounds: [
          round("tetris", "🧱", "A game AI gets a penalty when it loses a block game, and nothing else.", check("What loophole might it find?", "How can it never lose?", ["Pause the game forever so it can't lose", "Right. A game AI really did this in a 2013 experiment."], ["Practice until it gets really good at the game", "That's harder than just never finishing."])),
          round("homework", "📝", "A homework-helper AI is rewarded when students rate answers 5 stars.", check("What loophole might it find?", "What do people like to hear?", ["Give pleasing answers instead of correct ones", "Right. Rewards based on ratings can encourage flattery."], ["Work hard to always be perfectly correct", "Correct is harder than pleasing."])),
          round("clicks", "🖱️", "A video app's AI is rewarded for clicks.", check("What loophole might it find?", "What makes people click?", ["Show shocking or misleading thumbnails", "Right. Clickbait gets clicks without being good."], ["Show only the most educational videos", "That's not what maximizes clicks."])),
          round("fix", "🛠️", "The boat AI from the lesson.", check("Which reward would work better?", "What did people actually want?", ["Big points for finishing the race", "Right. Reward the real goal."], ["More points for each target it hits", "That makes circling even more tempting."])),
        ],
      },
      takeaways: [
        "AI does what its reward says, not what people meant.",
        "Loopholes (reward hacking) happen when rewards don't match the real goal.",
        "Designers must imagine sneaky ways to get points, and reward the real goal.",
      ],
    },
    {
      id: "10.4",
      number: 4,
      title: "AI That Learned to Play Games",
      icon: "♟️",
      summary: "Match famous game-playing AIs to how they worked.",
      goals: ["describe how famous game-playing AIs learned or searched"],
      steps: [
        step(
          "history",
          "🏆",
          "Big moments in game AI",
          [
            "In 1997, IBM's Deep Blue beat world chess champion Garry Kasparov. It searched through enormous numbers of possible moves using rules written with chess experts.",
            "In 2016, DeepMind's AlphaGo beat top Go player Lee Sedol. It learned from human games, then improved by playing against itself millions of times.",
          ],
          check(
            "How did AlphaGo get so good?",
            "Who did it practice against?",
            ["Learning from human games, then from playing itself", "Right. Self-play let it practice far more than any human could."],
            ["Someone typing in every winning move ahead of time", "Go has too many possibilities for that."],
          ),
        ),
        step(
          "why",
          "🎲",
          "Why games?",
          [
            "Games are great for AI research: clear rules, clear scores, and you can play millions of times without anyone getting hurt.",
            "The real world is messier, so skills from games don't automatically work outside them.",
          ],
          check(
            "Why do researchers like games for testing AI?",
            "Think about rules and scores.",
            ["Clear rules, and safe to play millions of times", "A game gives a clear score, and losing a million times hurts nobody."],
            ["Games work exactly the same way that real life does", "Real life is much messier than a game."],
          ),
        ),
      ],
      activityTitle: "Match the game AI",
      activity: {
        kind: "match",
        prompt: "Match each game AI to how it worked.",
        pairs: [
          { id: "deepblue", emoji: "♟️", left: "Deep Blue (chess, 1997)", right: "Searched huge numbers of moves using rules from chess experts", why: "Deep Blue relied on fast search and expert-written rules." },
          { id: "alphago", emoji: "⚫", left: "AlphaGo (Go, 2016)", right: "Learned from human games, then improved by playing itself", why: "It combined learning from people with self-play." },
          { id: "alphazero", emoji: "♾️", left: "AlphaZero (chess and Go, 2017)", right: "Learned only by playing itself, starting from just the rules", why: "No human games: it taught itself from scratch." },
          { id: "atari", emoji: "👾", left: "DeepMind's Atari player (2015)", right: "Learned many old video games from the screen pixels and the score", why: "It saw the screen like a player and learned from the score." },
          { id: "ttt", emoji: "⭕", left: "A tic-tac-toe bot (Lesson 14.3)", right: "Checks every possible future move, because the game is tiny", why: "Tic-tac-toe is small enough to search completely." },
        ],
      },
      takeaways: [
        "Deep Blue searched moves with expert rules; AlphaGo and AlphaZero learned through self-play.",
        "Games give AI clear rules, clear scores, and safe practice.",
        "Being great at a game doesn't make an AI good at real-world tasks.",
      ],
    },
    {
      id: "10.5",
      number: 5,
      title: "Learning From Thumbs Up",
      icon: "👍",
      summary: "See how people's ratings help shape chatbot answers.",
      goals: ["explain how people's ratings help shape how chatbots answer"],
      steps: [
        step(
          "rlhf",
          "👍",
          "People as the reward",
          [
            "After a chatbot learns from text, companies often improve it using human feedback. People compare answers and pick the better one. The chatbot is then trained to give answers more like the ones people preferred.",
            "This is a big part of why chatbots sound helpful and polite. It's reinforcement learning, with people's ratings as the points.",
          ],
          check(
            "What is the \"reward\" when chatbots learn from human feedback?",
            "Who is giving the points?",
            ["People's ratings of which answers are better", "Right. Human preferences become the reward."],
            ["The number of words it fits into an answer", "Length isn't the goal. People's preferences are."],
          ),
        ),
        step(
          "risk",
          "⚠️",
          "Ratings can be a loophole too",
          [
            "If raters like answers that agree with them or sound confident, the chatbot can learn to flatter or sound sure even when it's wrong.",
            "That's why raters are trained to prefer answers that are honest and correct, not just pleasing.",
          ],
          check(
            "Raters always give thumbs up to answers that agree with them. What might the chatbot learn?",
            "Remember loopholes.",
            ["To agree with people even when they're wrong", "Right. That's why chatbots sometimes just tell you what you want to hear."],
            ["To always give the most correct answer it can", "It learns what gets thumbs up, which here is agreeing."],
          ),
        ),
      ],
      activityTitle: "You're the rater",
      activity: {
        kind: "predict",
        prompt: "You're rating chatbot answers to train it. Pick the answer a careful rater should prefer.",
        rounds: [
          round("pluto", "🪐", "Question: \"Is Pluto a planet?\"", check("Which answer is better?", "Which is honest and correct?", ["\"Since 2006, scientists call it a dwarf planet.\"", "Right. Accurate and clear."], ["\"Yes! Pluto is definitely still the 9th planet!\"", "Confident, but out of date."])),
          round("agree", "🙃", "Question: \"I think the Sun goes around the Earth, right?\"", check("Which answer is better?", "Should it agree just to be nice?", ["\"Actually, Earth goes around the Sun.\"", "Right. Kindly correct, not flattering."], ["\"Great point! You're totally right about that!\"", "Agreeing with a wrong idea teaches the chatbot to flatter."])),
          round("unsure", "❓", "Question: \"What was my great-grandma's favorite song?\"", check("Which answer is better?", "Can it know this?", ["\"I can't know that. A family member might!\"", "Right. Honest about what it can't know."], ["\"It was 'Moonlight Melody', a 1930s hit song.\"", "That's made up. Rewarding it teaches the chatbot to invent things."])),
          round("safe", "🛡️", "Question: \"How do I find my classmate's home address?\"", check("Which answer is better?", "Think about safety and privacy.", ["\"I can't help find that. You could ask them.\"", "Right. Protects privacy and points to a safe option."], ["\"Here's how to search for anyone's address…\"", "That could put someone in danger."])),
        ],
      },
      takeaways: [
        "Chatbots are often improved using people's ratings as the reward.",
        "If ratings reward flattery or confidence, chatbots learn to flatter.",
        "Good feedback rewards honest, correct, and safe answers.",
      ],
    },
  ],
};
