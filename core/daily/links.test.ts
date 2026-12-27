import { describe, expect, it } from "vitest";
import { getLesson } from "../course/catalog";
import { MODULES } from "../modules/registry";
import { DAILY_CHALLENGES } from "./challenges";
import { DAILY_LESSON } from "./links";

describe("daily challenge lesson links", () => {
  it("links every challenge to a lesson that exists", () => {
    for (const c of DAILY_CHALLENGES) {
      const id = DAILY_LESSON[c.id];
      expect(id, c.id).toBeDefined();
      const [m, l] = id.split(".").map(Number);
      const exists = m === 1 ? l >= 1 && l <= MODULES.length : !!getLesson(m, l);
      expect(exists, `${c.id} -> ${id}`).toBe(true);
    }
  });

  it("has no links for challenges that don't exist", () => {
    const ids = new Set(DAILY_CHALLENGES.map((c) => c.id));
    for (const key of Object.keys(DAILY_LESSON)) expect(ids.has(key), key).toBe(true);
  });
});
