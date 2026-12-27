import { describe, expect, it } from "vitest";
import { MODULES } from "../modules/registry";
import { getLesson } from "./catalog";
import { GLOSSARY } from "./glossary";

describe("glossary", () => {
  it("links every term to a lesson that exists", () => {
    for (const g of GLOSSARY) {
      const [m, l] = g.lesson.split(".").map(Number);
      const exists = m === 1 ? l >= 1 && l <= MODULES.length : !!getLesson(m, l);
      expect(exists, `${g.term} -> ${g.lesson}`).toBe(true);
    }
  });

  it("has unique terms in alphabetical order", () => {
    const terms = GLOSSARY.map((g) => g.term.toLowerCase());
    expect(new Set(terms).size).toBe(terms.length);
    expect(terms).toEqual([...terms].sort((a, b) => a.localeCompare(b)));
  });

  it("keeps meanings short", () => {
    for (const g of GLOSSARY) expect(g.meaning.length, g.term).toBeLessThan(170);
  });
});
