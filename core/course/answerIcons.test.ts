import { expect, test } from "vitest";
import { DECISIONS } from "../modules/pros-vs-cons/scenarios";
import { COURSE } from "./catalog";

// The screen marks answers right (green check) or wrong (orange cross). An answer whose own picture
// is a check or a cross says the opposite half the time: a red X on the right answer.
test("no answer choice has a check or a cross as its picture", () => {
  const marks = /[✅❌✔✖🚫⛔]/u;
  const choices = COURSE.flatMap((m) => m.lessons).flatMap((l) => {
    const a = l.activity;
    return a.kind === "sort" ? a.bins.map((b) => `${l.id} ${b.emoji} ${b.label}`) : a.kind === "build" ? a.slots.flatMap((s) => s.options.map((o) => `${l.id} ${o.emoji} ${o.text}`)) : [];
  });
  expect([...choices, ...DECISIONS.map((d) => `1.3 ${d.emoji} ${d.label}`)].filter((c) => marks.test(c))).toEqual([]);
});
