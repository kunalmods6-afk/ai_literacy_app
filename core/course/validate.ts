// Checks lesson content for mistakes that would break a lesson or confuse a student:
// a quick check with two right answers, a sort card pointing to a bin that doesn't exist,
// a "spot the mistake" text with no mistake in it, and so on.
// catalog.test.ts runs this on every lesson, so a content typo fails `npm test`.

import type { QuickCheck } from "../lesson/types";
import { neuronSolvable } from "./grading";
import { PICTURE_STEPS, SLIDER_STEPS } from "./simPictures";
import type { Activity, ChoiceRound, CourseLesson, CourseModuleDef } from "./types";

function checkQuick(where: string, q: QuickCheck, out: string[]) {
  if (!q.question.trim()) out.push(`${where}: empty question`);
  if (q.options.length < 2) out.push(`${where}: needs at least 2 options`);
  const right = q.options.filter((o) => o.correct).length;
  if (right !== 1) out.push(`${where}: has ${right} right answers (needs exactly 1)`);
  const texts = new Set(q.options.map((o) => o.text));
  if (texts.size !== q.options.length) out.push(`${where}: two options have the same text`);
  for (const o of q.options) {
    if (!o.feedback.trim()) out.push(`${where}: option "${o.text}" has no feedback`);
  }
}

function unique(where: string, ids: string[], out: string[]) {
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) out.push(`${where}: duplicate id "${id}"`);
    seen.add(id);
  }
}

function checkRounds(where: string, rounds: ChoiceRound[], out: string[]) {
  if (rounds.length < 2) out.push(`${where}: needs at least 2 rounds`);
  unique(where, rounds.map((r) => r.id), out);
  rounds.forEach((r) => checkQuick(`${where} round ${r.id}`, r.check, out));
}

export function validateActivity(where: string, a: Activity, out: string[]) {
  switch (a.kind) {
    case "sort": {
      const bins = new Set(a.bins.map((b) => b.id));
      unique(where, a.bins.map((b) => b.id), out);
      unique(where, a.items.map((i) => i.id), out);
      if (a.items.length < 4) out.push(`${where}: sort needs at least 4 cards`);
      for (const it of a.items) {
        if (!bins.has(it.bin)) out.push(`${where}: card ${it.id} points to missing bin "${it.bin}"`);
        if (!it.why.trim()) out.push(`${where}: card ${it.id} has no explanation`);
      }
      for (const b of a.bins) {
        if (!a.items.some((it) => it.bin === b.id)) out.push(`${where}: bin "${b.id}" has no cards`);
      }
      break;
    }
    case "match": {
      unique(where, a.pairs.map((p) => p.id), out);
      if (a.pairs.length < 3) out.push(`${where}: match needs at least 3 pairs`);
      unique(`${where} (right side)`, a.pairs.map((p) => p.right), out);
      break;
    }
    case "predict":
      checkRounds(where, a.rounds, out);
      break;
    case "spot": {
      unique(where, a.rounds.map((r) => r.id), out);
      if (a.rounds.length < 2) out.push(`${where}: needs at least 2 rounds`);
      for (const r of a.rounds) {
        const wrong = r.parts.filter((p) => p.wrong).length;
        if (wrong !== 1) out.push(`${where} round ${r.id}: has ${wrong} wrong parts (needs exactly 1)`);
        if (r.parts.length < 3) out.push(`${where} round ${r.id}: needs at least 3 parts to tap`);
      }
      break;
    }
    case "scenario": {
      unique(where, a.scenes.map((s) => s.id), out);
      if (a.scenes.length < 2) out.push(`${where}: needs at least 2 scenes`);
      for (const s of a.scenes) {
        const best = s.choices.filter((c) => c.best).length;
        if (best !== 1) out.push(`${where} scene ${s.id}: has ${best} best choices (needs exactly 1)`);
        if (s.choices.length < 2) out.push(`${where} scene ${s.id}: needs at least 2 choices`);
      }
      break;
    }
    case "build": {
      unique(where, a.slots.map((s) => s.id), out);
      if (a.slots.length < 2) out.push(`${where}: needs at least 2 parts`);
      for (const s of a.slots) {
        unique(`${where} slot ${s.id}`, s.options.map((o) => o.id), out);
        if (!s.options.some((o) => o.points === 2)) out.push(`${where} slot ${s.id}: no option is worth 2 points`);
        if (s.options.length < 2) out.push(`${where} slot ${s.id}: needs at least 2 options`);
      }
      break;
    }
    case "sim": {
      checkRounds(`${where} questions`, a.questions, out);
      const sim = a.sim;
      if (sim.type === "slider" && sim.states.length !== SLIDER_STEPS[sim.picture]) out.push(`${where}: "${sim.picture}" has ${SLIDER_STEPS[sim.picture]} settings but there are ${sim.states.length} captions`);
      if (sim.type === "stepper") {
        if (sim.frames.length < 3) out.push(`${where}: stepper needs at least 3 frames`);
        if (sim.picture && sim.frames.length !== PICTURE_STEPS[sim.picture]) out.push(`${where}: "${sim.picture}" has ${PICTURE_STEPS[sim.picture]} steps but there are ${sim.frames.length} captions`);
        const bars = sim.frames.map((f) => f.bars?.map((b) => b.label).join() ?? "");
        if (new Set(bars).size > 1) out.push(`${where}: every frame needs the same bars in the same order`);
      }
      if (sim.type === "world" && sim.seeds.length < 2) out.push(`${where}: needs at least 2 seeds`);
      if (sim.type === "chain") {
        if (!sim.nodes[sim.first]) out.push(`${where}: chain start node "${sim.first}" missing`);
        for (const [id, choices] of Object.entries(sim.nodes)) {
          for (const c of choices) {
            if (c.next && !sim.nodes[c.next]) out.push(`${where}: chain node ${id} -> missing "${c.next}"`);
          }
          const sum = choices.reduce((s, c) => s + c.percent, 0);
          if (sum > 100) out.push(`${where}: chain node ${id} chances add up to ${sum}%`);
        }
      }
      if (sim.type === "neuron") {
        const ids = new Set(sim.inputs.map((i) => i.id));
        for (const e of sim.examples) {
          for (const id of e.on) if (!ids.has(id)) out.push(`${where}: example ${e.id} uses missing input "${id}"`);
        }
        if (!neuronSolvable(sim)) out.push(`${where}: no weight setting gets every example right`);
      }
      if (sim.type === "pixel") {
        for (const p of sim.presets) {
          if (p.rows.length !== sim.size || p.rows.some((r) => r.length !== sim.size || /[^01]/.test(r))) {
            out.push(`${where}: preset "${p.name}" isn't a ${sim.size}x${sim.size} grid of 0s and 1s`);
          }
        }
      }
      break;
    }
  }
}

export function validateLesson(moduleNumber: number, lesson: CourseLesson): string[] {
  const out: string[] = [];
  const where = `Lesson ${lesson.id}`;
  if (lesson.id !== `${moduleNumber}.${lesson.number}`) out.push(`${where}: id doesn't match module ${moduleNumber}, lesson ${lesson.number}`);
  if (lesson.goals.length < 1) out.push(`${where}: needs at least one goal`);
  // The guide shows these to parents as "Students can …", so "your design" would be the wrong person.
  for (const goal of lesson.goals) {
    if (/\byou(r|rs|rself)?\b/i.test(goal.replace(/"[^"]*"/g, ""))) out.push(`${where}: goal "${goal}" should say "they", not "you"`);
  }
  if (lesson.takeaways.length < 2) out.push(`${where}: needs at least 2 takeaways`);
  if (lesson.steps.length < 2) out.push(`${where}: needs at least 2 learn steps`);
  unique(where, lesson.steps.map((s) => s.id), out);
  for (const s of lesson.steps) {
    checkQuick(`${where} step ${s.id}`, s.check, out);
    if (s.challenge) checkQuick(`${where} step ${s.id} challenge`, s.challenge, out);
    if (s.body.length === 0) out.push(`${where} step ${s.id}: no text`);
    if (new Set(s.body).size !== s.body.length) out.push(`${where} step ${s.id}: repeated paragraph`);
  }
  validateActivity(`${where} activity`, lesson.activity, out);
  return out;
}

export function validateModule(m: CourseModuleDef): string[] {
  const out: string[] = [];
  m.lessons.forEach((l, i) => {
    if (l.number !== i + 1) out.push(`Module ${m.number}: lesson ${l.id} is in position ${i + 1}`);
    out.push(...validateLesson(m.number, l));
  });
  return out;
}
