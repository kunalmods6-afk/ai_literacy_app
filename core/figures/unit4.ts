// Pictures for Unit 4 (Modules 16-20), keyed by "lesson.step".

import type { Figure } from "./types";
import { bar, bars, cards, checks, flow, hub, loop, scene, side, steps, table, versus } from "./make";

export const UNIT_4: Record<string, Figure> = {
  // Module 16: Bias and Fairness, Deeper
  "16.1.sources": flow([["folder", "Data", "someone is missing"], ["tag", "Labels", "people's assumptions"], ["pencil", "Design", "an unfair goal"], ["hand", "Use", "the wrong job for it"]], "Bias can get in at any of these four places."),
  "16.1.history": versus(side("laptop", "How it sounds", ["“The computer decided.”", "“It's just math.”"]), side("doc", "Where it came from", ["Years of people's choices", "The unfair ones too"])),
  "16.2.kinds": cards([["table", "Same rules", "everyone takes the same test"], ["chart", "Equal results", "each group gets picked at similar rates"], ["target", "Equal mistakes", "it's just as accurate for every group"]], "All three sound fair. You often can't have all of them at once."),
  "16.2.equity": scene("ramp"),
  "16.3.real": cards([["doc", "Hiring tools"], ["face", "Face analysis"], ["heart", "Health care"], ["mic", "Speech recognition"]], "Researchers and reporters found bias in all four."),
  "16.3.proxy": versus(side("heart", "What they wanted to know", ["How sick is this person?"]), side("money", "What the AI measured", ["How much was spent on their care?"]), "Not the same thing. Some people are very sick and still get less care."),
  "16.4.fixes": cards([["photo", "Better data", "add who was missing"], ["pencil", "Better design", "drop unfair features"], ["person", "Human checks", "for big decisions"], ["magnifier", "Keep testing", "even after launch"]]),
  "16.4.never": { kind: "tree", root: { ask: "Can a fix make it safe and fair?", yes: { label: "Fix it, then keep testing", icon: "wrench" }, no: { label: "Don't build it", icon: "stop" } } },
  "16.5.access": versus(side("speaker", "Lets people in", ["Captions", "Screen readers", "Picture descriptions"], "good"), side("lock", "Leaves people out", ["Voice is the only way in", "Face unlock that fails for some faces"], "bad")),
  "16.5.devices": versus(side("phone", "New phone, fast internet", ["Opens in a second", "Everything works"], "good"), side("oldphone", "Old phone, slow internet", ["Loading… loading…", "Never opens"], "bad"), "Same app. Test it on both."),

  // Module 17: Privacy and Surveillance
  "17.1.perms": table(["App", "Needs it to work", "Doesn't need"], [["Map", "Location", "Contacts"], ["Photo editor", "Photos", "Location"], ["Voice recorder", "Microphone", "Photos"]]),
  "17.1.choices": { kind: "ask", app: "Bus Times", icon: "pin", title: "Allow Bus Times to use your location?", options: [{ text: "Always" }, { text: "Only while using the app", best: true }, { text: "Ask every time" }, { text: "Don't allow" }], note: "You can change your answer later in your phone's settings." },
  "17.2.two": scene("faces"),
  "17.2.risk": versus(side("key", "A leaked password", ["Make a new one", "Fixed in a minute"]), side("face", "A leaked face scan", ["You can't get a new face", "It works from far away, without asking"])),
  "17.3.reveal": scene("places", "No names needed. The dots tell the story."),
  "17.3.posting": { kind: "post", name: "you", about: "Anyone can see this", text: "At the park right now!", icon: "tree", asks: ["Tells strangers where you are", "The photo may carry its exact location", "Safer: post it later, just to people you know"] },
  "17.4.policy": {
    kind: "document",
    title: "Privacy policy",
    lines: [{ text: "We collect your photos and location", note: "what data" }, { text: "We share data with our partners", note: "who gets it" }, { text: "We may use your content to improve our AI", note: "AI training" }, { text: "We keep your data for 5 years", note: "how long" }, { text: "To delete your data, go to Settings", note: "your way out" }],
    note: "Pages of small print, but these are the lines to hunt for.",
  },
  "17.4.kids": flow([["child", "You're under 13"], ["person", "A parent says yes"], ["doc", "Then it can collect your info"]], "That's the order U.S. law asks for."),
  "17.5.rights": cards([["magnifier", "See it", "ask what a company knows about you"], ["trash", "Delete it", "ask them to erase it"], ["people", "Parents too", "they can do this for kids under 13"]]),
  "17.5.ask": steps([["Get a parent or guardian", "you don't have to do it alone"], ["Look in the settings", "for “delete account” or “delete my data”"], ["Can't find it?", "write to the company together"]]),

  // Module 18: AI and Creativity
  "18.1.debate": { kind: "voices", items: [{ text: "It made something new that people love. That's creative." }, { text: "Creativity needs feelings and a life to draw from." }] },
  "18.1.human": versus(side("robot", "AI brings", ["Speed", "Endless versions"]), side("person", "You bring", ["Something to say", "Things that really happened to you", "Caring who it's for"])),
  "18.2.partner": loop("you stay in charge", [["bulb", "You have an idea"], ["robot", "AI suggests some ways"], ["pencil", "You choose and change"]]),
  "18.2.voice": versus(side("robot", "Smooth and safe", ["“It was a beautiful day and we had a great time at the beach.”"]), side("person", "Only you", ["“A seagull stole my brother's taco and he chased it for a mile.”"])),
  "18.3.copyright": versus(side("robot", "AI made all of it", ["You typed one line", "Usually no copyright"]), side("pencil", "You made part of it", ["You wrote the story", "Your part can be protected"]), "In the U.S."),
  "18.3.changing": cards([["globe", "Different in every country"], ["scale", "Courts are still deciding"], ["calendar", "Could change next year"]]),
  "18.4.label": { kind: "scale", from: "No label needed", to: "Label it", items: [{ label: "Brighter photo", at: 4 }, { label: "Ad with a fake person", at: 50 }, { label: "News photo", at: 98 }] },
  "18.4.low": { kind: "tree", root: { ask: "Did AI change what people would believe, or how they'd judge your work?", yes: { label: "Label it", icon: "tag" }, no: { label: "No label needed", icon: "check" } } },
  "18.5.plan": steps([["Choose your idea", "this part is all you"], ["Give AI small jobs", "not the whole project"], ["Make the big choices"], ["Check the rules"], ["Say how you used AI"]]),
  "18.5.respect": checks(["+ A dragon made of autumn leaves", "+ A city floating on jellyfish", "- A copy of a living artist's style", "- A classmate's face or voice"], undefined, "What to ask an AI for"),

  // Module 19: AI and the Planet
  "19.1.datacenter": scene("house120", "Training one large AI model used about as much electricity as 120 U.S. homes use in a year, by one well-known estimate."),
  "19.1.bigger": scene("burst", "All those tiny answers add up too."),
  "19.2.help": hub(["globe", "AI for the Earth"], [["storm", "Storm forecasts"], ["tree", "Protecting forests"], ["bird", "Counting animals"], ["drop", "Saving water on farms"], ["turbine", "Sun and wind power"]]),
  "19.2.data": flow([["folder", "Mountains of data", "satellite photos, sensors, sounds"], ["net", "AI finds the patterns"], ["flask", "Scientists move faster"]]),
  "19.3.weigh": {
    kind: "balance",
    scales: [
      { title: "Storm warnings", left: { icon: "shield", label: "Good it does", detail: "keeps towns safe" }, right: { icon: "bolt", label: "Energy it uses" }, heavy: "left" },
      { title: "100 silly pictures", left: { icon: "photo", label: "Good it does", detail: "you never look at them" }, right: { icon: "bolt", label: "Energy it uses" }, heavy: "right" },
    ],
  },
  "19.3.clean": versus(side("turbine", "Wind, sun or water", ["Smaller climate impact"], "good"), side("factory", "Coal", ["Much bigger climate impact"], "bad"), "The same computers, doing the same work."),
  "19.4.simple": table(["The job", "The right tool"], [["12.5% of $48", "A calculator"], ["What “hue” means", "A dictionary"], ["Facts for a report", "A library catalog or search engine"]]),
  "19.4.good": cards([["bulb", "Explain it a new way", "“Explain gravity like a skateboarder”"], ["chat", "Brainstorm", "“Give me 10 science fair ideas”"], ["doc", "Shorten a long text", "one you paste in"]]),
  "19.5.green": checks(["+ Solves a real problem for the environment", "+ Uses the smallest model that works", "+ Runs on clean energy when it can", "+ Runs only when it's needed"]),
  "19.5.measure": bars([bar("Before", 100, "100 buckets"), bar("After", 72, "72 buckets", true)], "Water a school garden used each week, as an example. Now you know it helped.", { top: 100 }),

  // Module 20: Rules for AI: Who Decides?
  "20.1.why": cards([["car", "Cars", "seat belts, speed limits"], ["pill", "Medicine", "tested before it's sold"], ["net", "AI", "rules are being written right now"]]),
  "20.1.balance": { kind: "scale", from: "Too few rules", to: "Too many rules", items: [{ label: "Harm spreads", at: 5 }, { label: "People disagree here", at: 50 }, { label: "Good uses slow down", at: 95 }] },
  "20.2.who": cards([["building", "Governments", "pass laws"], ["factory", "Companies", "rules for their products"], ["school", "Schools", "rules for class"], ["house", "Families", "rules at home"]], "And you decide how you use it."),
  "20.2.voice": cards([["chat", "Give feedback", "on your school's policy"], ["people", "Join in", "like a student council"], ["mail", "Write to a leader", "a short letter counts"]]),
  "20.3.act": {
    kind: "ladder",
    top: "Strictest",
    bottom: "Lightest",
    items: [{ label: "Banned", detail: "government “social scores”" }, { label: "High risk", detail: "hiring, grading exams" }, { label: "Tell people", detail: "chatbots, deepfakes" }, { label: "Minimal risk", detail: "spam filters" }],
  },
  "20.3.idea": { kind: "curve", x: "How much harm it could do", y: "How strict the rules are", lines: [{ label: "Rules", points: [6, 14, 24, 36, 50, 66, 82, 95] }] },
  "20.4.policy": {
    kind: "document",
    title: "AI policy (a made-up school)",
    lines: [{ text: "1. Brainstorm and practice with AI", note: "okay" }, { text: "2. AI can't write what you turn in", note: "unless told so" }, { text: "3. If you use AI, say how" }, { text: "4. Never type personal info" }, { text: "5. Check AI facts" }],
  },
  "20.4.spirit": flow([["question", "It's not in the rules"], ["bulb", "Why do we have rules?", "learning, honesty, privacy"], ["person", "Ask your teacher"]]),
  "20.5.good": { kind: "parts", from: "A class rule", parts: [{ text: "Write how you used AI", label: "clear" }, { text: "at the end of your work,", label: "easy to do" }, { text: "so we know what's yours.", label: "has a reason" }] },
  "20.5.fair": { kind: "tally", rows: [{ label: "Can do it", icon: "person", n: 9, mark: "good" }, { label: "Can't", icon: "person", n: 3, says: "no internet at home", mark: "bad" }], note: "“Use an AI tutor at home every night” would leave these three out. (Example class.)" },
};
