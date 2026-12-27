// Short helpers so a picture takes one or two lines to write. They only build plain data.

import type { Bar, Cell, Figure, IconName, Item, Mark, Pic, Place, Said, SceneName, Side, Tint } from "./types";

export type Row = readonly [icon: IconName, label: string, detail?: string];

export const item = ([icon, label, detail]: Row): Item => (detail ? { icon, label, detail } : { icon, label });

export const flow = (rows: Row[], note?: string, back?: string): Figure => ({ kind: "flow", items: rows.map(item), back, note });
export const loop = (back: string, rows: Row[], note?: string): Figure => flow(rows, note, back);
export const cards = (rows: Row[], note?: string): Figure => ({ kind: "cards", items: rows.map(item), note });
export const hub = (center: Row, rows: Row[], note?: string): Figure => ({ kind: "hub", center: item(center), items: rows.map(item), note });

export const side = (icon: IconName | null, title: string, lines: string[], mark?: Mark): Side => ({ icon: icon ?? undefined, title, lines, mark });
export const versus = (a: Side, b: Side, note?: string): Figure => ({ kind: "versus", sides: [a, b], note });

/** "+" starts a yes, "-" starts a no: checks(["+ the topic", "- your address"]). */
export const checks = (lines: string[], note?: string, title?: string): Figure => ({
  kind: "checks",
  title,
  items: lines.map((l) => ({ ok: l[0] === "+", text: l.slice(2) })),
  note,
});
export const steps = (rows: (string | readonly [label: string, detail?: string])[], note?: string): Figure => ({
  kind: "steps",
  items: rows.map((r) => (typeof r === "string" ? { label: r } : { label: r[0], detail: r[1] })),
  note,
});

export const bar = (label: string, value: number, says?: string, strong?: boolean): Bar => ({ label, value, says, strong });
export const bars = (rows: Bar[], note?: string, opts: { top?: number; unit?: string } = {}): Figure => ({ kind: "bars", panels: [{ bars: rows }], ...opts, note });

export const pic = (thing: IconName | null, on: Place, more: Omit<Pic, "thing" | "on"> = {}): Pic => ({ thing, on, ...more });
export const times = <T>(n: number, x: T): T[] => Array.from({ length: n }, () => x);

export const you = (text: string): Said => ({ who: "You", you: true, text });
export const ai = (text: string): Said => ({ who: "Chatbot", text });
export const says = (who: string, text: string): Said => ({ who, text });
export const chat = (lines: Said[], note?: string): Figure => ({ kind: "chat", lines, note });

export const cell = (text: string, mark: Mark, tag?: string): Cell => ({ text, mark, tag });
export const table = (head: string[], rows: (string | Cell)[][], note?: string): Figure => ({ kind: "table", head, rows, note });

export const scene = (name: SceneName, note?: string): Figure => ({ kind: "scene", name, note });
export const pile = (icon: IconName, n: number, tint?: Tint): [IconName, Tint | undefined, number] => [icon, tint, n];
