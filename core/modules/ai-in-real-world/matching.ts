// Lesson 2's matching game: match each company to how it uses AI.
// Company names are used only to describe real, well-known features. No logos.

export interface MatchPair {
  id: string;
  company: string;
  emoji: string;
  /** How this company uses AI. Shown in the right-hand column. */
  use: string;
  /** Shown once the pair is matched. */
  explanation: string;
}

export const COMPANY_PAIRS: readonly MatchPair[] = [
  {
    id: "netflix",
    company: "Netflix",
    emoji: "🍿",
    use: "Recommends shows based on what you've watched",
    explanation: "Netflix's AI compares your watch history with millions of other viewers to guess what you'll like.",
  },
  {
    id: "google-maps",
    company: "Google Maps",
    emoji: "🗺️",
    use: "Predicts traffic to find the fastest route",
    explanation: "It learns from past traffic and live phone location data to predict how long each route will take.",
  },
  {
    id: "gmail",
    company: "Gmail",
    emoji: "📧",
    use: "Moves junk emails into the spam folder",
    explanation: "Its spam filter learned from emails that people reported, so it can spot new spam it has never seen.",
  },
  {
    id: "spotify",
    company: "Spotify",
    emoji: "🎵",
    use: "Makes playlists from songs you replay and skip",
    explanation: "Every skip and replay is data. The AI uses it to guess which new songs fit your taste.",
  },
  {
    id: "face-id",
    company: "Apple Face ID",
    emoji: "📱",
    use: "Recognizes your face to unlock the phone",
    explanation: "It learned what faces look like, then checks whether the face in front of it matches yours.",
  },
  {
    id: "duolingo",
    company: "Duolingo",
    emoji: "🦉",
    use: "Picks which practice questions you need next",
    explanation: "It learns which words you tend to forget and brings them back right before you'd forget them again.",
  },
];

export interface MatchResult {
  correct: boolean;
  /** The pair the company really belongs to, for the explanation. */
  pair: MatchPair;
}

/** Checks whether the chosen use (by its pair id) belongs to the chosen company. */
export function checkMatch(companyId: string, useId: string): MatchResult {
  const pair = COMPANY_PAIRS.find((p) => p.id === companyId);
  if (!pair) throw new Error(`Unknown company "${companyId}"`);
  return { correct: companyId === useId, pair };
}

/**
 * Shuffles a list without changing the original. `random` is passed in so tests can
 * use a fixed sequence and get the same order every time.
 */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Score = pairs matched on the first try. */
export function matchScore(firstTryCorrect: ReadonlySet<string>): { correct: number; total: number } {
  return { correct: firstTryCorrect.size, total: COMPANY_PAIRS.length };
}
