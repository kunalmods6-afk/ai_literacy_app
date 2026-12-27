// Pictures for Unit 1 (Modules 1-5), keyed by "lesson.step".

import type { Figure } from "./types";
import { ai, bar, bars, cards, cell, chat, flow, hub, loop, pic, says, scene, side, steps, times, versus, you } from "./make";

export const UNIT_1: Record<string, Figure> = {
  // Lesson 1.1
  "what-is-ai.meet-ai": flow([["photo", "Examples", "lots of them"], ["net", "Finds the pattern", "nobody writes it"], ["tag", "Makes a guess", "about something new"]]),
  "what-is-ai.rules-vs-learning": versus(
    side("doc", "Normal program", ["A person writes every step", "Press 30, get 30 seconds", "Same thing every time"]),
    side("net", "AI", ["It looks at examples", "It finds the pattern itself", "Then it guesses"]),
  ),
  "what-is-ai.data": cards([
    ["mail", "Spam filter", "emails marked as spam"],
    ["music", "Music app", "songs you skip or replay"],
    ["photo", "Photo app", "photos named “cat” or “dog”"],
    ["mic", "Voice assistant", "hours of recorded speech"],
  ]),
  "what-is-ai.guesses": bars([bar("Dog", 81, "81%", true), bar("Wolf", 17, "17%"), bar("Cat", 2, "2%")], "A photo app looks at a picture of a husky.", { top: 100 }),
  "what-is-ai.four-jobs": cards([
    ["eye", "Recognize", "faces, voices, handwriting"],
    ["thumbup", "Recommend", "songs, things to buy"],
    ["chart", "Predict", "traffic, weather, your next word"],
    ["pencil", "Create", "chatbot answers, images, music"],
  ]),
  "what-is-ai.not-magic": versus(
    side("robot", "What it seems like", ["It gets your jokes", "It cares about you", "It knows things"]),
    side("net", "What's going on", ["It read lots of jokes", "It learned kind words", "It guesses what fits"]),
  ),

  // Lesson 1.2
  "ai-in-real-world.apps-you-use": cards([
    ["map", "Maps", "learn from traffic to find the fastest route"],
    ["mail", "Spam filters", "learn from emails people reported"],
    ["photo", "Photo apps", "learn to spot faces, pets and places"],
    ["cart", "Shopping apps", "learn from what people buy together"],
  ]),
  "ai-in-real-world.why-companies": flow([["mail", "Billions of emails", "every single day"], ["net", "AI sorts them", "in a split second"], ["folder", "Inbox or spam", "right most of the time"]]),
  "ai-in-real-world.studying": versus(
    side("bulb", "It helps you learn", ["“Explain this in simpler words”", "“Quiz me on my notes”"], "good"),
    side("pencil", "It skips the learning", ["“Write my essay”", "“Do these 10 problems”"], "bad"),
  ),
  "ai-in-real-world.creating": cards([
    ["laptop", "Apps and games", "you describe it, AI writes the code"],
    ["mail", "Emails", "like a polite note to a coach"],
    ["bulb", "Ideas", "for stories, art or science projects"],
    ["music", "Creative projects", "music, drawings and videos"],
  ]),

  // Lesson 1.3
  "pros-vs-cons.good-at": cards([
    ["bolt", "Speed", "checks millions of things in seconds"],
    ["clock", "Never gets tired", "same task, all day and night"],
    ["magnifier", "Spotting patterns", "like a tiny change in a scan"],
    ["globe", "Translating", "dozens of languages in an instant"],
  ]),
  "pros-vs-cons.can-be-wrong": chat(
    [you("Who invented the paper clip dispenser?"), ai("It was **Dr. Harlan Pim** in **1923**, as he wrote in **“My Life in Clips.”**")],
    "We made this example up. It sounds sure, but that person and that book don't exist.",
  ),
  "pros-vs-cons.can-be-biased": {
    kind: "tally",
    rows: [
      { label: "Lighter skin", icon: "face", n: 14, says: "fewer mistakes", mark: "good" },
      { label: "Darker skin", icon: "face", n: 3, says: "more mistakes", mark: "bad" },
    ],
    note: "Photos it learned from, as an example. The less it saw, the worse it guesses.",
  },
  "pros-vs-cons.privacy": flow([["chat", "You type something"], ["server", "The company may save it"], ["net", "It may train the next AI"]]),
  "pros-vs-cons.over-relying": flow([["bolt", "AI does the fast work"], ["magnifier", "A person checks it"], ["flag", "A person decides"]]),

  // Lesson 1.4
  "coding-vs-ai.two-ways": versus(
    side("doc", "Write the rules", ["IF the email says", "“FREE MONEY”", "THEN move it to spam"]),
    side("net", "Give it examples", ["1,000 spam emails", "1,000 normal emails", "It finds the pattern"]),
  ),
  "coding-vs-ai.rules-break": {
    kind: "table",
    head: ["Your rule: “free” means spam", "So it goes to"],
    rows: [
      ["“Claim your FREE prize!”", cell("Spam", "good")],
      ["Coach: “free throw practice”", cell("Spam", "bad", "oops")],
      ["“You w0n a pr1ze!!!”", cell("Inbox", "bad", "oops")],
    ],
  },
  "coding-vs-ai.training": steps([
    ["Collect examples with answers", "photos marked “cat” or “dog”"],
    ["Guess, check, adjust", "thousands of times"],
    ["Test it on new examples", "photos it has never seen"],
  ]),
  "coding-vs-ai.more-examples": {
    kind: "photos",
    rows: [
      { label: "More of the same", pics: times(4, pic("dog", "grass")) },
      { label: "More kinds", pics: [pic("dog", "grass"), pic("dog", "snow", { look: "far" }), pic("dog", "room", { look: "sideways" }), pic("dog", "night")] },
    ],
    note: "The second set teaches it much more, with the same number of photos.",
  },

  // Module 2: How AI Sees and Hears
  "2.1.pixels": scene("zoom", "Zoom in on any photo and you find squares, each with one color."),
  "2.1.numbers": { kind: "mix", pixels: [{ rgb: [255, 200, 0], name: "Golden yellow" }, { rgb: [40, 160, 120], name: "Sea green" }, { rgb: [150, 80, 220], name: "Purple" }], note: "Three pixels. Each color is a mix of three numbers." },
  "2.1.ai-sees": scene("numbers"),
  "2.2.features": flow([["edges", "Edges", "early layers"], ["shapes", "Shapes", "later layers"], ["cat", "“Cat”", "last layers"]]),
  "2.2.confidence": bars([bar("Dog", 98, "98%", true), bar("Wolf", 1, "1%"), bar("Cat", 1, "1%")], "An image AI's top guesses for one photo.", { top: 100 }),
  "2.2.fooled": {
    kind: "photos",
    rows: [
      { label: "The wolf photos it trained on", pics: [pic("wolf", "snow"), pic("wolf", "snow"), pic("wolf", "snow"), pic("wolf", "snow")] },
      { label: "Then a husky walks by", pics: [pic("dog", "snow", { tag: "“Wolf!”", mark: "bad", tint: "gray" })], says: "It learned the snow, not the animal." },
    ],
  },
  "2.3.sound": scene("sound", "Every dot is one measurement. A recording is thousands of these each second."),
  "2.3.guesses": { kind: "gap", before: "They left", after: "coats at school.", panels: [{ options: [["their", 95], ["there", 3], ["they're", 2]] }], note: "All three sound the same. The words around the gap decide. (Example numbers.)" },
  "2.3.fair": {
    kind: "tally",
    rows: [
      { label: "Accent A", icon: "person", n: 14, says: "few mistakes", mark: "good" },
      { label: "Accent B", icon: "person", n: 2, says: "many mistakes", mark: "bad" },
    ],
    note: "Voices in the training recordings, as an example.",
  },
  "2.4.sentiment": {
    kind: "words",
    rows: [
      { words: ["What", "a", "fun", "and", "amazing", "day"], under: ["", "", "+1", "", "+1", ""], focus: [2, 4], says: "+2, so happy" },
      { words: ["I", "hate", "this", "boring", "line"], under: ["", "−1", "", "−1", ""], focus: [1, 3], says: "−2, so unhappy" },
    ],
  },
  "2.4.tricks": {
    kind: "words",
    rows: [
      { words: ["Oh", "great,", "another", "test"], under: ["", "+1", "", ""], focus: [1], says: "The counter says: happy", mark: "bad" },
      { words: ["Oh", "great,", "another", "test"], says: "What it means: not happy at all", mark: "good" },
    ],
  },
  "2.5.stakes": { kind: "scale", from: "No big deal", to: "Someone gets hurt", items: [{ label: "Calls your lunch a hat", at: 6 }, { label: "Door won't open for you", at: 50 }, { label: "Car doesn't see a person", at: 96 }] },
  "2.5.everyone": cards([["face", "Every skin tone"], ["mic", "Many accents and voices"], ["wheelchair", "People with disabilities"], ["key", "A backup", "like a key code"]], "What good builders check before they release it."),

  // Module 3: How Chatbots Work
  "3.1.autocomplete": loop("one word at a time, until it's done", [["words", "Read the words so far"], ["dice", "Guess a likely next word"], ["pencil", "Add it to the end"]]),
  "3.1.chances": { kind: "gap", before: "The dog chased the", panels: [{ options: [["ball", 62], ["cat", 25], ["mail", 12], ["moon", 1]] }], note: "Example numbers. It usually picks a likely word, but not always the top one." },
  "3.1.understand": versus(side("chat", "What it's good at", ["Smooth sentences", "A confident voice", "Words that fit"], "good"), side("magnifier", "What it didn't do", ["Look it up", "Check if it's true"], "bad")),
  "3.2.data": flow([["books", "Reads a mountain of text"], ["net", "Learns which words fit"], ["thumbup", "People rate its answers"], ["chat", "More helpful, more polite"]]),
  "3.2.cutoff": { kind: "span", at: 66, before: "What it learned from", after: "What it never saw", mark: "Training stops", end: "Today" },
  "3.3.hallucinate": chat(
    [you("What's a good book about volcanoes?"), ai("Try **“Lava Clocks” by Dr. Mira Tollenquist**. It won **the Global Magma Prize in 2014**.")],
    "We made this example up. It sounds real, but the book, the author and the prize don't exist.",
  ),
  "3.3.check": cards([["hash", "Numbers"], ["calendar", "Dates"], ["quote", "Quotes"], ["person", "Names"], ["book", "Books"], ["link", "Links"]], "Check these first. They're the parts most often made up."),
  "3.4.vague": {
    kind: "parts",
    parts: [{ text: "Explain in 3 bullet points", label: "how you want it" }, { text: "why Mars looks red,", label: "what you want" }, { text: "for a 7th grader.", label: "useful detail" }],
  },
  "3.4.privacy": versus(side("doc", "About the task", ["The topic", "Your grade level", "How long it should be"], "good"), side("id", "About you", ["Full name or school", "Address or passwords", "Photos of yourself"], "bad")),
  "3.5.friendly": versus(side("robot", "A chatbot might say", ["“Great idea!”", "“You're so right!”", "“I totally agree!”"]), side("people", "A real friend might say", ["“Great idea!”", "“Hmm, are you sure?”", "“You should say sorry.”"])),
  "3.5.share": flow([["chat", "You type it"], ["server", "It may be saved", "for a long time"], ["net", "It may train their AI"]]),

  // Module 4: Truth, Trust, and AI
  "4.1.look": versus(side("photo", "“It looks real”", ["AI can make that too", "So it proves nothing"]), side("photo", "“It looks a bit off”", ["Real photos can too", "So it proves nothing"])),
  "4.1.source": { kind: "post", name: "StormFacts4U", about: "New account · 2 posts", text: "GIANT WAVE hits the beach today!!", icon: "ocean", asks: ["Who is this account?", "Do trusted news sites show it?", "Where did the photo first appear?"] },
  "4.2.pause": flow([["bolt", "A big feeling", "shocked, angry, excited"], ["pause", "Pause"], ["magnifier", "Check it"], ["share", "Then decide"]]),
  "4.2.steps": steps([["Who posted it?", "click the account"], ["What do others say?", "search for the claim"], ["Where did it come from?", "look for the original"]]),
  "4.3.recommend": loop("over and over", [["play", "You watch"], ["eye", "The app notices"], ["chart", "It guesses what you'd like"], ["phone", "It shows you more"]]),
  "4.3.bubble": {
    kind: "feed",
    days: [
      { when: "Monday", icons: ["music", "dog", "game", "palette", "book", "fish"] },
      { when: "Wednesday", icons: ["game", "music", "game", "game", "dog", "game"] },
      { when: "Friday", icons: ["game", "game", "game", "game", "game", "game"] },
    ],
    note: "Watch a few gaming videos, and by Friday that's all there is.",
  },
  "4.4.clone": flow([["film", "A video online"], ["wave", "AI copies the voice"], ["phone", "A fake call"], ["money", "“Send money now!”"]]),
  "4.4.codeword": chat([says("Caller", "It's me! I'm in trouble. I need help fast!"), you("What's our code word?"), says("Caller", "Uh… there's no time for that!")], "Hang up. Call them back on the number you already have."),
  "4.5.people": hub(["robot", "An AI"], [["gear", "People who build it"], ["laptop", "People who use it"], ["people", "People affected by it"]]),
  "4.5.voice": loop("and it keeps getting better", [["net", "The AI is used"], ["megaphone", "Affected people speak up"], ["wrench", "The builders fix it"]]),

  // Module 5: AI and Your Future
  "5.1.trail": hub(["phone", "One day of apps"], [["pin", "Where you are"], ["hand", "What you tap"], ["clock", "How long you look"], ["chat", "Who you talk to"]]),
  "5.1.settings": { kind: "ask", app: "Maps", icon: "map", title: "Allow Maps to use your location?", options: [{ text: "Only while using the app", best: true }, { text: "Always" }, { text: "Never" }], note: "A map needs to know where you are. It doesn't need to know all day." },
  "5.2.audit": {
    kind: "table",
    head: ["", "Student 1", "Student 2"],
    rows: [
      ["Grades", "B+", "B+"],
      ["Loves", "Robotics", "Robotics"],
      ["Neighborhood", "Hillside", "Riverside"],
      ["The AI says", cell("Accepted", "good"), cell("Rejected", "bad")],
    ],
    note: "Only one thing changed, and it shouldn't matter. That's a red flag.",
  },
  "5.2.why": flow([["doc", "Unfair choices in the past"], ["net", "AI learns the pattern"], ["doc", "Unfair choices again"]]),
  "5.3.tasks": {
    kind: "table",
    head: ["Part of a nurse's day", "Best done by"],
    rows: [["Sorting patient charts", "AI can help"], ["Spotting a pattern in readings", "AI can help"], ["Calming a worried patient", "A person"], ["Deciding fast in an emergency", "A person"]],
  },
  "5.3.new": cards([["scale", "Test it", "is it fair to everyone?"], ["pencil", "Design it", "how should it work?"], ["tag", "Label data", "what's in each picture?"], ["building", "Make the rules", "what's allowed?"]]),
  "5.4.skills": versus(side("robot", "AI brings", ["Speed", "Patterns", "Huge amounts of data"]), side("person", "People bring", ["Real care", "Life experience", "Responsibility"])),
  "5.4.together": flow([["robot", "AI does the fast, repeated part"], ["magnifier", "You check it"], ["flag", "You decide what matters"]]),
  "5.5.plan": steps(["What problem does it solve?", "What data does it need, and not need?", "Who could be harmed?", "Who checks its decisions?"]),
  "5.5.less": versus(side("folder", "Takes everything", ["Name and birthday", "Location and contacts", "More to leak"], "bad"), side("photo", "Takes what it needs", ["One photo of the item", "Deleted after the answer", "Less to leak"], "good")),
};
