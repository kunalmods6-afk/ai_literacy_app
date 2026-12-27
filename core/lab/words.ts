// The word machine: a tiny language model. It reads a text and counts which word came next, then
// writes new sentences one word at a time by picking from what it counted. A chatbot also writes
// by predicting the next piece of text, but with a neural network and far more reading.

const END = /^[.!?]$/;

/** Splits text into lowercase words and end marks. "The sea was calm." becomes the, sea, was, calm, "." */
export function toWords(text: string): string[] {
  return text.toLowerCase().match(/[a-z']+|[.!?]/g) ?? [];
}

export interface WordModel {
  /** How many words it can look back at. */
  look: number;
  /** "the sea" -> { was: 3, will: 1 }. Keys have 1 to `look` words. */
  counts: Map<string, Map<string, number>>;
  /** Every different word it has seen. */
  known: string[];
  /** Everything it read, for checking what it copied. */
  read: string[];
}

export function learnWords(texts: readonly string[], look: number): WordModel {
  const counts: WordModel["counts"] = new Map();
  const read = texts.flatMap(toWords);
  for (let i = 1; i < read.length; i++) {
    for (let n = 1; n <= look && n <= i; n++) {
      const key = read.slice(i - n, i).join(" ");
      const next = counts.get(key) ?? new Map<string, number>();
      next.set(read[i], (next.get(read[i]) ?? 0) + 1);
      counts.set(key, next);
    }
  }
  return { look, counts, known: [...new Set(read)], read };
}

export interface NextWord {
  word: string;
  /** 0 to 1. */
  chance: number;
}

/** Words it never saw here share this much of the chance, as in real models. Nothing is impossible. */
const LEFTOVER = 0.02;

/**
 * The words it is actually looking back at: as many as it can, or fewer if it never saw those
 * together. At the start of a sentence it only looks at the period before it.
 */
export function lookedAt(model: WordModel, soFar: readonly string[]): string[] {
  if (soFar.length === 0 || END.test(soFar[soFar.length - 1])) return ["."];
  const past = soFar;
  for (let n = Math.min(model.look, past.length); n > 0; n--) {
    const words = past.slice(-n);
    if (model.counts.has(words.join(" "))) return words;
  }
  return [];
}

/** Places in the reading where those words came up, with the word that came next. */
export function placesSeen(model: WordModel, words: readonly string[], most: number): { before: string[]; next: string; after: string[] }[] {
  const out: { before: string[]; next: string; after: string[] }[] = [];
  const { read } = model;
  for (let i = words.length; words.length > 0 && i < read.length && out.length < most; i++) {
    if (!words.every((w, k) => read[i - words.length + k] === w)) continue;
    const start = i - words.length;
    out.push({ before: read.slice(Math.max(0, start - 3), start), next: read[i], after: read.slice(i + 1, i + 4) });
  }
  return out;
}

/**
 * Every possible next word with its chance, most likely first.
 * `surprise` works like a chatbot's temperature: under 1 it sticks to likely words, over 1 the
 * unlikely ones catch up.
 */
export function nextWords(model: WordModel, soFar: readonly string[], surprise: number): NextWord[] {
  const seen = model.counts.get(lookedAt(model, soFar).join(" "));
  const starting = soFar.length === 0 || END.test(soFar[soFar.length - 1]);
  const times = [...(seen?.values() ?? [])].reduce((a, b) => a + b, 0) || 1;
  const weights = model.known
    .filter((w) => !(starting && END.test(w)))
    .map((word) => {
      const chance = ((seen?.get(word) ?? 0) / times) * (1 - LEFTOVER) + LEFTOVER / model.known.length;
      return { word, w: Math.pow(chance, 1 / surprise) };
    });
  const total = weights.reduce((sum, w) => sum + w.w, 0);
  return weights.map(({ word, w }) => ({ word, chance: w / total })).sort((a, b) => b.chance - a.chance);
}

export function pickWord(options: readonly NextWord[], random: () => number): string {
  let left = random();
  for (const o of options) {
    left -= o.chance;
    if (left <= 0) return o.word;
  }
  return options[0].word;
}

/** True when the writing has enough sentences, so it stops at the end of one. */
export function isDone(words: readonly string[], sentences = 3): boolean {
  return words.length > 0 && END.test(words[words.length - 1]) && words.filter((w) => END.test(w)).length >= sentences;
}

/** This many words in a row, exactly as it read them, counts as copying. */
export const COPY_RUN = 7;

/** Which words are part of a long run copied straight from the reading. */
export function copied(model: WordModel, words: readonly string[]): boolean[] {
  const all = ` ${model.read.join(" ")} `;
  const out = words.map(() => false);
  for (let i = 0; i + COPY_RUN <= words.length; i++) {
    if (all.includes(` ${words.slice(i, i + COPY_RUN).join(" ")} `)) out.fill(true, i, i + COPY_RUN);
  }
  return out;
}

export const isEnd = (word: string) => END.test(word);
