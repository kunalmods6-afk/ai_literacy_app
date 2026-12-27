// Pictures for Unit 2 (Modules 6-10), keyed by "lesson.step".

import type { DotGroup, Figure } from "./types";
import { bar, cards, cell, checks, flow, loop, pic, pile, scene, side, table, times, versus } from "./make";

/** Three loose groups of dots, reused by the clustering pictures. */
const THREE: [number, number][][] = [
  [[14, 69], [21, 79], [25, 65], [18, 58], [28, 75], [12, 79]],
  [[73, 77], [82, 67], [78, 82], [87, 78], [71, 65], [88, 64]],
  [[45, 23], [54, 31], [42, 34], [57, 19], [50, 41], [60, 32]],
];
const group = (points: [number, number][], center?: [number, number], name?: string): DotGroup => ({ points, center, name });

export const UNIT_2: Record<string, Figure> = {
  // Module 6: Data, the Fuel of AI
  "6.1.data": cards([["words", "Words"], ["photo", "Pictures"], ["wave", "Sounds"], ["hash", "Numbers"], ["hand", "Taps and clicks"], ["pin", "Places"]], "All of these can be recorded, so all of them can be data."),
  "6.1.actions": table(["What you did", "What gets recorded"], [["Skipped a song", "Skip, after 8 seconds"], ["Liked a video", "Like, at 4:12 p.m."], ["Stared at a picture", "Looked for 9 seconds"]]),
  "6.2.labels": { kind: "photos", rows: [{ label: "Each picture comes with its answer", pics: [pic("apple", "plain", { tint: "red", tag: "apple" }), pic("orange", "plain", { tint: "orange", tag: "orange" }), pic("apple", "plain", { tint: "green", tag: "apple" }), pic("orange", "plain", { tint: "orange", tag: "orange" })] }] },
  "6.2.wrong": {
    kind: "photos",
    rows: [
      { label: "The labels it learned from", pics: [pic("apple", "plain", { tint: "red", tag: "apple" }), pic("apple", "plain", { tint: "green", tag: "lime", mark: "bad" }), pic("apple", "plain", { tint: "green", tag: "lime", mark: "bad" }), pic("apple", "plain", { tint: "green", tag: "lime", mark: "bad" })] },
      { label: "What it says now", pics: [pic("apple", "plain", { tint: "green", tag: "“Lime!”", mark: "bad" })], says: "It learned exactly what it was shown." },
    ],
  },
  "6.3.features": checks(["+ Color", "+ Smooth or bumpy skin", "+ Weight", "- What day it was picked up", "- Who took the photo"], "The top three are clues. The bottom two are random.", "Telling apples from oranges"),
  "6.3.unfair": checks(["+ Can do the work", "+ Has done it before", "- Gender", "- Neighborhood"], undefined, "Choosing who gets a job"),
  "6.4.messy": {
    kind: "table",
    head: ["Student", "Age", "Favorite subject"],
    rows: [
      ["A", "12", "Science"],
      ["B", cell("", "bad", "missing"), "Math"],
      ["C", "13", cell("Sceince", "bad", "typo")],
      ["D", cell("−4", "bad", "impossible"), "Art"],
      ["A", "12", cell("Science", "bad", "a copy")],
    ],
  },
  "6.4.dupes": { kind: "tally", rows: [{ label: "Birds", icon: "bird", n: 16, says: "one photo, copied 11 times" }, { label: "Cats", icon: "cat", n: 5, says: "5 real photos" }], note: "Now the AI thinks birds are everywhere." },
  "6.5.variety": {
    kind: "photos",
    rows: [
      { label: "Every photo it trained on", pics: times(4, pic("dog", "grass")) },
      { label: "What it will really meet", pics: [pic("dog", "beach"), pic("dog", "night"), pic("dog", "snow", { look: "far" }), pic("dog", "room", { look: "sideways" })] },
    ],
  },
  "6.5.represent": {
    kind: "tally",
    rows: [
      { label: "Adults", icon: "person", n: 13, says: "works well", mark: "good" },
      { label: "Older people", icon: "person", n: 2, says: "often wrong", mark: "bad" },
      { label: "Wheelchair users", icon: "wheelchair", n: 1, says: "often wrong", mark: "bad" },
    ],
    note: "Who was in the training data, as an example.",
  },

  // Module 7: Training and Testing
  "7.1.split": { kind: "tally", rows: [{ label: "Training set", icon: "photo", n: 16, says: "it learns from these" }, { label: "Test set", icon: "photo", n: 4, says: "hidden until the end", soft: true }] },
  "7.1.real": {
    kind: "photos",
    rows: [
      { label: "A test that's too easy", pics: times(4, pic("dog", "plain")) },
      { label: "The real world", pics: [pic("dog", "night"), pic("dog", "grass", { look: "far" }), pic("dog", "room", { look: "sideways" }), pic("dog", "beach")] },
    ],
  },
  "7.2.overfit": {
    kind: "bars",
    top: 100,
    panels: [
      { title: "It learned the pattern", bars: [bar("Practice", 92, "92%"), bar("New examples", 89, "89%", true)] },
      { title: "It memorized", bars: [bar("Practice", 99, "99%"), bar("New examples", 57, "57%", true)] },
    ],
    note: "Example scores. The gap is the clue.",
  },
  "7.2.fix": scene("fit"),
  "7.3.kinds": {
    kind: "table",
    head: ["", "Really spam", "Really from a friend"],
    rows: [["Filter says spam", cell("Caught it", "good"), cell("False alarm", "bad")], ["Filter says fine", cell("Miss", "bad"), cell("Delivered", "good")]],
    note: "Two ways to be right, and two ways to be wrong.",
  },
  "7.3.worse": {
    kind: "balance",
    scales: [
      { title: "Smoke alarm", left: { icon: "bell", label: "False alarm", detail: "burnt toast" }, right: { icon: "flame", label: "Miss", detail: "a real fire" }, heavy: "right" },
      { title: "Spam filter", left: { icon: "mail", label: "False alarm", detail: "school email lost" }, right: { icon: "trash", label: "Miss", detail: "one spam to delete" }, heavy: "left" },
    ],
    note: "The heavier side is the worse mistake.",
  },
  "7.4.score": {
    kind: "cut",
    from: "0%",
    to: "100%",
    low: "Inbox",
    high: "Spam folder",
    rows: [{ line: 80, items: [{ at: 6, bad: false }, { at: 19, bad: false }, { at: 33, bad: false }, { at: 52, bad: false }, { at: 86, bad: true }, { at: 91, bad: true }, { at: 97, bad: true }] }],
    good: "a real email",
    bad: "spam",
    note: "How sure the AI is that each email is spam. The line is the threshold.",
  },
  "7.4.tradeoff": {
    kind: "cut",
    from: "0%",
    to: "100%",
    low: "Inbox",
    high: "Spam folder",
    rows: [
      { title: "Low threshold", line: 40, items: [{ at: 8, bad: false }, { at: 24, bad: false }, { at: 47, bad: false }, { at: 55, bad: true }, { at: 63, bad: false }, { at: 74, bad: true }, { at: 88, bad: true }, { at: 96, bad: true }], says: "2 false alarms, 0 misses" },
      { title: "High threshold", line: 84, items: [{ at: 8, bad: false }, { at: 24, bad: false }, { at: 47, bad: false }, { at: 55, bad: true }, { at: 63, bad: false }, { at: 74, bad: true }, { at: 88, bad: true }, { at: 96, bad: true }], says: "0 false alarms, 2 misses" },
    ],
    good: "a real email",
    bad: "spam",
    note: "Same emails both times. Only the line moved.",
  },
  "7.5.rounds": { kind: "curve", x: "Rounds of training", y: "Score", lines: [{ label: "Score", points: [12, 41, 60, 71, 78, 82, 85, 87, 88, 89] }], spot: { at: 2, label: "Big jumps first" } },
  "7.5.stop": {
    kind: "curve",
    x: "Rounds of training",
    y: "Score",
    lines: [
      { label: "Training", points: [15, 45, 63, 74, 82, 88, 92, 95, 97, 98] },
      { label: "Test", points: [13, 40, 56, 66, 72, 75, 74, 70, 65, 60], soft: true },
    ],
    spot: { at: 5, line: 1, label: "Stop here" },
  },

  // Module 8: Sorting Machines
  "8.1.tree": {
    kind: "tree",
    root: { ask: "Does it have feathers?", yes: { ask: "Can it fly?", yes: { label: "Bird that flies", icon: "bird" }, no: { label: "Bird that can't fly", icon: "penguin" } }, no: { ask: "Lives in water?", yes: { label: "Fish", icon: "fish" }, no: { ask: "Has fur?", yes: { label: "Mammal", icon: "dog" }, no: { label: "Reptile", icon: "lizard" } } } },
    note: "Start at the top. Every answer sends you down one side.",
  },
  "8.1.learned": flow([["tag", "Examples with answers"], ["question", "AI tries lots of questions"], ["check", "It keeps the ones that sort best"]]),
  "8.2.good": {
    kind: "split",
    splits: [
      { ask: "Is it made of glass?", yes: [pile("bottle", 3), pile("jar", 2)], no: [pile("can", 3), pile("paper", 2)], says: "Clear groups", mark: "good" },
      { ask: "Is it my favorite?", yes: [pile("bottle", 1), pile("can", 2), pile("paper", 1)], no: [pile("bottle", 2), pile("jar", 2), pile("can", 1), pile("paper", 1)], says: "All mixed up", mark: "bad" },
    ],
  },
  "8.2.order": {
    kind: "tree",
    root: { ask: "Is it food?", yes: { label: "Compost", icon: "apple" }, no: { ask: "Is it glass?", yes: { label: "Glass bin", icon: "bottle" }, no: { label: "Cans and paper", icon: "can" } } },
    note: "The first question clears away a whole group at once.",
  },
  "8.3.split": {
    kind: "split",
    splits: [
      { ask: "Is it yellow?", yes: [pile("banana", 5, "yellow")], no: [pile("apple", 5, "red")], says: "Perfect", mark: "good" },
      { ask: "Is it bigger than a grape?", yes: [pile("banana", 5, "yellow"), pile("apple", 5, "red")], no: [], says: "Useless", mark: "bad" },
    ],
  },
  "8.3.mixed": {
    kind: "split",
    splits: [{ ask: "Is it red?", yes: [pile("apple", 4, "red")], no: [pile("banana", 5, "yellow"), pile("apple", 1, "green")], says: "Pretty good, with one in the wrong pile" }],
  },
  "8.4.knn": {
    kind: "plots",
    x: "Size",
    y: "How orange it is",
    plots: [{ groups: [{ name: "Apples", points: [[24, 22], [34, 32], [20, 38], [42, 20], [38, 44], [52, 34]] }, { name: "Oranges", points: [[60, 74], [70, 66], [78, 80], [66, 81], [84, 70], [56, 62]] }], fresh: { at: [59, 53], label: "New fruit", near: 3 } }],
    note: "Two of its three nearest neighbors are oranges, so the guess is “orange.”",
  },
  "8.4.features": {
    kind: "plots",
    x: "",
    y: "",
    plots: [
      { title: "By size and color", groups: [{ name: "Apples", points: [[20, 26], [32, 36], [24, 46], [38, 22], [42, 40]] }, { name: "Oranges", points: [[64, 70], [74, 62], [80, 80], [62, 84], [86, 68]] }] },
      { title: "By price", groups: [{ name: "Apples", points: [[20, 30], [48, 66], [70, 38], [34, 74], [82, 60]] }, { name: "Oranges", points: [[28, 52], [56, 34], [64, 78], [42, 44], [78, 26]] }] },
    ],
    note: "Same fruit, different map. Only one of these helps.",
  },
  "8.5.labels": { kind: "timeline", items: [{ when: "3rd grade", what: "Labeled “low reader”" }, { when: "5th grade", what: "Reads a book a week" }, { when: "7th grade", what: "The old label is still there" }] },
  "8.5.safeguards": cards([["person", "A person decides"], ["magnifier", "You can see why"], ["megaphone", "You can disagree"], ["calendar", "Labels get updated"]]),

  // Module 9: Finding Patterns on Its Own
  "9.1.two": {
    kind: "photos",
    rows: [
      { label: "With labels: learn the answers", pics: [pic("cat", "plain", { tag: "cat" }), pic("dog", "plain", { tag: "dog" }), pic("cat", "plain", { tag: "cat" }), pic("bird", "plain", { tag: "bird" })] },
      { label: "Without labels: find what's alike", pics: [pic("cat", "plain", { tag: "?" }), pic("cat", "plain", { tag: "?" }), pic("dog", "plain", { tag: "?" }), pic("bird", "plain", { tag: "?" })] },
    ],
  },
  "9.1.name": flow([["clusters", "AI finds 3 groups"], ["ear", "A person listens"], ["tag", "“Calm piano songs”"]]),
  "9.2.cluster": { kind: "plots", x: "", y: "", plots: [{ groups: [group(THREE[0], [20, 71]), group(THREE[1], [80, 72]), group(THREE[2], [51, 30])] }], note: "Each number marks the middle of its group." },
  "9.2.k": {
    kind: "plots",
    x: "",
    y: "",
    plots: [
      { title: "Asked for 1: too few", groups: [group([...THREE[0], ...THREE[1], ...THREE[2]], [50, 57])] },
      { title: "Asked for 5: too many", groups: [group([THREE[0][0], THREE[0][2], THREE[0][3]], [19, 63]), group([THREE[0][1], THREE[0][4], THREE[0][5]], [20, 79]), group([THREE[1][0], THREE[1][2], THREE[1][3]], [79, 80]), group([THREE[1][1], THREE[1][4], THREE[1][5]], [80, 64]), group(THREE[2], [51, 30])] },
    ],
    note: "The dots are the same. Only the number you asked for changed.",
  },
  "9.3.anomaly": {
    kind: "plots",
    x: "Day of the month",
    y: "Money spent",
    plots: [{ groups: [{ name: "Normal", points: [[6, 12], [13, 18], [20, 9], [28, 21], [36, 14], [43, 24], [50, 11], [58, 17], [73, 15], [80, 22], [88, 10], [95, 18]] }], fresh: { at: [66, 86], label: "Flagged" } }],
  },
  "9.3.notbad": flow([["flag", "Something unusual"], ["person", "A person checks", "“Was this you?”"], ["gift", "Just a birthday gift"]]),
  "9.4.corr": { kind: "fork", cause: { icon: "sun", label: "Hot, sunny weather" }, effects: [{ icon: "ice", label: "More ice cream" }, { icon: "face", label: "More sunburns" }], not: "one doesn't cause the other" },
  "9.4.ai": { kind: "fork", cause: { icon: "school", label: "Being in a higher grade" }, effects: [{ icon: "suitcase", label: "Bigger backpacks" }, { icon: "star", label: "Better scores" }], not: "one doesn't cause the other" },
  "9.5.segments": {
    kind: "plots",
    x: "Buys baby things",
    y: "Waits for sales",
    plots: [{ groups: [{ name: "“Bargain hunters”", points: [[12, 78], [20, 88], [26, 74], [16, 68], [32, 84]] }, { name: "“New parents”", points: [[74, 34], [84, 26], [80, 42], [90, 36], [70, 24]] }] }],
    note: "Nobody told these shoppers they were put in a group.",
  },
  "9.5.guess": flow([["cart", "What you buy"], ["net", "AI spots a pattern"], ["lock", "It guesses something private", "that you never told anyone"]]),

  // Module 10: Learning by Trial and Error
  "10.1.rl": loop("thousands of times", [["robot", "Try something"], ["star", "Win or lose points"], ["dial", "Do more of what worked"]]),
  "10.1.many": { kind: "curve", x: "Number of tries", y: "Points", lines: [{ label: "Points", points: [5, 9, 6, 12, 10, 20, 34, 52, 68, 78, 84, 87] }], spot: { at: 2, label: "Mostly random" } },
  "10.2.dilemma": {
    kind: "tally",
    rows: [
      { label: "Spot A", icon: "fish", n: 2, says: "found on day one" },
      { label: "Spot B", icon: "question", n: 1, says: "never tried", soft: true },
      { label: "Spot C", icon: "question", n: 1, says: "never tried", soft: true },
    ],
    note: "Is A the best spot, or just the first one you tried?",
  },
  "10.2.balance": { kind: "curve", x: "Time", y: "How often it tries something new", lines: [{ label: "Exploring", points: [92, 80, 62, 46, 33, 24, 18, 14, 12, 11, 10] }], spot: { at: 9, label: "Never quite zero" } },
  "10.3.hack": scene("boat", "Three targets that keep coming back pay better than the finish line."),
  "10.3.design": table(["Points for…", "The sneaky way to get them"], [["Going fast", "Skip half the course"], ["Getting no complaints", "Hide the complaint button"], ["Making people click", "Write shocking headlines"]]),
  "10.4.history": { kind: "timeline", items: [{ when: "1997", what: "Deep Blue beats chess champion Garry Kasparov" }, { when: "2016", what: "AlphaGo beats top Go player Lee Sedol" }] },
  "10.4.why": versus(side("game", "Games", ["Clear rules", "A clear score", "Lose a million times, no harm done"]), side("globe", "The real world", ["Surprises", "No scoreboard", "Mistakes can hurt people"])),
  "10.5.rlhf": versus(side("thumbdown", "Answer A", ["“It's blue because that's its color.”"]), side("thumbup", "Answer B", ["“Air scatters blue light more than other colors.”"], "good"), "Question: why is the sky blue? People pick B, so the chatbot learns to answer more like B."),
  "10.5.risk": versus(side(null, "Pleasing", ["“You're right! 7 × 8 is 54.”"], "bad"), side(null, "Honest", ["“So close! 7 × 8 is 56.”"], "good"), "If raters like being agreed with, the chatbot learns the first one."),
};
