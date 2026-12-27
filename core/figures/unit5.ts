// Pictures for Unit 5 (Modules 21-25), keyed by "lesson.step".

import type { Figure } from "./types";
import { ai, bar, bars, cards, cell, chat, checks, flow, hub, loop, pic, scene, side, steps, table, versus, you } from "./make";

export const UNIT_5: Record<string, Figure> = {
  // Module 21: AI for Learning and Schoolwork
  "21.1.gym": versus(side("dumbbell", "You lift", ["The weight goes up", "You get stronger"], "good"), side("robot", "The robot lifts", ["The weight goes up", "You stay the same"], "bad")),
  "21.1.struggle": {
    kind: "curve",
    x: "Minutes you've been stuck",
    y: "How much you're learning",
    lines: [{ label: "Learning", points: [12, 34, 58, 76, 86, 84, 70, 52, 38, 28] }],
    spot: { at: 4, label: "Being stuck is working" },
    note: "Stuck for a while is good. Stuck for ages means it's time for a hint. (A sketch, not real data.)",
  },
  "21.2.hint": chat([you("3x + 5 = 20. **Don't tell me the answer. Give me a hint.**"), ai("What could you do to both sides to get rid of the 5?")]),
  "21.2.check": chat([you("I solved it myself. **Can you check my steps?** 6 × 12 = 72, then 72 ÷ 8 = 8."), ai("The first step is right. **Look at 72 ÷ 8 again.**")]),
  "21.3.wrong": chat([you("What's 2 + 3 × 4?"), ai("Go left to right. 2 + 3 = 5, and **5 × 4 = 20**. So the answer is 20!")], "Clear, friendly and wrong. You multiply first, so it's 14."),
  "21.3.how": cards([["pencil", "Redo the math", "on paper, step by step"], ["book", "Open your textbook", "do the facts match?"], ["person", "Ask your teacher", "if something feels off"]]),
  "21.4.honest": { kind: "document", title: "Why bees matter", lines: [{ text: "" }, { text: "" }, { text: "" }, { text: "I used an AI chatbot to brainstorm topics and check my grammar.", note: "one honest line" }] },
  "21.4.detectors": flow([["pencil", "You write it yourself"], ["scan", "A detector says “AI”", "they make mistakes"], ["folder", "Your drafts show the truth", "so keep them"]]),
  "21.5.memory": {
    kind: "curve",
    x: "Days",
    y: "How much you remember",
    lines: [{ label: "You practiced", points: [90, 80, 88, 82, 90, 86, 92, 90] }, { label: "You looked it up", points: [88, 56, 40, 30, 24, 20, 17, 15], soft: true }],
    note: "A sketch of the idea, not real measurements.",
  },
  "21.5.check": versus(side("bulb", "Knows some history", ["“Wait, that date can't be right.”"], "good"), side("question", "Never learned it", ["“Looks fine to me!”"], "bad"), "The AI told them both that people first landed on the Moon in 1996. It was 1969."),

  // Module 22: AI in Health
  "22.1.scans": scene("scan", "The AI points. The doctor looks closer and decides."),
  "22.1.limits": { kind: "tally", rows: [{ label: "Lighter skin", icon: "photo", n: 15 }, { label: "Darker skin", icon: "photo", n: 2 }], note: "Skin photos one AI trained on, as an example. Doctors have to check for gaps like this." },
  "22.2.private": cards([["doc", "Medical records"], ["shoe", "Steps"], ["heart", "Heart rate"], ["moon", "Sleep"]], "All of these are health data, even the ones from a watch."),
  "22.2.who": versus(side("heart", "Okay to know", ["You", "Your family", "Your doctors"], "good"), side("lock", "Keep it from", ["Strangers online", "Quiz apps", "Chatbots"], "bad")),
  "22.3.protein": scene("protein", "Months or years in a lab, or a quick prediction to test."),
  "22.3.nobel": flow([["net", "AI predicts a shape"], ["flask", "Scientists test it"], ["check", "Then they can trust it"]]),
  "22.4.loop": flow([["scan", "AI flags something"], ["doctor", "The doctor checks", "asks you questions too"], ["person", "The doctor decides"]]),
  "22.4.overtrust": versus(side("magnifier", "Still thinking", ["“Yes, I see it.”", "“No, that's a shadow.”"], "good"), side("hand", "Just clicking", ["“Agree.”", "“Agree.” “Agree.”"], "bad")),
  "22.5.chatbot": versus(side("chat", "A chatbot can", ["Explain what vitamins do"], "good"), side("doctor", "Only a person can", ["Know you", "Look at what hurts", "Tell you what to do about it"])),
  "22.5.emergency": steps([["Get an adult right away"], ["Call emergency services", "911 in the U.S."], ["Don't stop to ask a chatbot"]]),

  // Module 23: AI in Games and Entertainment
  "23.1.npc": { kind: "tree", root: { ask: "Is the guard's health low?", yes: { label: "Run away", icon: "shoe" }, no: { ask: "Is the player close?", yes: { label: "Chase", icon: "bolt" }, no: { label: "Keep walking", icon: "person" } } }, note: "A designer wrote every one of these rules. Nothing was learned." },
  "23.1.learning": cards([["dial", "Set the difficulty", "just hard enough for you"], ["shield", "Catch cheaters"], ["flask", "Test new levels"], ["robot", "Characters that adapt"]]),
  "23.2.cf": {
    kind: "table",
    head: ["", "Space Cats", "Bake Battle", "Deep Sea"],
    rows: [["You", cell("Liked", "good"), cell("Liked", "good"), "?"], ["Viewer 2", cell("Liked", "good"), cell("Liked", "good"), cell("Liked", "good")], ["Viewer 3", "", cell("Liked", "good"), ""]],
    note: "Viewer 2 likes what you like. So the app suggests Deep Sea.",
  },
  // Shown in the activity, not in a reading step.
  "23.2.tastes": table(["", "Space Pals", "Robot Rumble", "Dragon Bakery"], [["You", cell("Liked", "good"), cell("Liked", "good"), "?"], ["Ava", cell("Liked", "good"), cell("Liked", "good"), cell("Liked", "good")], ["Ben", cell("Didn't", "bad"), cell("Didn't", "bad"), cell("Liked", "good")]]),
  "23.2.cold": bars([bar("Space Cats", 90, "9,000 likes"), bar("Bake Battle", 64, "6,400 likes"), bar("Brand-new show", 0, "0 likes", true)], "No likes yet, so nobody “like you” has liked it. (Example shows.)", { top: 100 }),
  "23.3.procgen": scene("worlds", "Same rules, different seeds."),
  "23.3.ai": versus(side("dice", "Rules plus randomness", ["A person writes the rules", "A seed picks the details", "Nothing is learned"]), side("net", "Machine learning", ["Studies thousands of levels", "Finds the pattern itself"])),
  "23.4.tricks": cards([["flame", "Streaks", "don't break it!"], ["scroll", "Endless scrolling", "there's no last page"], ["clock", "Limited-time offers", "hurry!"], ["gift", "Surprise rewards", "maybe this time…"]]),
  "23.4.control": checks(["+ Set a time limit before you start", "+ Turn off notifications", "+ Skip a day on purpose", "- Play because a streak says so"]),
  "23.5.fun": { kind: "curve", x: "How hard the game is", y: "How fun it is", lines: [{ label: "Fun", points: [14, 30, 52, 74, 90, 92, 76, 48, 24, 10] }], spot: { at: 5, label: "Hard, but you can win" }, note: "A sketch of the idea, not real data." },
  "23.5.fair": versus(side("game", "Plays fair", ["Sees only what you see", "Follows the same rules"], "good"), side("eye", "Cheats in secret", ["Sees through walls", "Never tells you"], "bad")),

  // Module 24: AI in Science and Nature
  "24.1.traps": {
    kind: "photos",
    rows: [
      { label: "One night from one camera", pics: [pic(null, "grass", { tag: "empty" }), pic(null, "night", { tag: "empty" }), pic("bird", "grass", { tag: "bird" }), pic(null, "grass", { tag: "empty" })] },
      { label: "", pics: [pic(null, "night", { tag: "empty" }), pic("wolf", "night", { tag: "wolf" }), pic(null, "night", { tag: "empty" }), pic(null, "grass", { tag: "empty" })] },
    ],
    note: "The AI writes the tags. Scientists open only the photos with animals.",
  },
  "24.1.volunteers": flow([["people", "Volunteers label photos"], ["net", "AI learns from them"], ["magnifier", "Scientists check the odd ones"]]),
  "24.2.sound": scene("calls", "Every kind of call has its own shape."),
  "24.2.why": cards([["bird", "Birds", "hidden in thick forest"], ["fish", "Whales", "deep underwater"], ["axe", "Chainsaws", "a sign of illegal logging"]]),
  "24.3.forecast": versus(side("calculator", "The physics way", ["Equations for air and heat", "Hours on a supercomputer"]), side("net", "The AI way", ["Patterns from decades of weather", "Much faster"]), "Weather services often run both and compare."),
  "24.3.trust": { kind: "tally", rows: [{ label: "It rains", icon: "drop", n: 7 }, { label: "It stays dry", icon: "sun", n: 3, soft: true }], note: "“70% chance of rain” means: on 10 days like this one, it rains on about 7." },
  "24.4.transit": scene("transit", "The planet blocks a little light, so the line dips."),
  "24.4.ai": scene("planets", "The star Kepler-90 and its eight planets. AI found the marked one."),
  "24.5.test": flow([["net", "AI suggests"], ["flask", "Scientists test it"], ["people", "Other scientists check"], ["star", "Now it's a discovery"]]),
  "24.5.peer": { kind: "tree", root: { ask: "Another team repeats it. Same result?", yes: { label: "Trust it more", icon: "thumbup" }, no: { label: "Go find the mistake", icon: "magnifier" } } },

  // Module 25: AI That Helps People
  "25.1.describe": flow([["photo", "A picture online"], ["doc", "Alt text", "“Two kids planting a tree”"], ["speaker", "Read out loud"]]),
  "25.1.matters": versus(side("sign", "Misses the point", ["“A blue sign on a fence.”"], "bad"), side("sign", "Says what matters", ["“A sign that says: Pool closed today.”"], "good"), "Two descriptions of the same photo."),
  "25.2.tools": cards([["doc", "Live captions", "for people who are Deaf or hard of hearing"], ["mic", "Voice typing", "for people who find typing hard"], ["speaker", "Text-to-speech", "for people who can't speak, or have dyslexia"]]),
  "25.2.curb": hub(["ramp", "A ramp at the corner"], [["wheelchair", "Wheelchair users"], ["stroller", "Strollers"], ["bike", "Bikes"], ["suitcase", "Suitcases"]], "Made for some people. Better for everyone."),
  "25.3.translate": flow([["chat", "“Break a leg!”"], ["globe", "Word for word", "“Hurt your leg!”"], ["star", "What it means", "“Good luck!”"]]),
  "25.3.important": { kind: "parts", from: "On a pill bottle", parts: [{ text: "Take" }, { text: "once", label: "means 11 in Spanish" }, { text: "a day." }], note: "One word left untranslated could be dangerous. That's why a person should check." },
  "25.4.with": versus(side("gear", "Just for them", ["The team guesses", "Looks great, doesn't work in real life"], "bad"), side("people", "With them", ["Users help from day one", "Works where it matters"], "good")),
  "25.4.listen": loop("until it really works", [["ear", "Listen"], ["wrench", "Change it"], ["people", "Let them try again"]]),
  "25.5.need": steps([["A real need"], ["The people who have it", "they're on the team"], ["Their privacy"], ["A backup", "for when the AI fails"]]),
  "25.5.backup": table(["If this fails", "There's still"], [["The captioning app", "A person who captions"], ["The talking map", "A regular map"], ["Voice control", "Buttons"]]),
};
