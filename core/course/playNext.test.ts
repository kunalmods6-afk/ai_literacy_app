import { describe, expect, it } from "vitest";
import { courseOutline } from "./outline";
import { playAfter } from "./playNext";

const lessons = courseOutline().lessons.map((l) => l.id);

describe("what to play after a lesson", () => {
  it("points at real games and labs", () => {
    // playAfter throws if a pick doesn't exist.
    const cards = lessons.map(playAfter);
    expect(cards.filter(Boolean).length).toBeGreaterThan(140);
    for (const c of cards) if (c) expect(c.href).toMatch(/^\/(games|lab)\/[a-z-]+$/);
  });

  it("uses the lab made for a lesson, or the game written for it", () => {
    expect(playAfter("10.1")).toMatchObject({ type: "lab", id: "maze" });
    expect(playAfter("7.3")).toMatchObject({ type: "game", id: "spam-filter" });
  });

  it("doesn't suggest the same game twice in a row", () => {
    const labs = new Set(["draw", "maze", "words", "groups"]);
    lessons.forEach((id, i) => {
      const now = playAfter(id)?.id;
      if (i > 0 && now && !labs.has(now)) expect(now, id).not.toBe(playAfter(lessons[i - 1])?.id);
    });
  });
});
