// Module 19: AI and the Planet. Content only; see core/course/types.ts for the shapes.
// Energy figure: Patterson et al. (2021) estimated about 1,300 MWh to train GPT-3, roughly what
// 120 U.S. homes use in a year. Re-check before quoting elsewhere.

import { check, round, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_19: CourseModuleDef = {
  number: 19,
  title: "AI and the Planet",
  icon: "🌎",
  question: "Does AI help or hurt the environment?",
  summary: "AI's energy and water use, AI helping nature, weighing trade-offs, picking the right tool, and green design.",
  lessons: [
    {
      id: "19.1",
      number: 1,
      title: "AI Runs on Electricity",
      icon: "⚡",
      summary: "Predict which AI tasks use the most computing power.",
      goals: ["explain that AI runs in data centers that use lots of electricity and water"],
      steps: [
        step(
          "datacenter",
          "🏢",
          "The cloud is a building",
          [
            "When you use a chatbot, your request travels to a data center: a giant building full of computers. They use lots of electricity, and many use water to keep the computers cool.",
            "One well-known estimate found that training one large AI model used about as much electricity as 120 U.S. homes use in a whole year.",
          ],
          check(
            "Where does a chatbot actually run?",
            "\"The cloud\" is…",
            ["In data centers full of computers", "Right. The cloud is real buildings using real energy."],
            ["Inside the screen of your phone", "Big chatbots run on powerful computers in data centers."],
          ),
        ),
        step(
          "bigger",
          "📈",
          "Bigger models, more energy",
          [
            "Training a big model takes the most energy at once. But because millions of people use AI every day, all the everyday answers add up too.",
            "Making pictures and videos usually takes more computing than short text answers.",
          ],
          check(
            "Which usually takes more computing: a short text answer or making a video?",
            "Which is more data?",
            ["Making a video", "Right. Videos are many pictures, so lots more computing."],
            ["A short text answer", "Text is usually much lighter than video."],
          ),
        ),
      ],
      activityTitle: "Heavy or light?",
      activity: {
        kind: "predict",
        prompt: "Predict which task in each pair takes more computing (and so more energy).",
        rounds: [
          round("train", "🏋️", "Training a giant AI model vs. asking it one question.", check("Which takes more?", "Training happens over weeks on thousands of computers.", ["Training the model", "Right. Training is the biggest single energy use."], ["Asking one question", "One question is tiny compared to training."])),
          round("video", "🎬", "Asking AI for a one-line answer vs. a one-minute AI video.", check("Which takes more?", "A video is many pictures.", ["The AI video", "A video is made of many pictures every second, and each one takes work to create."], ["The one-line answer", "Text is much lighter."])),
          round("calc", "🧮", "Adding 25 + 17 on a calculator vs. asking a big chatbot.", check("Which takes more?", "Simple tools use tiny amounts of energy.", ["Asking the big chatbot", "Right. For simple math, a calculator is far lighter."], ["The calculator", "Calculators use very little energy."])),
          round("many", "🌐", "One person's question vs. the same question asked by millions of people each day.", check("Why does everyday use matter?", "Small amounts add up.", ["Millions of small uses add up to a lot", "One question is tiny, but millions of people ask them every day."], ["It doesn't, because each use is so small", "Tiny amounts times millions is big."])),
        ],
      },
      takeaways: [
        "AI runs in data centers that use lots of electricity, and often water for cooling.",
        "Training big models uses the most energy at once; everyday use adds up.",
        "Video and images usually need more computing than short text.",
      ],
    },
    {
      id: "19.2",
      number: 2,
      title: "AI Helping the Planet",
      icon: "🌱",
      summary: "Match AI tools to the ways they help nature.",
      goals: ["identify ways AI helps protect the environment"],
      steps: [
        step(
          "help",
          "🌍",
          "AI for the Earth",
          [
            "AI also helps the environment: improving weather and storm forecasts, spotting illegal deforestation in satellite photos, counting endangered animals, helping farmers use less water, and managing electricity grids with more solar and wind power.",
          ],
          check(
            "How can AI help with forests?",
            "Satellites take lots of pictures.",
            ["Spotting illegal cutting in satellite images", "Right. AI can scan far more images than people could."],
            ["Planting new trees all by itself, with no people", "AI helps analyze data; people still do the planting."],
          ),
        ),
        step(
          "data",
          "🛰️",
          "Why AI fits",
          [
            "Environmental science has huge amounts of data: satellite images, sensor readings, animal sounds. AI is good at finding patterns in big data, so it helps scientists work faster.",
          ],
          check(
            "Why is AI useful for environmental science?",
            "What kind of data do scientists have?",
            ["There are huge amounts of data to search", "Satellites and sensors collect far more than people could ever read through."],
            ["Nature doesn't have any data to collect", "Nature produces tons of data."],
          ),
        ),
      ],
      activityTitle: "Match the green AI",
      activity: {
        kind: "match",
        prompt: "Match each environmental problem to how AI helps.",
        pairs: [
          { id: "forest", emoji: "🌳", left: "Illegal logging in rainforests", right: "Scans satellite images to spot new clearings", why: "AI checks huge areas quickly." },
          { id: "farm", emoji: "🌾", left: "Farms wasting water", right: "Uses soil sensors and weather data to water only where needed", why: "Smarter watering saves water." },
          { id: "grid", emoji: "⚡", left: "Solar and wind power go up and down with the weather", right: "Predicts sunshine and wind to balance the electricity grid", why: "Forecasts help use more clean power." },
          { id: "animals", emoji: "🐘", left: "Counting endangered animals", right: "Identifies animals in thousands of wildlife camera photos", why: "Saves scientists months of sorting." },
          { id: "ocean", emoji: "🐋", left: "Tracking whales to avoid ship collisions", right: "Listens to underwater recordings for whale calls", why: "Ships can slow down where whales are." },
        ],
      },
      takeaways: [
        "AI helps forecast weather, protect forests, save water, and track wildlife.",
        "It's useful because environmental science has huge amounts of data.",
        "People still make the decisions and do the work on the ground.",
      ],
    },
    {
      id: "19.3",
      number: 3,
      title: "Worth It?",
      icon: "⚖️",
      summary: "Weigh the benefit of an AI use against its energy cost.",
      goals: ["weigh the benefits of an AI use against its environmental cost"],
      steps: [
        step(
          "weigh",
          "⚖️",
          "Benefits vs. costs",
          [
            "Every AI use has a cost in energy and resources. Some uses give big benefits, like better storm warnings. Others give small benefits, like generating 100 silly pictures you'll never look at.",
            "Thinking about whether something is worth it is a smart habit.",
          ],
          check(
            "Which AI use is most likely worth its energy cost?",
            "Think about the benefit.",
            ["Better hurricane warnings that help people evacuate", "Right. Huge benefit."],
            ["Making 500 random pictures just to see them once", "Small benefit for the energy."],
          ),
        ),
        step(
          "clean",
          "☀️",
          "Clean energy helps",
          [
            "The impact also depends on where the electricity comes from. Data centers powered by solar, wind, or water power have a smaller climate impact than ones powered by coal.",
          ],
          check(
            "What makes a data center's climate impact smaller?",
            "Where does its power come from?",
            ["Running on clean energy, like solar", "The computers use the same amount of power, but making it causes less pollution."],
            ["Painting the whole building green", "Ha! The energy source is what matters."],
          ),
        ),
      ],
      activityTitle: "Worth the energy?",
      activity: {
        kind: "sort",
        prompt: "Is each AI use probably worth its energy cost?",
        bins: [
          { id: "worth", label: "Probably worth it", emoji: "👍" },
          { id: "not", label: "Probably not worth it", emoji: "👎" },
        ],
        items: [
          { id: "storm", emoji: "🌀", text: "Improving hurricane forecasts", bin: "worth", why: "Saves lives and property." },
          { id: "spam", emoji: "🗑️", text: "Generating 1,000 random images and deleting them", bin: "not", why: "Lots of energy, no real benefit." },
          { id: "medicine", emoji: "💊", text: "Helping scientists find new medicines", bin: "worth", why: "Big health benefits." },
          { id: "math", emoji: "🧮", text: "Asking a giant chatbot what 2 + 2 is, over and over", bin: "not", why: "A calculator does it with almost no energy." },
          { id: "grid", emoji: "⚡", text: "Helping power grids use more wind and solar", bin: "worth", why: "It can cut pollution far more than it uses." },
          { id: "loop", emoji: "🔁", text: "Leaving an AI video generator making videos all night for no reason", bin: "not", why: "Video uses lots of energy, here for nothing." },
        ],
      },
      takeaways: [
        "Every AI use has an energy cost; some benefits are worth it, some aren't.",
        "Clean energy lowers AI's climate impact.",
        "Asking \"is this worth it?\" is a smart habit.",
      ],
    },
    {
      id: "19.4",
      number: 4,
      title: "The Right Tool",
      icon: "🧰",
      summary: "Choose when a simpler tool beats a chatbot.",
      goals: ["choose when a simpler tool is better than a big AI"],
      steps: [
        step(
          "simple",
          "🧰",
          "Simpler is often better",
          [
            "Big AI isn't always the best tool. A calculator is perfect for math. A dictionary is great for spelling. A search engine or library catalog finds facts with sources.",
            "Simpler tools are often more accurate for their job, and use far less energy.",
          ],
          check(
            "You need to know how to spell \"necessary\". What's the best tool?",
            "Simple job, simple tool.",
            ["Spell-check or a dictionary", "Right. Fast, accurate, low energy."],
            ["Ask an AI to generate a video about spelling", "Way more than you need."],
          ),
        ),
        step(
          "good",
          "✅",
          "When big AI fits",
          [
            "Big AI shines on harder tasks: explaining a confusing idea in a new way, brainstorming, or summarizing a long text you provide.",
          ],
          check(
            "Which task fits a chatbot best?",
            "Something flexible and hard for simple tools.",
            ["Explaining a confusing science idea", "It can explain the same idea a new way until one clicks. Check the facts, though."],
            ["Finding the answer to 7 × 8 quickly", "A calculator or memory is better."],
          ),
        ),
      ],
      activityTitle: "Pick the tool",
      activity: {
        kind: "scenario",
        prompt: "Choose the best tool for each made-up task.",
        scenes: [
          scene("math", "➗", "You need to calculate 348 × 27 for homework (you're allowed a calculator).", "Best tool?", ["A calculator", "Right. Accurate and uses almost no energy."], ["A chatbot", "It might even get it wrong, and uses more energy."]),
          scene("define", "📖", "You need the definition of \"photosynthesis\".", "Best tool?", ["A dictionary or your textbook", "Right. Reliable and simple."], ["An AI tool that makes videos", "Far more than needed."]),
          scene("explain", "🤔", "You've read your textbook three times and still don't understand how vaccines work.", "Best tool?", ["Ask a teacher, or a chatbot plus your textbook", "Right. A good fit for a chatbot, plus checking."], ["Just use a calculator, since it's always correct", "A calculator can't explain vaccines."]),
          scene("weather", "🌦️", "You want tomorrow's weather.", "Best tool?", ["A weather app", "Right. Made for exactly that."], ["A chatbot without internet access", "It doesn't know tomorrow's weather."]),
        ],
      },
      takeaways: [
        "Simple tools like calculators and dictionaries are often better and greener.",
        "Big AI fits flexible tasks like explaining and brainstorming.",
        "Picking the right tool saves energy and often gets better answers.",
      ],
    },
    {
      id: "19.5",
      number: 5,
      title: "Design a Green AI Project",
      icon: "♻️",
      summary: "Plan an AI project that saves more than it costs.",
      goals: ["design an AI project that helps the environment while keeping its own costs low"],
      steps: [
        step(
          "green",
          "♻️",
          "Green AI design",
          [
            "A green AI project solves a real environmental problem, uses the smallest model that does the job, runs on clean energy when possible, and only runs when needed.",
          ],
          check(
            "Which design choice makes an AI greener?",
            "Smaller and only when needed.",
            ["Using the smallest model that works well", "Right. Smaller models use less energy."],
            ["Using the biggest model possible for everything", "Bigger means more energy, often for no extra benefit."],
          ),
        ),
        step(
          "measure",
          "📏",
          "Measure the benefit",
          [
            "Good projects measure their results: how much water was saved, how much waste was sorted. That shows whether the project is really helping.",
          ],
          check(
            "Why measure a green project's results?",
            "How do you know it helps?",
            ["To show it helps more than it costs", "A project that sounds green could still use more than it saves. Numbers tell you."],
            ["You don't need to: it's a waste of time", "Without measuring, you can't know if it works."],
          ),
        ),
      ],
      activityTitle: "Plan your green AI",
      activity: {
        kind: "build",
        prompt: "Your school wants to cut food waste in the cafeteria. Design an AI project.",
        title: "Cafeteria food-waste project",
        slots: [
          {
            id: "problem",
            label: "What will the AI do?",
            options: [
              { id: "predict", emoji: "📊", text: "Predict how many lunches of each kind to make each day", points: 2, note: "Making the right amount stops waste before it happens." },
              { id: "video", emoji: "🎬", text: "Make AI music videos about food waste every hour", points: 0, note: "Fun, but uses lots of energy and doesn't reduce waste." },
            ],
          },
          {
            id: "model",
            label: "What size of AI?",
            options: [
              { id: "small", emoji: "🐜", text: "A small model trained on past lunch counts", points: 2, note: "Small and perfect for the job." },
              { id: "giant", emoji: "🦕", text: "The biggest AI model available", points: 0, note: "Way more power than needed." },
            ],
          },
          {
            id: "data",
            label: "What data will it use?",
            options: [
              { id: "counts", emoji: "🔢", text: "Daily lunch counts, menu, and weather", points: 2, note: "Useful, and doesn't need personal info." },
              { id: "faces", emoji: "📷", text: "Cameras recording what each student eats", points: 0, note: "Collects personal data that isn't needed." },
            ],
          },
          {
            id: "measure",
            label: "How will you know it works?",
            options: [
              { id: "weigh", emoji: "⚖️", text: "Weigh the food thrown away each week, before and after", points: 2, note: "Clear proof of the benefit." },
              { id: "guess", emoji: "🤷", text: "Just assume it helped", points: 0, note: "Without measuring, you can't know." },
            ],
          },
        ],
      },
      takeaways: [
        "Green AI solves a real problem with the smallest model that works.",
        "Avoid collecting personal data you don't need.",
        "Measure results to prove the project helps more than it costs.",
      ],
    },
  ],
};
