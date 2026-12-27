// What to play after a lesson: a game or a lab about the same idea, shown when the lesson is done.
// Server code calls this and passes one card along, so the lesson page never loads all the games.

import { GAMES, getGame } from "../games/catalog";
import { KIND_INFO } from "../games/rules";
import type { GameKind } from "../games/types";
import { getLab, type LabId } from "../lab/labs";

export interface PlayCard {
  type: "game" | "lab";
  id: string;
  href: string;
  title: string;
  blurb: string;
  /** Which drawing and unit color to use. */
  art: GameKind | number;
  unit: number;
}

// Picked by hand: lessons no game was written for, and a few where another one fits better.
// "lab:draw" means the AI Lab called "draw". A lesson with no good match has none.
const PICKS: Record<string, string> = {
  "1.1": "need-ai",
  "1.2": "video-app",
  "1.3": "robot-or-person",
  "1.4": "lab:draw",
  "2.1": "lab:draw",
  "3.1": "lab:words",
  "3.2": "library-bot",
  "3.5": "private-or-fine",
  "5.2": "hiring-manager",
  "5.3": "robot-or-person",
  "5.4": "bot-or-buddy",
  "6.1": "told-or-guessed",
  "6.4": "recycle-robot",
  "7.1": "sign-reader",
  "7.5": "lab:draw",
  "8.1": "thrift-tagger",
  "8.2": "recycle-robot",
  "8.3": "self-checkout",
  "8.5": "hiring-manager",
  "9.1": "lab:groups",
  "9.2": "lab:groups",
  "9.4": "health-hacks",
  "10.1": "lab:maze",
  "10.2": "lab:maze",
  "10.4": "game-studio",
  "10.5": "advice-bot",
  "11.1": "lab:draw",
  "11.3": "toy-inspector",
  "11.4": "lab:draw",
  "11.5": "robot-report",
  "12.2": "lab:groups",
  "12.3": "lab:words",
  "12.4": "lab:words",
  "13.1": "viral-photos",
  "13.4": "really-sam",
  "13.5": "label-it",
  "14.3": "lab:maze",
  "14.4": "search-summary",
  "16.2": "bus-boss",
  "17.2": "private-or-fine",
  "17.4": "ad-or-not",
  "17.5": "team-tracker",
  "18.1": "lab:words",
  "18.2": "help-or-cheat",
  "18.5": "game-studio",
  "19.1": "green-server",
  "19.5": "smart-farm",
  "20.1": "robotaxi",
  "20.2": "group-chat-admin",
  "20.3": "hiring-manager",
  "20.4": "help-or-cheat",
  "20.5": "tutor-trial",
  "21.5": "trivia-night",
  "22.3": "space-signal",
  "23.1": "lab:maze",
  "23.3": "game-studio",
  "25.1": "label-reader",
  "25.4": "voice-helper",
  "25.5": "handwriting-reader",
  "26.1": "prompt-picker",
  "26.2": "lab:draw",
  "26.4": "need-ai",
  "26.5": "robot-or-person",
  "27.4": "really-sam",
  "27.5": "scam-or-safe",
  "28.2": "too-perfect-star",
  "28.3": "bot-or-buddy",
  "28.4": "help-or-cheat",
  "29.1": "miracle-gadget",
  "29.2": "history-buddy",
  "29.3": "road-guide",
  "29.4": "storm-desk",
  "29.5": "party-planner",
  "30.1": "need-ai",
  "30.2": "bike-counter",
  "30.3": "rash-spotter",
  "30.4": "taco-place",
};

/** A card for "need-ai" or "lab:draw". */
export function playCard(pick: string): PlayCard {
  if (pick.startsWith("lab:")) {
    const lab = getLab(pick.slice(4) as LabId);
    if (!lab) throw new Error(`No lab called ${pick}`);
    return { type: "lab", id: lab.id, href: `/lab/${lab.id}`, title: lab.title, blurb: lab.blurb, art: lab.art, unit: lab.unit };
  }
  const game = getGame(pick);
  if (!game) throw new Error(`No game called ${pick}`);
  return {
    type: "game",
    id: game.id,
    href: `/games/${game.id}`,
    title: game.title,
    blurb: game.blurb,
    art: game.kind,
    unit: KIND_INFO[game.kind].unit,
  };
}

/** What to play after a lesson ("7.3"), or null if nothing really fits. */
export function playAfter(lesson: string): PlayCard | null {
  const pick = PICKS[lesson] ?? GAMES.find((g) => g.lesson === lesson)?.id;
  return pick ? playCard(pick) : null;
}

export interface ModulePlay {
  id: string;
  title: string;
  kind: GameKind;
}

/** The games that go with each module's lessons, for the home page's "Got a few minutes?" list. */
export function modulePlays(lessons: readonly { id: string; module: number }[]): Record<number, ModulePlay[]> {
  const out: Record<number, ModulePlay[]> = {};
  for (const l of lessons) {
    const card = playAfter(l.id);
    if (card?.type !== "game") continue;
    const list = (out[l.module] ??= []);
    if (list.every((p) => p.id !== card.id)) list.push({ id: card.id, title: card.title, kind: card.art as GameKind });
  }
  return out;
}
