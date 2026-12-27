// The pictures beside the reading steps, written as plain data. components/figures draws them.
// No React here, so a future mobile app can draw the same pictures its own way.

/** Small two-tone drawings (components/figures/icons.tsx has one for each name). */
export type IconName =
  | "apple" | "axe" | "balloon" | "banana" | "bell" | "bike" | "bird" | "blackbox" | "bolt" | "book" | "books"
  | "bottle" | "building" | "bulb" | "calculator" | "calendar" | "camera" | "can" | "car" | "cart" | "cat" | "chart"
  | "chat" | "check" | "chess" | "child" | "clock" | "clusters" | "cross" | "dial" | "dice" | "doc" | "doctor"
  | "dog" | "drop" | "dumbbell" | "ear" | "edges" | "eye" | "face" | "factory" | "film" | "fish" | "flag" | "flame"
  | "flask" | "folder" | "game" | "gear" | "gift" | "globe" | "grid" | "hand" | "hash" | "heart" | "house" | "ice"
  | "id" | "jar" | "key" | "laptop" | "leaf" | "lizard" | "link" | "lock" | "magnifier" | "mail" | "map" | "megaphone" | "mic"
  | "money" | "moon" | "music" | "net" | "ocean" | "oldphone" | "orange" | "palette" | "paper" | "pause" | "pencil" | "penguin" | "people"
  | "person" | "phone" | "photo" | "pill" | "pin" | "play" | "question" | "quote" | "ramp" | "record" | "recycle"
  | "robot" | "scale" | "scan" | "school" | "scroll" | "server" | "shapes" | "share" | "shield" | "shoe" | "sign"
  | "sixfingers" | "sliders" | "speaker" | "star" | "stop" | "storm" | "stroller" | "suitcase" | "sun" | "table"
  | "tag" | "target" | "thumbdown" | "thumbup" | "tictactoe" | "trash" | "tree" | "turbine" | "wave" | "wheel"
  | "wheelchair" | "wolf" | "words" | "wrench";

/** "good" gets a green check, "bad" an orange cross. Never color alone. */
export type Mark = "good" | "bad";

export interface Item {
  icon: IconName;
  label: string;
  detail?: string;
}

export interface Side {
  icon?: IconName;
  title: string;
  lines: string[];
  mark?: Mark;
}

/** Where a small photo was taken. */
export type Place = "plain" | "grass" | "snow" | "beach" | "night" | "room";

export interface Pic {
  /** null = nothing in the picture. */
  thing: IconName | null;
  on: Place;
  tag?: string;
  mark?: Mark;
  /** Small and far away, turned on its side, or crushed. */
  look?: "far" | "sideways" | "flat";
  /** Fruit and other things whose color is the point. */
  tint?: Tint;
}

export type Tint = "red" | "green" | "yellow" | "orange" | "gray";

export interface Branch {
  /** Another question, or an answer. */
  ask?: string;
  yes?: Branch;
  no?: Branch;
  label?: string;
  icon?: IconName;
}

export interface DotGroup {
  name?: string;
  points: [x: number, y: number][];
  /** A big numbered center for the group. */
  center?: [number, number];
}

export interface Plot {
  title?: string;
  groups: DotGroup[];
  /** A new dot, and how many of its nearest neighbors to join it to. */
  fresh?: { at: [number, number]; label: string; near?: number };
  /** Words written on the map instead of dots. */
  words?: [text: string, x: number, y: number][];
  line?: [number, number][];
}

export interface Bar {
  label: string;
  value: number;
  /** Written at the end of the bar. Defaults to the value. */
  says?: string;
  strong?: boolean;
  /** Start of the bar, for ranges like "9 to 12 hours". */
  from?: number;
}

export interface Cell {
  text: string;
  mark?: Mark;
  /** A short note under the text, such as "typo". */
  tag?: string;
}

export interface Said {
  who: string;
  /** Your side of the chat goes on the right. */
  you?: boolean;
  /** Wrap words in ** ** to highlight them. */
  text: string;
  /** Too far back for the chatbot to see. */
  faded?: boolean;
}

/** One-of-a-kind drawings. */
export type SceneName =
  | "zoom" | "numbers" | "sound" | "calls" | "noise" | "kites" | "hill" | "boat" | "fit" | "transit" | "planets" | "worlds"
  | "scan" | "routes" | "futures" | "places" | "faces" | "ramp" | "protein" | "search" | "wavefront" | "house120" | "burst";

type Shape =
  /** Things happening in order. `back` turns it into a loop. */
  | { kind: "flow"; items: Item[]; back?: string }
  | { kind: "cards"; items: Item[] }
  | { kind: "versus"; sides: [Side, Side] }
  | { kind: "checks"; title?: string; items: { text: string; ok: boolean }[] }
  | { kind: "steps"; items: { label: string; detail?: string }[] }
  | { kind: "hub"; center: Item; items: Item[] }
  /** Levels, most serious first. */
  | { kind: "ladder"; items: { label: string; detail: string }[]; top: string; bottom: string }
  /** Things placed along a line from one end to the other (0-100). */
  | { kind: "scale"; from: string; to: string; items: { label: string; at: number }[] }
  | { kind: "span"; at: number; before: string; after: string; mark: string; end: string }
  | { kind: "timeline"; items: { when: string; what: string }[] }
  | { kind: "curve"; x: string; y: string; lines: { label: string; points: number[]; soft?: boolean }[]; spot?: { at: number; line?: number; label: string } }
  | { kind: "bars"; panels: { title?: string; bars: Bar[] }[]; top?: number; unit?: string }
  | { kind: "plots"; x: string; y: string; plots: Plot[] }
  /** Counted-out drawings: 14 people here, 2 there. */
  | { kind: "tally"; rows: { label: string; icon: IconName; n: number; says?: string; mark?: Mark; soft?: boolean }[] }
  /** What a feed shows on different days. */
  | { kind: "feed"; days: { when: string; icons: IconName[] }[] }
  | { kind: "photos"; rows: { label: string; pics: Pic[]; says?: string }[] }
  /** One question, and which pile each thing lands in. */
  | { kind: "split"; splits: { ask: string; yes: [IconName, Tint | undefined, number][]; no: [IconName, Tint | undefined, number][]; says?: string; mark?: Mark }[] }
  | { kind: "tree"; root: Branch }
  | { kind: "net"; layers: { label: string; detail?: string; size: number }[] }
  | { kind: "neuron"; inputs: { label: string; weight: number; on: boolean }[]; need: number; yes: string; no: string }
  | { kind: "chat"; lines: Said[] }
  /** One piece of text with its parts pointed out. */
  | { kind: "parts"; from?: string; parts: { text: string; label?: string }[]; mark?: Mark }
  | { kind: "ask"; app: string; icon: IconName; title: string; detail?: string; options: { text: string; best?: boolean }[] }
  | { kind: "address"; items: { start: string; key: string; end: string; ok: boolean; says: string }[] }
  | { kind: "post"; name: string; about: string; text: string; icon: IconName; asks: string[] }
  | { kind: "results"; query: string; items: { title: string; from: string; badge?: string; why?: string }[] }
  | { kind: "document"; title: string; lines: { text: string; note?: string }[] }
  | { kind: "table"; head: string[]; rows: (string | Cell)[][] }
  /** Words as tiles. Arcs join them, numbers score them. */
  | { kind: "words"; rows: { words: string[]; arcs?: [from: number, to: number][]; under?: string[]; focus?: number[]; says?: string; mark?: Mark }[] }
  | { kind: "gap"; before: string; after?: string; panels: { title?: string; options: [word: string, percent: number][] }[] }
  | { kind: "balance"; scales: { title: string; left: Item; right: Item; heavy: "left" | "right" }[] }
  | { kind: "cut"; from: string; to: string; low: string; high: string; rows: { title?: string; line: number; items: { at: number; bad: boolean }[]; says?: string }[]; good: string; bad: string }
  | { kind: "fork"; cause: Item; effects: [Item, Item]; not: string }
  | { kind: "voices"; items: { text: string; who?: string }[] }
  | { kind: "chain"; links: { text: string; ok: boolean }[] }
  | { kind: "day"; parts: { label: string; hours: number }[] }
  | { kind: "mix"; pixels: { rgb: [number, number, number]; name: string }[] }
  | { kind: "scene"; name: SceneName };

/** `note` is one short line under the picture. */
export type Figure = Shape & { note?: string };
