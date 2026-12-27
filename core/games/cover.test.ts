import { describe, expect, test } from "vitest";
import { GAMES, gameCards } from "./catalog";
import { coverOf, short } from "./cover";

describe("game covers", () => {
  test("every game has a cover of its own kind, and no two are the same", () => {
    const covers = GAMES.map(coverOf);
    covers.forEach((c, i) => expect(c.kind).toBe(GAMES[i].kind));
    expect(new Set(covers.map((c) => JSON.stringify(c))).size).toBe(GAMES.length);
  });

  test("the games page stays light", () => {
    expect(JSON.stringify(gameCards()).length).toBeLessThan(45_000);
  });

  test("long text is cut at a word", () => {
    expect(short("one two three", 40)).toBe("one two three");
    expect(short("one two, three four", 11)).toBe("one two…");
  });
});
