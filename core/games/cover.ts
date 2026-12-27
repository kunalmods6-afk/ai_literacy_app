// The picture on a game's card is made from the game itself: a real card to sort, a real claim from
// the AI, the real groups to train on. So 100 games get 100 different covers, and a cover shows
// what you'll actually do. components/games/GameCover.tsx draws it.

import type { Game } from "./types";

export type GameCover =
  | { kind: "run"; event: string; meters: [string, string] }
  | { kind: "tune"; good: string; bad: string; goodAt: number; badAt: number }
  | { kind: "train"; groups: { name: string; share: number }[] }
  | { kind: "rush"; card: string; bins: [string, string] }
  | { kind: "trust"; ask: string; answer: string }
  | { kind: "case"; post: string; verdicts: [string, string] };

/** Cuts long text at a word, so the games page doesn't carry whole paragraphs. */
export function short(text: string, max: number): string {
  const line = text.replace(/\s+/g, " ").trim();
  if (line.length <= max) return line;
  return `${line.slice(0, line.lastIndexOf(" ", max - 1)).replace(/[\s,.;:!?-]+$/, "")}…`;
}

export function coverOf(game: Game): GameCover {
  switch (game.kind) {
    case "run":
      return { kind: "run", event: short(game.events[0].text, 66), meters: [game.progress, game.trust] };
    case "tune":
      return { kind: "tune", good: game.good, bad: game.bad, goodAt: game.days[0].goodAt, badAt: game.days[0].badAt };
    case "train":
      return { kind: "train", groups: game.groups.slice(0, 4).map(({ name, share }) => ({ name, share })) };
    case "rush":
      // The shortest card is the easiest to read at a glance.
      return { kind: "rush", card: short([...game.cards].sort((a, b) => a.text.length - b.text.length)[0].text, 70), bins: game.bins };
    case "trust":
      return { kind: "trust", ask: short(game.rounds[0].ask, 56), answer: short(game.rounds[0].answer, 84) };
    case "case":
      return { kind: "case", post: short(game.cases[0].post, 100), verdicts: game.cases[0].verdicts };
  }
}
