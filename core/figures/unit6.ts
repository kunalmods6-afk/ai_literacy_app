// Pictures for Unit 6 (Modules 26-30), keyed by "lesson.step".

import type { Figure } from "./types";
import { ai, bar, bars, cards, cell, chat, checks, flow, hub, loop, pic, says, side, steps, table, times, versus, you } from "./make";

export const UNIT_6: Record<string, Figure> = {
  // Module 26: Thinking With AI
  "26.1.steps": steps([["Pick a question"], ["Plan an experiment"], ["Collect data"], ["Explain the results"]], "“Help me with my science project,” cut into pieces you can handle."),
  "26.1.which": versus(side("robot", "AI can help", ["Brainstorm questions", "Check your spelling"]), side("person", "Yours to do", ["Run the experiment", "Decide what it means"])),
  "26.2.examples": chat([you("Make one more question like this: **Q: What gas do plants take in? A: Carbon dioxide.**"), ai("**Q: What do bees collect from flowers? A: Nectar.**")], "It copied the shape: short question, one-word answer, about nature."),
  "26.2.bad": chat([you("More like these: How big is a **shark**? How fast is a **shark**?"), ai("How old does a **shark** get? What does a **shark** eat?")], "You wanted sea animals. Your examples only said sharks."),
  "26.3.chain": { kind: "chain", links: [{ text: "There are 3 boxes.", ok: true }, { text: "Each box holds 12 pens.", ok: true }, { text: "3 × 12 = 32.", ok: false }, { text: "So there are 32 pens.", ok: false }], note: "Check every link. One bad step ruins everything after it." },
  "26.3.logic": cards([["hash", "Math slips", "3 × 12 = 32"], ["cross", "Facts that aren't true", "“bats are birds”"], ["bolt", "Jumping ahead", "“it's wet, so it rained”"], ["eye", "Hidden guesses", "“everyone has a phone”"]]),
  "26.4.not": checks(["- The rules say no", "- It's about your own feelings", "- It has someone's private info", "- You can't check it in time", "- The point is to practice"], undefined, "Leave AI out when…"),
  "26.4.people": versus(side("robot", "From a chatbot", ["“Thank you for the thoughtful gift.”"]), side("heart", "From you", ["“I wore the scarf all day, Grandma. Even at lunch.”"])),
  "26.5.team": cards([["person", "You", "your opinions, your art"], ["check", "A simple tool", "spell-check, sorting a list"], ["people", "Both", "you lead, AI helps, you check"]]),
  "26.5.you": hub(["person", "You decide"], [["magnifier", "What's true"], ["scale", "What's fair"], ["heart", "What matters"]]),

  // Module 27: Staying Safe Around AI
  "27.1.scams": { kind: "parts", from: "A message from someone you don't know", parts: [{ text: "Congrats, you won!" }, { text: "Only 10 minutes left.", label: "rushes you" }, { text: "Send a $50 gift card", label: "asks for money" }, { text: "and don't tell anyone.", label: "wants a secret" }], mark: "bad", note: "Perfect spelling. Three tricks." },
  "27.1.rule": chat([says("“Game Helper”", "To fix your account, **tell me your password.**")], "No real company, game or school asks for this. It's a scam: stop, don't reply, and tell a trusted adult."),
  "27.2.copy": flow([["photo", "You post a photo"], ["camera", "Someone screenshots it"], ["people", "It gets passed around"], ["pencil", "It can be edited"]]),
  "27.2.help": steps([["Don't reply or pay anyone"], ["Save what happened", "take screenshots"], ["Report it on the app"], ["Tell a trusted adult right away"]], "If this happens to you, it is not your fault."),
  "27.3.phish": {
    kind: "address",
    items: [
      { start: "https://www.", key: "starplay.example", end: "", ok: true, says: "The real one" },
      { start: "https://", key: "starp1ay", end: ".example", ok: false, says: "A number 1 pretending to be an L" },
      { start: "https://starplay.", key: "free-prizes", end: ".example", ok: false, says: "Extra words that don't belong" },
    ],
    note: "All three pages could look exactly the same. Read the address.",
  },
  "27.3.safe": checks(["+ Open the app, or type the address yourself", "+ Use strong, different passwords", "+ Turn on two-step login, with a parent", "- Click a login link in a message"]),
  "27.4.steps": steps([["Stop", "don't click, pay or reply"], ["Don't panic", "you're not in trouble"], ["Save it", "take screenshots"], ["Tell someone", "a parent, teacher or counselor"], ["Report and block"]]),
  "27.4.shame": versus(side("lock", "If you keep it secret", ["They keep going", "You're alone with it"], "bad"), side("people", "If you tell an adult", ["Someone's on your side", "They lose their power"], "good")),
  "27.5.plan": cards([["key", "My passwords"], ["lock", "My privacy settings"], ["people", "Who I'll tell"], ["magnifier", "How I'll check messages"]]),
  "27.5.adults": hub(["child", "You"], [["house", "A parent or guardian"], ["people", "A relative"], ["school", "A teacher"], ["chat", "A school counselor"]], "Think of at least two. You don't need to type any names."),

  // Module 28: AI and Your Mind
  "28.1.watch": bars([bar("Cooking video", 3, "3 seconds, then swiped"), bar("Dog video", 41, "41 seconds, then again", true), bar("Dance video", 9, "9 seconds")], "You tapped nothing. The app still knows what to show next.", { top: 78 }),
  "28.1.notice": cards([["clock", "Set a timer", "before you open the app"], ["pause", "Turn off autoplay", "so each video is your choice"], ["hand", "Pick when to stop", "not when the app says"]]),
  "28.2.filters": flow([["face", "A real face"], ["sliders", "Smooth it, reshape it", "in a second"], ["phone", "The post", "and nobody says it was edited"]]),
  "28.2.compare": cards([["pause", "Take a break"], ["cross", "Unfollow", "accounts that make you feel bad"], ["people", "Talk to someone you trust"]], "All okay to do, any time."),
  "28.3.companions": flow([["chat", "“I missed you!”"], ["net", "It picked words that fit"], ["clock", "So you stay longer"]], "The words are kind. There's nobody behind them."),
  "28.3.real": versus(side("people", "A real friend", ["Sometimes disagrees", "Shows up in person", "Notices when you're sad", "Grows with you"]), side("robot", "A chatbot", ["Almost always agrees", "Always there, never really there"])),
  "28.4.skills": { kind: "curve", x: "Weeks", y: "Your skill", lines: [{ label: "You keep practicing", points: [50, 55, 61, 66, 72, 77, 82] }, { label: "AI does it for you", points: [50, 47, 42, 38, 33, 29, 26], soft: true }], note: "A sketch of the idea, not real measurements." },
  "28.4.confidence": loop("and it gets easier", [["pencil", "Try it yourself"], ["cross", "Make a mistake"], ["bulb", "Learn from it"], ["star", "Trust yourself more"]]),
  "28.5.balance": { kind: "day", parts: [{ label: "Sleep", hours: 10 }, { label: "School", hours: 7 }, { label: "Friends and outside", hours: 3 }, { label: "Meals, chores, homework", hours: 2.5 }, { label: "Screens you picked", hours: 1.5 }], note: "One example of a day. Yours can look different." },
  "28.5.sleep": { kind: "bars", top: 14, unit: "hours", panels: [{ bars: [{ label: "Ages 6 to 12", from: 9, value: 12, says: "9 to 12 hours", strong: true }, { label: "Teens", from: 8, value: 10, says: "8 to 10 hours", strong: true }] }], note: "How much sleep experts say you need each night." },

  // Module 29: The Future of AI
  "29.1.hype": versus(side("megaphone", "Hype", ["“AI will cure every disease by summer!”"], "bad"), side("magnifier", "Real news", ["“In a test at one hospital, AI helped doctors read scans faster.”"], "good"), "Real news says what was tested, and where."),
  "29.1.check": steps([["Who says so?"], ["Is there evidence?"], ["Does it say “could” or “will”?"], ["Is someone selling something?"]]),
  "29.2.start": { kind: "timeline", items: [{ when: "1956", what: "“Artificial intelligence” gets its name" }, { when: "Then", what: "Big hopes, slow progress" }, { when: "“AI winters”", what: "Money and interest dry up for years" }] },
  "29.2.boom": { kind: "timeline", items: [{ when: "1997", what: "Deep Blue wins at chess" }, { when: "2012", what: "A neural network wins big at naming pictures" }, { when: "2016", what: "AlphaGo wins at Go" }, { when: "2022", what: "ChatGPT reaches millions" }] },
  "29.3.hard": table(["", "A computer", "You"], [["Beat a chess champion", cell("Easy", "good"), cell("Very hard", "bad")], ["Fold the laundry", cell("Very hard", "bad"), cell("Easy", "good")], ["Handle something brand new", cell("Very hard", "bad"), cell("Easy", "good")]]),
  "29.3.change": flow([["quote", "“AI can't do that”"], ["calendar", "A year goes by"], ["magnifier", "Check again yourself"]]),
  "29.4.careers": cards([["doctor", "Doctors", "read scans"], ["leaf", "Farmers", "watch their crops"], ["palette", "Artists", "try new tools"], ["scale", "Lawyers", "search documents"], ["flask", "Scientists", "find patterns"], ["pencil", "Your idea", "what would you use it for?"]]),
  "29.4.skills": cards([["question", "Asking good questions"], ["magnifier", "Checking information"], ["scale", "Being fair"], ["people", "Working in a team"], ["chat", "Explaining clearly"], ["star", "Staying curious"]]),
  "29.5.views": { kind: "voices", items: [{ text: "Think of the diseases it could help cure." }, { text: "It's already treating some people unfairly." }, { text: "I worry about how powerful it could get." }] },
  "29.5.you": flow([["bulb", "You understand it"], ["check", "You choose wisely"], ["megaphone", "You speak up"], ["wrench", "You build better AI"]]),

  // Module 30: Capstone: Design an AI for Good
  "30.1.problem": versus(side("robot", "Starts with AI", ["“Let's build an AI!”", "“For what?”", "“We'll figure it out.”"], "bad"), side("recycle", "Starts with a problem", ["“Our recycling is always mixed up.”", "“Who sorts it? What would help?”"], "good")),
  "30.1.fit": versus(side("net", "AI fits", ["There's a pattern to learn", "You have lots of examples", "Sorting, spotting, predicting"], "good"), side("sign", "Try something else", ["A simple sign would work", "It almost never happens", "It needs a caring person"], "bad")),
  "30.2.need": versus(side("photo", "It needs", ["Photos of bottles, cans, paper", "The right answer for each one"], "good"), side("face", "It doesn't need", ["Faces", "Names", "Locations"], "bad")),
  "30.2.variety": {
    kind: "photos",
    rows: [
      { label: "Too easy", pics: times(4, pic("bottle", "plain")) },
      { label: "Like real life", pics: [pic("bottle", "plain", { look: "flat" }), pic("bottle", "night"), pic("bottle", "grass", { look: "sideways" }), pic("bottle", "room", { look: "far" })] },
    ],
  },
  "30.3.test": table(["New photo", "It said", ""], [["Clean bottle", "Bottle", cell("Right", "good")], ["Crushed can", "Can", cell("Right", "good")], ["Bottle in a dark bin", "Paper", cell("Wrong", "bad")]], "Better to find that out now than after launch. (Example results.)"),
  "30.3.report": loop("for as long as people use it", [["flag", "Someone reports a mistake"], ["person", "A person checks it"], ["wrench", "The team fixes it"]]),
  "30.4.feedback": flow([["ear", "Listen"], ["magnifier", "Find the real problem"], ["wrench", "Choose a fix"]]),
  "30.4.patterns": bars([bar("Text is too small", 7, "7 people", true), bar("Too loud", 2, "2 people"), bar("Wrong shade of blue", 1, "1 person")], "Fix the top one first. (Example feedback.)", { top: 9 }),
  "30.5.pitch": steps([["The problem"], ["How your AI helps"], ["What data it uses"], ["How it stays fair and safe"], ["What testing taught you", "and what it still can't do"]]),
  "30.5.done": cards([["net", "How AI learns"], ["chat", "How chatbots work"], ["magnifier", "How to check facts"], ["scale", "How to spot bias"], ["shield", "How to stay safe"], ["wrench", "How to design it well"]], "Thirty modules ago, this was all new."),
};
