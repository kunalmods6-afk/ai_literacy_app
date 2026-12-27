// Lesson pictures that look like something on a screen: a chat, a post, search results, an app asking
// for permission, a small table. They are pictures, so nothing in them can be clicked.

import type { CSSProperties, ReactNode } from "react";
import type { Cell, Figure, Mark, Tint } from "@/core/figures/types";
import Icon from "./icons";
import { Marked, MarkIcon, nth } from "./parts";

type Of<K extends Figure["kind"]> = Extract<Figure, { kind: K }>;

const small = "text-[0.8125rem] leading-snug";

export function Chat({ lines }: Of<"chat">) {
  return (
    <ol className="space-y-3">
      {lines.map((l, i) => (
        <li key={i} className={`fig-step flex flex-col ${l.you ? "items-end" : "items-start"} ${l.faded ? "opacity-45" : ""}`} style={nth(i)}>
          {(i === 0 || lines[i - 1].who !== l.who) && <span className={`mx-1 mb-1 font-medium text-muted ${small}`}>{l.who}</span>}
          <span className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-[0.9375rem] leading-snug text-pretty ${l.you ? "unit-panel rounded-br-md" : "rounded-bl-md bg-fill"}`}>
            <Marked text={l.text} />
          </span>
        </li>
      ))}
    </ol>
  );
}

/** One message, with a bracket under each part that matters. */
export function Parts({ from, parts, mark }: Of<"parts">) {
  const bad = mark === "bad";
  return (
    <div>
      {from && <p className={`mb-3 font-medium text-muted ${small}`}>{from}</p>}
      <p className="flex flex-wrap items-start gap-x-3 gap-y-4 text-lg leading-snug font-medium">
        {parts.map((p, i) => (
          <span key={p.text} className="fig-step inline-flex flex-col" style={nth(i)}>
            <span className="px-0.5">{p.text}</span>
            {p.label && (
              <>
                <span className={`mt-1.5 h-2 rounded-b border-2 border-t-0 ${bad ? "border-warn" : "border-[var(--unit)]"}`} aria-hidden />
                <span className={`mt-1 text-center font-semibold ${small} ${bad ? "text-warn" : ""}`}>{p.label}</span>
              </>
            )}
          </span>
        ))}
      </p>
    </div>
  );
}

export function Ask({ app, icon, title, detail, options }: Of<"ask">) {
  return (
    <div className="mx-auto max-w-[19.5rem] rounded-2xl bg-surface-raised px-5 pt-5 pb-3 text-center ring-1 ring-line-strong">
      <span className={`flex items-center justify-center gap-2 font-medium text-muted ${small}`}>
        <Icon name={icon} className="h-6 w-6" />
        {app}
      </span>
      <p className="mt-2.5 leading-snug font-semibold text-balance">{title}</p>
      {detail && <p className={`mt-1 text-muted ${small}`}>{detail}</p>}
      <ul className="mt-4 divide-y divide-line border-t border-line text-[0.9375rem]">
        {options.map((o, i) => (
          <li key={o.text} className={`fig-step flex items-center justify-center gap-2 py-2.5 ${o.best ? "font-semibold" : ""}`} style={nth(i)}>
            {o.best && <MarkIcon mark="good" />}
            {o.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Address({ items }: Of<"address">) {
  return (
    <ul className="space-y-4">
      {items.map((it, i) => (
        <li key={it.key} className="fig-step" style={nth(i)}>
          <span className="flex items-center gap-2.5 rounded-full bg-fill px-4 py-2.5 text-[0.8125rem] @sm:text-[0.9375rem]">
            <Icon name="lock" className="h-4 w-4" tint="gray" />
            <span className="min-w-0 break-all text-muted">
              {it.start}
              <span className={`font-semibold ${it.ok ? "text-ink" : "rounded bg-warn-soft py-0.5 text-warn"}`}>{it.key}</span>
              {it.end}
            </span>
          </span>
          <span className="mt-1.5 flex items-center gap-2 pl-4 text-[0.875rem]">
            <MarkIcon mark={it.ok ? "good" : "bad"} className="h-4.5 w-4.5" />
            {it.says}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A post, and what to ask before believing or sharing it. */
export function Post({ name, about, text, icon, asks }: Of<"post">) {
  return (
    <div className="grid items-center gap-5 @sm:grid-cols-2">
      <div className="fig-step overflow-hidden rounded-2xl bg-surface-raised ring-1 ring-line-strong" style={nth(0)}>
        <span className="flex items-center gap-2.5 px-3.5 pt-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-fill">
            <Icon name="person" className="h-5 w-5" tint="gray" />
          </span>
          <span className="leading-tight">
            <span className="block text-[0.9375rem] font-semibold">{name}</span>
            <span className={`block text-muted ${small}`}>{about}</span>
          </span>
        </span>
        <p className="px-3.5 pt-2 pb-3 text-[0.9375rem] leading-snug">{text}</p>
        <span className="unit-panel flex h-24 items-center justify-center" aria-hidden>
          <Icon name={icon} className="h-13 w-13" />
        </span>
      </div>
      <ul className="space-y-3">
        {asks.map((a, i) => (
          <li key={a} className="fig-step flex items-start gap-3 text-[0.9375rem] leading-snug" style={nth(i + 1)}>
            <span className="mt-[0.4375rem] h-2 w-2 shrink-0 rounded-full bg-[var(--unit)]" aria-hidden />
            {a}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Results({ query, items }: Of<"results">) {
  return (
    <div>
      <p className="flex items-center gap-2.5 rounded-full bg-fill px-4 py-2.5 text-[0.9375rem] font-medium">
        <Icon name="magnifier" className="h-5 w-5" />
        {query}
      </p>
      <ol className="mt-1 divide-y divide-line">
        {items.map((r, i) => (
          <li key={r.title} className="fig-step grid gap-x-4 py-3 last:pb-0 @sm:grid-cols-[minmax(0,1fr)_10.5rem] @sm:items-center" style={nth(i)}>
            <span>
              {r.badge && <span className={`mb-1 inline-block rounded-md bg-accent-soft px-2 py-0.5 font-semibold text-accent-strong ${small}`}>{r.badge}</span>}
              <span className="block text-[0.9375rem] leading-snug font-semibold">{r.title}</span>
              <span className={`block text-muted ${small}`}>{r.from}</span>
            </span>
            {r.why && <span className={`mt-1 border-l-2 border-[var(--unit)] pl-2.5 @sm:mt-0 ${small}`}>{r.why}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** A page of writing. Empty lines are drawn as gray bars, and the lines that matter get a label. */
export function Document({ title, lines }: Of<"document">) {
  return (
    <div className="rounded-xl bg-surface-raised px-4 py-4 ring-1 ring-line-strong @sm:px-5">
      <p className="font-semibold">{title}</p>
      <ul className="mt-3 space-y-2.5">
        {lines.map((l, i) =>
          l.text ? (
            <li key={i} className="fig-step grid items-baseline gap-x-4 gap-y-0.5 @sm:grid-cols-[minmax(0,1fr)_7.5rem]" style={nth(i)}>
              <span className="text-[0.9375rem] leading-snug">{l.note ? <mark className="fig-mark">{l.text}</mark> : l.text}</span>
              {l.note && <span className={`font-semibold ${small}`}>← {l.note}</span>}
            </li>
          ) : (
            <li key={i} className="h-2.5 rounded-full bg-fill-strong" style={{ width: `${[96, 90, 62][i % 3]}%` }} aria-hidden />
          ),
        )}
      </ul>
    </div>
  );
}

export function Table({ head, rows }: Of<"table">) {
  const show = (c: string | Cell) => {
    if (typeof c === "string") return c;
    return (
      <span className="flex items-start gap-1 @xs:gap-1.5 @sm:gap-2">
        {c.mark && <MarkIcon mark={c.mark} className="mt-px h-4.5 w-4.5" />}
        <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          {c.text}
          {c.tag && <span className={`rounded-md bg-warn-soft px-1.5 py-0.5 font-medium text-warn ${small}`}>{c.tag}</span>}
        </span>
      </span>
    );
  };
  return (
    <table className="w-full border-collapse text-left text-[0.9375rem] leading-snug">
      <thead>
        <tr className="border-b-2 border-line-strong">
          {head.map((h, i) => (
            <th key={i} scope="col" className={`pr-2 pb-2 align-bottom font-semibold text-muted last:pr-0 @xs:pr-3 ${small}`}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, r) => (
          <tr key={r} className="fig-step border-b border-line last:border-0" style={nth(r)}>
            {row.map((c, i) => (
              <td key={i} className={`py-2.5 pr-2 align-middle last:pr-0 @xs:pr-3 ${i === 0 ? "font-medium" : ""}`}>
                {show(c)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ---------------------------------------------------------------- photos

/** Photos keep their own colors in both themes, like real photos. */
const PLACES = {
  plain: ["#eceae6", null],
  grass: ["#bfe0f5", <path key="g" d="M0 64 Q25 57 52 62 T100 60 V100 H0 Z" fill="#7cb950" />],
  snow: ["#cfe0ee", <path key="s" d="M0 66 Q30 56 58 64 T100 60 V100 H0 Z" fill="#ffffff" />],
  beach: ["#c5e6f7", <g key="b"><path d="M0 48 H100 V66 H0 Z" fill="#4aa7cf" /><path d="M0 64 Q30 58 60 64 T100 62 V100 H0 Z" fill="#f0d9a6" /></g>],
  night: ["#1f2a4d", <g key="n"><circle cx="80" cy="20" r="9" fill="#f3e9c4" /><circle cx="85" cy="17" r="8" fill="#1f2a4d" /><path d="M0 68 Q30 62 60 67 T100 65 V100 H0 Z" fill="#141d3a" /></g>],
  room: ["#ecd9c3", <g key="r"><rect y="70" width="100" height="30" fill="#b98a5e" /><rect x="12" y="14" width="26" height="24" fill="#d5b896" /></g>],
} as const;

const NATURAL: Partial<Record<string, string>> = { dog: "#8f5a33", cat: "#d97b2e", wolf: "#5f6b7a", bird: "#2c62c9", fish: "#e2703a", bottle: "#2f8f7a", person: "#3f4a63", child: "#3f4a63", can: "#8a94a3", car: "#c23b3b", tree: "#3f8a3a" };
const TINTS: Record<Tint, string> = { red: "#cf4034", green: "#5c9f38", yellow: "#e0a90a", orange: "#ea8026", gray: "#76808f" };

type PicData = Of<"photos">["rows"][number]["pics"][number];

function Photo({ pic }: { pic: PicData }) {
  const [sky, ground] = PLACES[pic.on];
  const night = pic.on === "night";
  const color = pic.tint ? TINTS[pic.tint] : (pic.thing && NATURAL[pic.thing]) || "#4b5568";
  const how = { far: "translate(56 44) scale(0.42)", sideways: "translate(22 88) rotate(-90) scale(1.25)", flat: "translate(20 58) scale(1.25 0.55)" };
  return (
    <svg viewBox="0 0 100 100" className="block w-full rounded-xl" aria-hidden>
      <rect width="100" height="100" fill={sky} />
      {ground}
      {pic.thing && (
        <g transform={pic.look ? how[pic.look] : "translate(20 24) scale(1.25)"} opacity={night ? 0.82 : 1}>
          <Icon name={pic.thing} className="" size={48} style={{ color: night ? `color-mix(in srgb, ${color} 55%, #6b7bb0)` : color, "--art2": `color-mix(in srgb, ${color} 55%, ${night ? "#8b97c4" : "#ffffff"})`, "--art-bg": night ? "#e6e9f5" : "#ffffff" } as CSSProperties} />
        </g>
      )}
      <rect x="0.5" y="0.5" width="99" height="99" rx="11" fill="none" stroke="#0b1020" strokeOpacity="0.12" />
    </svg>
  );
}

export function Photos({ rows }: Of<"photos">) {
  return (
    <div className="space-y-5">
      {rows.map((r, i) => (
        <div key={i} className="fig-step" style={nth(i * 2)}>
          {r.label && <p className="mb-2 text-[0.9375rem] font-semibold">{r.label}</p>}
          <div className="grid grid-cols-4 gap-2 @sm:gap-3">
            {r.pics.map((p, k) => (
              <span key={k}>
                <Photo pic={p} />
                {p.tag && (
                  <span className={`mt-1.5 flex items-center justify-center gap-1 font-medium ${small}`}>
                    {p.mark && <MarkIcon mark={p.mark} className="h-4 w-4" />}
                    {p.tag}
                  </span>
                )}
              </span>
            ))}
            {r.says && <p className={`self-center text-[0.9375rem] leading-snug ${r.pics.length < 4 ? "col-span-3" : "col-span-4"}`}>{r.says}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

/** One yes-or-no question, and the two piles it makes. */
export function Split({ splits }: Of<"split">) {
  return (
    <div className="space-y-5">
      {splits.map((s, i) => (
        <div key={s.ask} className="fig-step" style={nth(i * 2)}>
          <p className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold">{s.ask}</span>
            {s.says && (
              <span className="flex items-center gap-1.5 text-[0.9375rem] text-muted @sm:ml-auto">
                {s.mark && <MarkIcon mark={s.mark} className="h-4.5 w-4.5" />}
                {s.says}
              </span>
            )}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {([["Yes", s.yes], ["No", s.no]] as const).map(([word, piles]) => (
              <div key={word} className="min-h-18 rounded-xl bg-fill px-3 py-2">
                <span className={`font-semibold text-muted ${small}`}>{word}</span>
                <span className="mt-1 flex flex-wrap gap-1">
                  {piles.length === 0 && <span className={`text-muted ${small}`}>nothing</span>}
                  {piles.flatMap(([icon, tint, n], p) => Array.from({ length: n }, (_, k) => <Icon key={`${p}-${k}`} name={icon} tint={tint} className="h-6.5 w-6.5" />))}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** For the verdict beside a row of words. */
export function Verdict({ mark, children }: { mark?: Mark; children: ReactNode }) {
  return (
    <p className="mt-2 flex items-center gap-2 text-[0.9375rem] leading-snug text-muted">
      {mark && <MarkIcon mark={mark} className="h-4.5 w-4.5" />}
      {children}
    </p>
  );
}

