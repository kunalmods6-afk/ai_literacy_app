// Pictures for Unit 3 (Modules 11-15), keyed by "lesson.step".

import type { Figure } from "./types";
import { ai, cards, cell, chat, flow, hub, loop, scene, side, table, versus, you } from "./make";

export const UNIT_3: Record<string, Figure> = {
  // Module 11: Neural Networks Unplugged
  "11.1.neuron": {
    kind: "neuron",
    inputs: [{ label: "It's sunny", weight: 1, on: true }, { label: "Homework is done", weight: 2, on: true }, { label: "A friend can come", weight: 2, on: false }],
    need: 3,
    yes: "Go to the park",
    no: "Stay home",
  },
  "11.1.brain": versus(side("hash", "Artificial neuron", ["Multiply, add, compare", "Simple math", "Lives in a computer"]), side("person", "Brain cell", ["Living and always changing", "Far more complicated", "Scientists still study it"])),
  "11.2.negative": {
    kind: "neuron",
    inputs: [{ label: "Yellow", weight: 3, on: true }, { label: "Smells sweet", weight: 1, on: true }, { label: "Mushy", weight: -4, on: true }],
    need: 3,
    yes: "Good to eat",
    no: "Don't eat it",
    note: "One strong “no” can cancel out two “yes” clues.",
  },
  "11.2.fix": loop("until the mistakes are rare", [["tag", "Guess"], ["magnifier", "Compare with the answer"], ["sliders", "Nudge the weights"]]),
  "11.3.layers": { kind: "net", layers: [{ label: "Raw data", detail: "pixel numbers", size: 5 }, { label: "Layer 1", size: 4 }, { label: "Layer 2", size: 4 }, { label: "Answer", detail: "“cat” or “dog”", size: 2 }] },
  "11.3.build": flow([["edges", "Edges"], ["wheel", "A round shape"], ["car", "A whole car"]], "Each layer builds on the one before it."),
  "11.4.error": flow([["tag", "It guesses “dog”"], ["check", "The answer is “cat”"], ["dial", "Error: big", "so it changes a lot"]]),
  "11.4.downhill": scene("hill", "You can't see the bottom, but you can feel which way is down."),
  "11.5.box": flow([["photo", "A picture goes in"], ["blackbox", "Millions of weights"], ["tag", "“Cat” comes out"]], "You can see every number inside. That still doesn't tell you why."),
  "11.5.matters": { kind: "scale", from: "Nobody needs to ask why", to: "You deserve to know why", items: [{ label: "Next song", at: 5 }, { label: "Which ad you see", at: 44 }, { label: "Who gets a job", at: 90 }] },

  // Module 12: Inside Chatbots
  "12.1.tokens": {
    kind: "words",
    rows: [{ words: ["That", "was", "un", "believ", "able", "!"], under: ["2504", "673", "359", "48229", "540", "0"], focus: [2, 3, 4] }],
    note: "One long word became three tokens. Each token gets a number. (Example numbers.)",
  },
  "12.1.why": {
    kind: "words",
    rows: [
      { words: ["b", "a", "n", "a", "n", "a"], says: "What you see: six letters", mark: "good" },
      { words: ["ban", "ana"], under: ["8193", "3074"], says: "What the chatbot gets: two numbers", mark: "bad" },
    ],
    note: "Try counting the letters in “8193, 3074.” (Example numbers.)",
  },
  "12.2.map": {
    kind: "plots",
    x: "",
    y: "",
    plots: [{ groups: [], words: [["puppy", 18, 78], ["dog", 30, 68], ["kitten", 12, 60], ["banana", 68, 85], ["apple", 80, 71], ["grape", 65, 57], ["rocket", 46, 15], ["planet", 66, 26], ["star", 36, 28]] }],
    note: "Words used in similar ways end up near each other.",
  },
  "12.2.learned": flow([["books", "Lots and lots of text"], ["words", "Which words show up together?"], ["map", "The word map"]]),
  "12.3.context": {
    kind: "words",
    rows: [
      { words: ["The", "bat", "flew", "out", "of", "the", "cave"], arcs: [[1, 2], [1, 6]], focus: [1], says: "An animal" },
      { words: ["She", "swung", "the", "bat"], arcs: [[3, 1]], focus: [3], says: "Sports gear" },
    ],
  },
  "12.3.it": {
    kind: "words",
    rows: [{ words: ["The", "trophy", "didn't", "fit", "in", "the", "suitcase", "because", "it", "was", "too", "big"], arcs: [[8, 1], [8, 11]], focus: [8], says: "“Big” tells you that “it” is the trophy." }],
  },
  "12.4.temp": {
    kind: "gap",
    before: "The sky is",
    panels: [
      { title: "Low temperature", options: [["blue", 97], ["clear", 2], ["humming", 1]] },
      { title: "High temperature", options: [["blue", 51], ["clear", 30], ["humming", 19]] },
    ],
    note: "Same words, same model. Only the setting changed. (Example numbers.)",
  },
  "12.4.fit": { kind: "scale", from: "Low: safe", to: "High: wild", items: [{ label: "Math answer", at: 3 }, { label: "Silly story", at: 58 }, { label: "Gibberish", at: 98 }] },
  "12.5.limits": cards([["calendar", "Old news only", "nothing after its training stopped"], ["scroll", "Limited reading space", "long chats fall out of view"], ["magnifier", "No fact check", "it can't tell if it's right"]]),
  "12.5.memory": chat(
    [{ ...you("My project is about owls."), faded: true }, { ...ai("Great, owls!"), faded: true }, you("Give me three facts for it."), ai("Sure! **What's your project about?**")],
    "The faded messages are too far back. It can't see them anymore.",
  ),

  // Module 13: How AI Makes Pictures, Music, and Video
  "13.1.noise": scene("noise", "It never draws a line. It removes a little static at a time."),
  "13.1.guided": scene("kites", "Same prompt, different static, so you get different pictures."),
  "13.2.prompt": { kind: "parts", parts: [{ text: "A watercolor painting", label: "style" }, { text: "of a sleepy dog", label: "subject" }, { text: "in the rain", label: "setting" }] },
  "13.2.limits": { kind: "tally", rows: [{ label: "You asked for 7", icon: "balloon", n: 7 }, { label: "You got 9", icon: "balloon", n: 9, mark: "bad" }], note: "It learned what a bunch of balloons looks like, not how to count them." },
  "13.3.clues": cards([["sixfingers", "Extra fingers"], ["doc", "Melted text"], ["ear", "Earrings that don't match"], ["photo", "Strange backgrounds"]], "Good clues once. Newer tools often get these right."),
  "13.3.better": {
    kind: "curve",
    x: "Time",
    y: "How well the clue works",
    lines: [{ label: "Checking the source", points: [88, 88, 89, 88, 88, 89, 88] }, { label: "Clues in the picture", points: [84, 76, 62, 46, 33, 24, 18], soft: true }],
    note: "A sketch of the idea, not real measurements.",
  },
  "13.4.music": cards([["music", "Music", "from a description"], ["sliders", "Splitting a song", "into its instruments"], ["speaker", "Speech", "from written text"], ["mic", "A copied voice", "from a short recording"]]),
  "13.4.consent": flow([["person", "Ask the person"], ["check", "They say yes"], ["mic", "Then use their voice"]], "No clear yes? Then it's a no."),
  "13.5.trained": flow([["palette", "Human-made art", "often without asking"], ["net", "The AI trains on it"], ["photo", "New pictures"]]),
  "13.5.views": { kind: "voices", items: [{ text: "Artists should be asked, and paid." }, { text: "It's a new tool, like the camera was." }, { text: "With good rules, there's room for both." }] },

  // Module 14: How AI Plans and Searches
  "14.1.search": scene("search", "It tried every tinted square. The thick line is the way it found."),
  "14.1.wave": scene("wavefront", "Each number is how many steps that square is from the start."),
  "14.2.cost": scene("routes"),
  "14.2.who": hub(["map", "One route"], [["car", "Drivers"], ["house", "People who live there"], ["bike", "People biking"], ["school", "Kids walking to school"]]),
  "14.3.ahead": scene("futures", "It checks what you could do back, then picks the branch that ends best."),
  "14.3.size": versus(side("tictactoe", "Tic-tac-toe", ["Small enough to check every game", "So it never loses"]), side("chess", "Chess", ["Too many games to ever check", "So it looks a few moves ahead and estimates"])),
  "14.4.rank": {
    kind: "results",
    query: "why do cats purr",
    items: [
      { title: "Why cats purr", from: "A well-known animal clinic", why: "trusted site, matches your words" },
      { title: "Cat sounds explained", from: "A science magazine", why: "good match, updated this year" },
      { title: "My cat Biscuit", from: "A personal blog", why: "says “cat” a lot, but not why" },
    ],
  },
  "14.4.ads": {
    kind: "results",
    query: "best running shoes",
    items: [
      { title: "Cloud-soft shoes are the best pick…", from: "Written by AI", badge: "AI summary", why: "can be wrong, so open its sources" },
      { title: "ZoomFeet: the #1 shoe!", from: "zoomfeet.example", badge: "Sponsored", why: "ZoomFeet paid to be here" },
      { title: "We tested 24 running shoes", from: "A review magazine", why: "ranked, not paid for" },
    ],
  },
  "14.5.agent": versus(side("chat", "A chatbot answers", ["“Here's a pizza recipe.”"]), side("robot", "An agent acts", ["Finds a recipe", "Fills your cart", "Orders the ingredients"])),
  "14.5.permission": { kind: "ask", app: "Your agent", icon: "robot", title: "Buy 2 concert tickets for $64?", detail: "You can't undo this.", options: [{ text: "Don't buy" }, { text: "Buy them" }], note: "Your answer comes first, then the money moves." },

  // Module 15: Robots and Self-Driving Cars
  "15.1.loop": loop("many times a second", [["eye", "Sense", "“a wall”"], ["net", "Think", "“turn left”"], ["gear", "Act", "wheels turn"]]),
  "15.1.hard": table(["", "You", "A robot"], [["Multiply 48,211 × 977", cell("Slow", "bad"), cell("Instant", "good")], ["Pick up an egg", cell("Easy", "good"), cell("Crunch", "bad")], ["Walk on ice", cell("Careful", "good"), cell("Slips", "bad")]]),
  "15.2.sensors": {
    kind: "table",
    head: ["Sensor", "Great at", "Struggles with"],
    rows: [["Camera", "Color, signs, lights", "Dark, glare, heavy rain"], ["Radar", "Distance and speed, even in fog", "Fine detail"], ["Lidar", "3D shapes", "Heavy rain, snow, fog"]],
  },
  "15.2.combine": hub(["car", "Sensor fusion"], [["camera", "Camera", "“That's red.”"], ["wave", "Radar", "“It's 40 meters away.”"], ["grid", "Lidar", "“It's shaped like a sign.”"]]),
  "15.3.edge": {
    kind: "tally",
    rows: [
      { label: "Normal streets", icon: "car", n: 16, says: "seen millions of times" },
      { label: "Kangaroo", icon: "question", n: 1, says: "seen almost never", soft: true },
      { label: "Dinosaur costume", icon: "question", n: 1, says: "seen almost never", soft: true },
    ],
  },
  "15.3.testing": flow([["laptop", "Invent weird situations"], ["game", "Try them in a simulator"], ["person", "Drive real roads", "with a safety driver ready"]]),
  "15.4.where": { kind: "scale", from: "Works alone", to: "A person moves it", items: [{ label: "Robot vacuum", at: 4 }, { label: "Warehouse robot", at: 46 }, { label: "Surgery robot", at: 97 }] },
  "15.4.level": {
    kind: "curve",
    x: "How bad a mistake would be",
    y: "How involved a person is",
    lines: [{ label: "People involved", points: [8, 16, 26, 38, 52, 66, 79, 90] }],
  },
  "15.5.blame": hub(["robot", "A robot makes a mistake"], [["gear", "Who built it"], ["magnifier", "Who tested it"], ["building", "Who uses it"], ["doc", "Who made the rules"]]),
  "15.5.learn": flow([["record", "Record what happened"], ["magnifier", "Find the cause"], ["wrench", "Fix every robot"]]),
};
