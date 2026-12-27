// The four labs: what they're called, what to try in each, and the short explanation at the end.
// Each one is a real, very small AI that learns on the student's own computer. Each shows a
// different way machines learn.

export type LabId = "draw" | "maze" | "words" | "groups";

export interface Lab {
  id: LabId;
  title: string;
  blurb: string;
  /** The kind of learning it shows, in four words or fewer. */
  way: string;
  unit: number;
  /** Which drawing in components/art/ModuleArt.tsx stands for it. */
  art: number;
  challenges: { id: string; title: string; text: string }[];
  /** "What's really going on", one idea per line. */
  explain: string[];
  /** The lesson that teaches the idea. */
  lesson: string;
}

export const LABS: Lab[] = [
  {
    id: "draw",
    title: "Teach it to see",
    blurb: "Draw a few examples, train a neural network, then try to fool it.",
    way: "Learns from examples",
    unit: 1,
    art: 2,
    challenges: [
      { id: "tested", title: "Test it 5 times", text: "Draw new pictures and tell it what each one really was." },
      { id: "surprise", title: "Draw something new", text: "Show it a thing you never taught it. See how sure it sounds." },
      { id: "fixed", title: "Fix a mistake", text: "When it gets one wrong, add that drawing and practice again." },
    ],
    explain: [
      "Your drawing becomes 256 numbers. Each of the 12 neurons learns a pattern to look for, and together they vote on the answer.",
      "It can only choose from what you taught it. It can't say \"I've never seen that\", so it can be very sure and completely wrong.",
      "To make it better you didn't write a rule. You gave it better examples. That's machine learning.",
    ],
    lesson: "7.5",
  },
  {
    id: "maze",
    title: "The maze robot",
    blurb: "It starts out knowing nothing. Points are the only clue it gets.",
    way: "Learns from rewards",
    unit: 2,
    art: 10,
    challenges: [
      { id: "shortest", title: "Find the shortest way", text: "Get it to the charger in the fewest steps. Try high curiosity first, then low." },
      { id: "loophole", title: "Set a coin trap", text: "Put a coin near the robot and let it practice. The coin comes back every time." },
      { id: "relearn", title: "Block its path", text: "After it learns a way, build a wall across it. Then let it practice again." },
    ],
    explain: [
      "The robot remembers how good each move turned out to be. Greener squares are places it expects to earn points from.",
      "Curiosity makes it try new moves. With too little, it settles for the first way that worked. With too much, it never uses what it learned.",
      "It wants points, not what you meant. If circling a coin pays more than reaching the charger, it circles.",
    ],
    lesson: "10.1",
  },
  {
    id: "words",
    title: "The word machine",
    blurb: "It reads a story, counts which words follow which, and writes its own.",
    way: "Learns from reading",
    unit: 3,
    art: 3,
    challenges: [
      { id: "mix", title: "Mix two books", text: "Let it read two at the same time, then see what it writes." },
      { id: "copy", title: "Catch it copying", text: "Let it look back 3 words. How much is word for word from the book?" },
      { id: "babble", title: "Make it babble", text: "Turn surprise all the way up and watch the sentences fall apart." },
    ],
    explain: [
      "It doesn't know what a pirate is. It only knows which words came next in what it read, and how often.",
      "Looking back further makes better sentences, but with this little to read it starts copying whole lines.",
      "A chatbot also writes by predicting what comes next. It has read billions of pages and looks back thousands of words, so it sounds much smarter.",
    ],
    lesson: "3.1",
  },
  {
    id: "groups",
    title: "The group finder",
    blurb: "Nobody tells it the answers. It finds the groups by itself.",
    way: "Learns without answers",
    unit: 4,
    art: 9,
    challenges: [
      { id: "fit", title: "Find the real groups", text: "Pick the number of groups that fits the songs, then let it work." },
      { id: "many", title: "Ask for too many", text: "Choose more groups than there really are. What does it do to them?" },
      { id: "none", title: "Group random dots", text: "These dots have no real groups at all. Ask it anyway." },
    ],
    explain: [
      "Each dot joins its nearest center. Each center moves to the middle of its dots. It repeats until nothing moves.",
      "It never knows what a group means. A person has to look and say \"these are the slow, quiet songs\".",
      "It always finds as many groups as you ask for, even when there aren't any. Deciding if they're real is your job.",
    ],
    lesson: "9.2",
  },
];

export const getLab = (id: string) => LABS.find((l) => l.id === id);

/** Finished challenges, saved as { "draw": ["tested"] }. */
export type LabProgress = Partial<Record<LabId, string[]>>;

export function recordChallenge(progress: LabProgress, lab: LabId, challenge: string): LabProgress {
  const done = progress[lab] ?? [];
  return done.includes(challenge) ? progress : { ...progress, [lab]: [...done, challenge] };
}

/** Turns saved text back into progress, dropping anything that isn't a real lab or challenge. */
export function parseLabProgress(raw: string | null): LabProgress {
  if (!raw) return {};
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return {};
    const out: LabProgress = {};
    for (const lab of LABS) {
      const saved = (data as Record<string, unknown>)[lab.id];
      if (Array.isArray(saved)) out[lab.id] = lab.challenges.map((c) => c.id).filter((id) => saved.includes(id));
    }
    return out;
  } catch {
    return {};
  }
}
