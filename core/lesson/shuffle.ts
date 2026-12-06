// Shuffling answer options so the right answer isn't always in the same spot.
// Plain TypeScript: no React. Screens pick the seed (see components/lesson/useShuffleSeed.ts).

/** Fisher-Yates shuffle. Pass a fixed `random` to get the same order every time (used in tests). */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Turns text into a whole number, so each question gets its own order from the same seed. */
export function hashString(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** A small random-number generator that always gives the same numbers for the same seed. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Shuffles `items` in an order decided by `key` (like the question text) and `seed`.
 * Same key + seed = same order, so options don't jump around while a student is answering.
 * A new seed (a new visit, or a quiz retake) gives a new order.
 */
export function shuffleFor<T>(items: readonly T[], key: string, seed: number): T[] {
  return shuffle(items, seededRandom(hashString(key) ^ seed));
}
