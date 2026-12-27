// Best scores for the games, saved as { "school-paper": 82 }.

export type GameScores = Record<string, number>;

export function recordGame(scores: GameScores, id: string, score: number): GameScores {
  return { ...scores, [id]: Math.max(scores[id] ?? 0, score) };
}

/** Turns saved text back into scores, dropping anything that doesn't look right. */
export function parseGameScores(raw: string | null): GameScores {
  if (!raw) return {};
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null || Array.isArray(data)) return {};
    return Object.fromEntries(
      Object.entries(data).filter(([id, v]) => /^[a-z0-9-]{2,40}$/.test(id) && Number.isInteger(v) && v >= 0 && v <= 100),
    );
  } catch {
    return {};
  }
}
