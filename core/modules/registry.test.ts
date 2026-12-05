import { describe, expect, it } from "vitest";
import { COURSE_MODULES, MODULES } from "./registry";

describe("course modules", () => {
  it("puts every lesson in exactly one module", () => {
    const ids = COURSE_MODULES.flatMap((m) => m.lessons.map((l) => l.id));
    expect([...ids].sort()).toEqual(MODULES.map((m) => m.id).sort());
  });

  it("numbers lessons 1, 2, 3... in order", () => {
    for (const m of COURSE_MODULES) {
      expect(m.lessons.map((l) => l.number)).toEqual(m.lessons.map((_, i) => i + 1));
    }
  });
});
