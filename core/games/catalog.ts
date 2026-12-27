// Every game in one list, in the order they appear on the games page.

import type { Game, GameKind, Place } from "./types";
import { PLACES } from "./types";
import { RUN_1 } from "./content/run1";
import { RUN_2 } from "./content/run2";
import { TUNE } from "./content/tune";
import { TRAIN } from "./content/train";
import { RUSH } from "./content/rush";
import { TRUST } from "./content/trust";
import { CASES } from "./content/case";

/** Takes one game of each kind in turn, so the same kind doesn't show up five times in a row. */
function mix(games: Game[]): Game[] {
  const kinds: GameKind[] = ["run", "rush", "tune", "case", "train", "trust"];
  const piles = kinds.map((k) => games.filter((g) => g.kind === k));
  const out: Game[] = [];
  while (out.length < games.length) {
    for (const pile of piles) {
      const next = pile.shift();
      if (next) out.push(next);
    }
  }
  return out;
}

const ALL: Game[] = [...RUN_1, ...RUN_2, ...TUNE, ...TRAIN, ...RUSH, ...TRUST, ...CASES];
export const GAMES: Game[] = PLACES.flatMap((p) => mix(ALL.filter((g) => g.place === p.id)));

export const getGame = (id: string) => GAMES.find((g) => g.id === id);

/** What a card needs, without the game's content, so the games page stays small. */
export interface GameCard {
  id: string;
  kind: GameKind;
  place: Place;
  title: string;
  blurb: string;
}
export const gameCards = (): GameCard[] => GAMES.map(({ id, kind, place, title, blurb }) => ({ id, kind, place, title, blurb }));

/** The next game in the list, going back to the first after the last. */
export function nextGame(id: string): GameCard {
  const { id: nextId, kind, place, title, blurb } = GAMES[(GAMES.findIndex((g) => g.id === id) + 1) % GAMES.length];
  return { id: nextId, kind, place, title, blurb };
}
