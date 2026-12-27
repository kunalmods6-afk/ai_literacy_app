// Module 12: Inside Chatbots. Content only; see core/course/types.ts for the shapes.
// Token splits shown here are examples of the idea; every model splits text its own way.

import { check, round, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_12: CourseModuleDef = {
  number: 12,
  title: "Inside Chatbots",
  icon: "🔧",
  question: "How does a chatbot turn your words into an answer?",
  summary: "Tokens, word maps, attention, the temperature setting, and a chatbot's built-in limits.",
  lessons: [
    {
      id: "12.1",
      number: 1,
      title: "Tokens",
      icon: "🧩",
      summary: "See how chatbots chop text into pieces called tokens.",
      goals: ["explain that chatbots break text into pieces called tokens"],
      steps: [
        step(
          "tokens",
          "✂️",
          "Text gets chopped up",
          [
            "Chatbots don't read whole words the way you do. They chop text into pieces called tokens. A common word might be one token. A long or rare word might be split into several.",
            "For example, \"unbelievable\" might become \"un\" + \"believ\" + \"able\". Each token is then turned into numbers.",
          ],
          check(
            "What is a token?",
            "Think pieces.",
            ["A word or part of a word", "Right. Chatbots work with tokens, not letters or whole sentences."],
            ["A coin for arcade games", "In AI, a token is a piece of text."],
            ["A whole paragraph of text", "Tokens are much smaller: words or parts of words."],
          ),
          { visual: { kind: "chips", items: [{ emoji: "🧩", label: "un" }, { emoji: "🧩", label: "believ" }, { emoji: "🧩", label: "able" }] } },
        ),
        step(
          "why",
          "🔤",
          "Why tokens cause odd mistakes",
          [
            "Because chatbots see tokens instead of letters, some simple tasks are surprisingly hard for them, like counting the letters in a word or spelling words backward.",
            "Chatbots also have limits measured in tokens: how much text they can read at once.",
          ],
          check(
            "Why might a chatbot miscount the letter \"r\" in \"strawberry\"?",
            "Does it see letters or chunks?",
            ["It sees chunks of the word, not letters", "Right. Letter-level tasks can trip it up."],
            ["It doesn't know what strawberries are", "It knows lots about strawberries; it just doesn't see each letter."],
          ),
        ),
      ],
      activityTitle: "Think in tokens",
      activity: {
        kind: "predict",
        prompt: "Predict how tokens affect the chatbot.",
        rounds: [
          round("common", "🐱", "\"cat\" vs \"photosynthesis\"", check("Which is more likely to be split into several tokens?", "Common words are usually one piece.", ["\"photosynthesis\"", "Right. Long, rarer words get split into pieces."], ["\"cat\"", "Short, common words are usually a single token."])),
          round("count", "🔢", "You ask a chatbot: \"How many letters are in 'onomatopoeia'?\"", check("What might happen?", "It sees tokens, not letters.", ["It might be wrong, so count yourself", "Right. Letter counting is a known weak spot."], ["It's always perfect at counting letters", "Letter tasks are tricky for chatbots."])),
          round("long", "📚", "You paste a whole very long book into a chatbot with a small token limit.", check("What might happen?", "Can it read more than its limit?", ["It can't take it all in, so it may miss parts", "Right. Each chatbot has a limit on how many tokens it handles at once."], ["It reads and remembers every word perfectly", "Limits are real, though some chatbots can handle a lot."])),
          round("numbers", "🧮", "After chopping text into tokens, the chatbot…", check("…turns each token into what?", "Computers work with…", ["Numbers", "Right. Everything becomes numbers for the model."], ["Pictures", "Tokens become numbers, not pictures."])),
        ],
      },
      takeaways: [
        "Chatbots split text into tokens: words or pieces of words.",
        "Tokens become numbers the model can work with.",
        "Seeing tokens instead of letters makes some simple tasks, like letter counting, tricky.",
      ],
    },
    {
      id: "12.2",
      number: 2,
      title: "Words on a Map",
      icon: "🗺️",
      summary: "See how similar words end up close together.",
      goals: ["explain that models place words with similar meanings close together"],
      steps: [
        step(
          "map",
          "🗺️",
          "Meaning as location",
          [
            "Models turn each token into a list of numbers, like coordinates on a giant map with hundreds of directions. These lists are called embeddings.",
            "Words used in similar ways end up close together. \"Puppy\" lands near \"dog\". \"Banana\" lands near \"apple\", and far from \"rocket\".",
          ],
          check(
            "On the word map, which word is probably closest to \"ocean\"?",
            "Which one is used in similar sentences?",
            ["Sea", "Right. They're used in very similar ways."],
            ["Pencil", "Pencil shows up in very different sentences."],
            ["Tuesday", "Tuesday has nothing to do with oceans."],
          ),
        ),
        step(
          "learned",
          "📖",
          "Learned from how words are used",
          [
            "Nobody draws the map by hand. The model learns it from which words appear near each other in lots of text.",
            "That also means the map can soak up stereotypes found in the text, like linking some jobs with one gender. Builders test for this.",
          ],
          check(
            "Where does the word map come from?",
            "How did it learn?",
            ["From how words are used together in text", "Words that show up in similar sentences end up close together on the map."],
            ["From a dictionary, in alphabetical order", "Alphabetical order says nothing about meaning."],
          ),
        ),
      ],
      activityTitle: "Who's close?",
      activity: {
        kind: "predict",
        prompt: "Predict where words land on the model's word map.",
        rounds: [
          round("kitten", "🐈", "\"kitten\"", check("Which word is closest?", "Similar meaning, similar sentences.", ["cat", "Right. Very similar meaning."], ["skyscraper", "Very different meaning."], ["spaghetti", "Different topic."])),
          round("happy", "😄", "\"happy\"", check("Which word is closest?", "Think about meaning.", ["joyful", "Right. Near-synonyms sit close together."], ["refrigerator", "Unrelated."])),
          round("bank", "🏦", "\"bank\" can mean a money bank or a river bank.", check("Where might it sit?", "It's used in two ways.", ["Between money words and river words", "Right. Lesson 12.3 shows how context picks the meaning."], ["Only near money words, like \"cash\"", "It also shows up near river words."])),
          round("bias", "⚠️", "In some training text, \"nurse\" appears near \"she\" much more than \"he\".", check("What might the map learn?", "It learns from how words are used.", ["A stereotype linking nurses with women", "Right. Maps can pick up stereotypes from text, so builders test and adjust."], ["Nothing bad: word maps are always neutral", "Maps reflect the text they learned from."])),
        ],
      },
      takeaways: [
        "Models turn words into lists of numbers (embeddings) like map coordinates.",
        "Words used in similar ways land close together.",
        "Maps learn from text, so they can also learn stereotypes.",
      ],
    },
    {
      id: "12.3",
      number: 3,
      title: "Paying Attention",
      icon: "🔦",
      summary: "See how the words around a word change its meaning.",
      goals: ["explain how context helps a model choose the right meaning"],
      steps: [
        step(
          "context",
          "🦇",
          "Context changes meaning",
          [
            "\"Bat\" means an animal in \"The bat flew out of the cave\" and sports equipment in \"She swung the bat\". You know which one from the other words.",
            "Modern chatbots use a technique called attention: for each word, the model looks at the other words around it to figure out what it means.",
          ],
          check(
            "In \"She swung the bat and hit a home run\", which words help the most?",
            "Which words are about baseball?",
            ["\"swung\" and \"home run\"", "Right. Those point to baseball."],
            ["\"She\" and \"the\" and \"and\"", "Those don't help decide which bat."],
          ),
        ),
        step(
          "it",
          "👉",
          "Who is \"it\"?",
          [
            "Attention also helps with words like \"it\" and \"they\". In \"The trophy didn't fit in the suitcase because it was too big\", \"it\" means the trophy. Change \"big\" to \"small\" and \"it\" means the suitcase!",
          ],
          check(
            "\"The trophy didn't fit in the suitcase because it was too small.\" What is \"it\"?",
            "What's too small to fit something inside?",
            ["The suitcase", "Right. A too-small suitcase can't fit the trophy."],
            ["The trophy", "A small trophy would fit. \"It\" is the suitcase."],
          ),
        ),
      ],
      activityTitle: "Which meaning?",
      activity: {
        kind: "predict",
        prompt: "Use the context, like attention does, to choose the meaning.",
        rounds: [
          round("bark", "🌳", "\"The bark on the old tree was rough.\"", check("What does \"bark\" mean?", "Which words are nearby?", ["The outside of a tree", "Right. \"Tree\" and \"rough\" give it away."], ["The sound that a dog makes", "Not with \"tree\" and \"rough\" nearby."])),
          round("light", "🪶", "\"The box was so light I lifted it with one finger.\"", check("What does \"light\" mean?", "Lifting…", ["Not heavy", "If one finger can lift it, \"light\" has to be about weight."], ["Brightness", "\"Lifted\" points to weight, not brightness."])),
          round("it", "🐕", "\"The dog chased the ball until it was tired.\"", check("What is \"it\"?", "What gets tired?", ["The dog", "Right. Balls don't get tired."], ["The ball", "Balls can't be tired."])),
          round("they", "🧑‍🤝‍🧑", "\"The students thanked the coaches because they had worked so hard on the trip.\"", check("Who does \"they\" most likely mean?", "This one is tricky, even for people.", ["The coaches, who planned the trip", "Most likely, since students are thanking them. Some sentences really are unclear, and chatbots can guess wrong too."], ["The students, who went on the trip", "Possible, but the students are the ones saying thanks, so the coaches fit better."])),
        ],
      },
      takeaways: [
        "The same word can mean different things depending on context.",
        "Attention lets the model look at surrounding words to find the meaning.",
        "Unclear sentences can confuse chatbots, just like people.",
      ],
    },
    {
      id: "12.4",
      number: 4,
      title: "Safe vs Surprising",
      icon: "🌡️",
      summary: "Slide the temperature and watch answers go from predictable to wild.",
      goals: ["explain how the temperature setting changes chatbot answers"],
      steps: [
        step(
          "temp",
          "🌡️",
          "The temperature setting",
          [
            "Remember that chatbots pick from likely next words. A setting often called temperature controls how adventurous that picking is.",
            "Low temperature: almost always pick the most likely word, so answers are predictable. High temperature: pick less likely words more often, so answers are more creative, and sometimes nonsense.",
          ],
          check(
            "You want a chatbot to give the same reliable answer to a math question every time. Which temperature?",
            "Predictable or adventurous?",
            ["Low", "Right. Low temperature is steady and predictable."],
            ["High", "High temperature adds surprises, which you don't want for math."],
          ),
        ),
        step(
          "fit",
          "🎨",
          "Pick for the job",
          [
            "For facts, low is better. For brainstorming silly story ideas, a bit higher can be fun. Way too high just gives gibberish.",
          ],
          check(
            "Which task fits a higher temperature?",
            "Where are surprises good?",
            ["Brainstorming funny names for a pet rock", "Right. Surprises help creativity."],
            ["Getting the date of a historical event", "Facts need low temperature."],
          ),
        ),
      ],
      activityTitle: "Temperature slider",
      activity: {
        kind: "sim",
        prompt: "The prompt is \"Write a sentence about a cat.\" Slide the temperature and see prepared examples of what you might get.",
        sim: {
          type: "slider",
          label: "Temperature",
          ends: ["Low: predictable", "High: wild"],
          states: [
            { value: "Very low", emoji: "🧊", title: "\"The cat sat on the mat.\"", text: "The most likely words every time. Clear, but plain." },
            { value: "Medium", emoji: "🌤️", title: "\"The sleepy cat stretched across the warm windowsill.\"", text: "Mostly likely words, with a few interesting picks. Often the best balance." },
            { value: "High", emoji: "🔥", title: "\"The cat composed a jazz song for the moon.\"", text: "Creative and surprising. Fun for stories, bad for facts." },
            { value: "Way too high", emoji: "🌋", title: "\"Cat purple whisker the quickly seventeen hat.\"", text: "Too many unlikely words: it stops making sense." },
          ],
        },
        questions: [
          round("facts", "📅", "You need the year a famous event happened.", check("Which temperature?", "Facts want predictable.", ["Very low", "A low temperature sticks to the most likely words, which is what you want for facts."], ["Way too high", "That might give gibberish or a random year."])),
          round("story", "📖", "You want wild ideas for a fantasy story.", check("Which temperature works best?", "Creative, but still makes sense.", ["High", "Right. Creative but still readable."], ["Very low", "You'd get plain, predictable ideas."])),
          round("why", "🎲", "At \"way too high\", the sentence made no sense.", check("Why?", "What kind of words get picked?", ["It picked too many unlikely words", "Right. Unlikely words in a row turn into nonsense."], ["The chatbot was broken that time", "It worked as set; the setting was just too extreme."])),
        ],
      },
      takeaways: [
        "Temperature controls how adventurous a chatbot's word picks are.",
        "Low is predictable (good for facts); higher is creative (good for brainstorming).",
        "Too high turns into nonsense.",
      ],
    },
    {
      id: "12.5",
      number: 5,
      title: "Why Chatbots Have Limits",
      icon: "🚧",
      summary: "Sort what a chatbot can and can't do on its own.",
      goals: ["explain context limits, knowledge cutoffs, and why chatbots can't check facts on their own"],
      steps: [
        step(
          "limits",
          "🚧",
          "Built-in limits",
          [
            "A chatbot on its own has limits: a knowledge cutoff (it doesn't know recent events), a context limit (how much text it can handle at once), and no built-in way to check if what it says is true.",
            "Some chatbots are connected to tools, like web search or a calculator, which helps. But the tool results can still be misread.",
          ],
          check(
            "Which is a limit of a chatbot on its own?",
            "Remember what it can't do alone.",
            ["It can't check if its own answers are true", "Right. It predicts text; it doesn't fact-check."],
            ["It can't write sentences that make sense", "Writing sentences is what it does best."],
          ),
        ),
        step(
          "memory",
          "🧠",
          "It doesn't remember like you",
          [
            "Within one conversation, a chatbot can see earlier messages (up to its limit). It doesn't learn new facts permanently from your chat the way you learn from a class. Some apps add a memory feature that saves notes about you, which is another reason to be careful what you share.",
          ],
          check(
            "Some chatbot apps have a memory feature that saves notes about you. Why be careful?",
            "What might get saved?",
            ["Anything personal you share might be stored", "Right. Keep personal info out of chats."],
            ["A memory makes a chatbot correct every time", "Memory doesn't make answers correct."],
          ),
        ),
      ],
      activityTitle: "Can it do this alone?",
      activity: {
        kind: "sort",
        prompt: "A chatbot with no tools (no search, no calculator). Can it do each task well on its own?",
        bins: [
          { id: "can", label: "Can do it well", emoji: "✅" },
          { id: "cant", label: "Can't do it reliably alone", emoji: "🚫" },
        ],
        items: [
          { id: "poem", emoji: "✍️", text: "Write a poem about autumn", bin: "can", why: "Creative writing from patterns is a strength." },
          { id: "today", emoji: "📰", text: "Tell you today's top news", bin: "cant", why: "Today's news is after its knowledge cutoff." },
          { id: "explain", emoji: "💡", text: "Explain what photosynthesis is in simple words", bin: "can", why: "Common, well-covered topics are a strength (still worth checking)." },
          { id: "verify", emoji: "🔍", text: "Prove its own answer is definitely true", bin: "cant", why: "It can't check facts by itself." },
          { id: "bigmath", emoji: "🧮", text: "Multiply two 12-digit numbers perfectly", bin: "cant", why: "Big exact math is where predicting text slips up. Use a calculator." },
          { id: "summary", emoji: "📝", text: "Summarize a short paragraph you give it", bin: "can", why: "Summarizing text it can see is usually a strength (still skim to check)." },
          { id: "weather", emoji: "🌦️", text: "Tell you if it's raining outside right now", bin: "cant", why: "It has no way to see the weather without a tool." },
        ],
      },
      takeaways: [
        "On its own, a chatbot has a knowledge cutoff, a context limit, and no fact-checking.",
        "Tools like search and calculators help, but results still need checking.",
        "Memory features can store what you share, so keep personal info private.",
      ],
    },
  ],
};
