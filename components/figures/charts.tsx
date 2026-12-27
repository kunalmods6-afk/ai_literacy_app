// Lesson pictures that show amounts: bars, curves, dots on a map, things placed along a line.
// Two series always differ by more than color (shape, dash or a label at the end of the line).

import type { Bar, Figure, IconName, Plot } from "@/core/figures/types";
import Icon from "./icons";
import { MarkIcon, nth } from "./parts";

type Of<K extends Figure["kind"]> = Extract<Figure, { kind: K }>;

const small = "text-[0.8125rem] leading-snug";
/** Keeps a label near `at` percent without letting it run off either end. */
const place = (at: number) => (at < 18 ? { left: `${Math.max(0, at - 4)}%` } : at > 82 ? { right: `${Math.max(0, 96 - at)}%` } : { left: `${at}%`, translate: "-50%" });
const lean = (at: number) => (at < 18 ? "text-left" : at > 82 ? "text-right" : "text-center");

/** Things placed along a line that gets thicker toward "more". */
export function Scale({ from, to, items }: Of<"scale">) {
  return (
    <div>
      <div className="grid pb-2">
        {items.map((it, i) => (
          <span key={it.label} className={`fig-step relative col-start-1 row-start-1 max-w-[31%] self-end text-[0.9375rem] leading-tight font-semibold text-balance ${it.at > 82 ? "justify-self-end" : "justify-self-start"} ${lean(it.at)}`} style={{ ...place(it.at), ...nth(i) }}>
            {it.label}
          </span>
        ))}
      </div>
      <div className="relative h-7">
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
          <path d="M0 9 L100 1 V19 L0 11 Z" fill="color-mix(in srgb, var(--unit) 30%, var(--surface))" />
        </svg>
        {items.map((it) => (
          <span key={it.label} className="absolute top-1/2 h-4.5 w-4.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-surface bg-[var(--unit)]" style={{ left: `${Math.min(97, Math.max(3, it.at))}%` }} aria-hidden />
        ))}
      </div>
      <div className={`mt-2 flex justify-between gap-4 text-muted ${small}`}>
        <span>{from}</span>
        <span className="text-right">{to}</span>
      </div>
    </div>
  );
}

/** What a chatbot learned from, the day its training stopped, and everything after. */
export function Span({ at, before, after, mark, end }: Of<"span">) {
  return (
    <div>
      <div className="relative h-8">
        <span className="absolute bottom-1.5 -translate-x-1/2 text-[0.9375rem] font-semibold whitespace-nowrap" style={{ left: `${at}%` }}>
          {mark}
        </span>
      </div>
      <div className="relative flex h-16 overflow-hidden rounded-xl text-[0.9375rem] leading-tight font-medium">
        <span className="fig-step unit-panel flex items-center justify-center px-3 text-center" style={{ width: `${at}%`, ...nth(0) }}>
          {before}
        </span>
        <span className="fig-step flex flex-1 items-center justify-center rounded-r-xl border-2 border-l-0 border-dashed border-line-strong px-2 text-center text-muted" style={nth(2)}>
          {after}
        </span>
        <span className="absolute inset-y-0 w-1 bg-[var(--unit)]" style={{ left: `calc(${at}% - 2px)` }} aria-hidden />
      </div>
      <p className={`mt-2 text-right text-muted ${small}`}>{end}</p>
    </div>
  );
}

export function Timeline({ items }: Of<"timeline">) {
  return (
    <ol className="grid @sm:auto-cols-fr @sm:grid-flow-col">
      {items.map((it, i) => (
        <li key={it.when} className="fig-step relative pb-5 pl-8 last:pb-0 @sm:pt-8 @sm:pr-4 @sm:pb-0 @sm:pl-0" style={nth(i)}>
          {i < items.length - 1 && <span className="absolute top-3 bottom-0 left-[0.4375rem] w-0.5 bg-line-strong @sm:top-[0.4375rem] @sm:right-0 @sm:bottom-auto @sm:left-2 @sm:h-0.5 @sm:w-auto" aria-hidden />}
          <span className="absolute top-1 left-0 h-4 w-4 rounded-full border-[3px] border-surface bg-[var(--unit)] @sm:top-0" aria-hidden />
          <span className="block font-semibold tabular-nums">{it.when}</span>
          <span className="mt-0.5 block text-[0.875rem] leading-snug text-pretty text-muted">{it.what}</span>
        </li>
      ))}
    </ol>
  );
}

const CW = 420;
const CH = 170;
/** A smooth line through the points. */
export function smooth(pts: [number, number][]) {
  return pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`;
    const [px, py] = pts[i - 1];
    const [bx, by] = pts[i - 2] ?? pts[i - 1];
    const [nx, ny] = pts[i + 1] ?? pts[i];
    return `${d} C${(px + (x - bx) / 6).toFixed(1)} ${(py + (y - by) / 6).toFixed(1)} ${(x - (nx - px) / 6).toFixed(1)} ${(y - (ny - py) / 6).toFixed(1)} ${x} ${y}`;
  }, "");
}

export function Curve({ x, y, lines, spot }: Of<"curve">) {
  const at = (points: number[], i: number): [number, number] => [Math.round((i / (points.length - 1)) * (CW - 12)) + 6, Math.round(CH - 8 - (points[i] / 100) * (CH - 22))];
  const [sx, sy] = spot ? at(lines[spot.line ?? 0].points, spot.at) : [0, 0];
  const spotRight = spot !== undefined && sx + 8 + spot.label.length * 9.4 > CW;
  /** The highest and lowest the line gets behind a label that starts (or ends) at point `i`. */
  const behind = (points: number[], i: number, label: string, left: boolean) => {
    const reach = Math.ceil(((label.length * 9.4) / CW) * (points.length - 1));
    const ys = points.flatMap((_, k) => ((left ? k <= i && k >= i - reach : k >= i && k <= i + reach) ? [at(points, k)[1]] : []));
    return [Math.min(...ys), Math.max(...ys)];
  };
  const above = (y: number) => ({ bottom: `${((CH - y + 7) / CH) * 100}%` });
  const below = (y: number) => ({ top: `${((y + 7) / CH) * 100}%` });
  /** Above a line that rises, below one that falls, unless it would run off the chart. */
  const nameSpot = (l: (typeof lines)[number]) => {
    const last = l.points.length - 1;
    const [high, low] = behind(l.points, last, l.label, true);
    const falls = l.points[last] < l.points[Math.max(0, last - 2)];
    return (falls ? low < CH - 32 : high < 30) ? below(low) : above(high);
  };
  return (
    <div>
      <p className={`mb-1 text-muted ${small}`}>↑ {y}</p>
      <div className="relative">
        <svg viewBox={`0 0 ${CW} ${CH}`} className="block w-full overflow-visible" role="img" aria-label={`Line chart of ${y.toLowerCase()} against ${x.toLowerCase()}. ${lines.map((l) => `${l.label} ${l.points.at(-1)! > l.points[0] ? "rises" : "falls"}`).join(". ")}.`}>
          <path d={`M1 0 V${CH - 1} H${CW}`} fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
          {lines.map((l) => {
            const d = smooth(l.points.map((_, i) => at(l.points, i)));
            return <path key={l.label} d={d} fill="none" stroke={l.soft ? "var(--ink)" : "var(--unit)"} strokeWidth="3" strokeLinecap="round" strokeDasharray={l.soft ? "1 7" : undefined} pathLength={l.soft ? undefined : 1} className={l.soft ? "fig-step" : "fig-draw"} />;
          })}
          {spot && (
            <>
              <path d={`M${sx} ${sy} V${CH - 2}`} stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx={sx} cy={sy} r="7" fill="var(--unit)" stroke="var(--surface)" strokeWidth="3" />
            </>
          )}
        </svg>
        {lines.length > 1 &&
          lines.map((l) => (
            <span key={l.label} className={`absolute right-0 leading-none font-semibold ${small}`} style={nameSpot(l)}>
              {l.label}
            </span>
          ))}
        {spot && (
          <span className={`absolute font-semibold ${small}`} style={{ ...(sy > CH * 0.6 ? above(behind(lines[spot.line ?? 0].points, spot.at, spot.label, spotRight)[0]) : { bottom: "5%" }), ...(spotRight ? { right: `${((CW - sx + 8) / CW) * 100}%` } : { left: `${((sx + 8) / CW) * 100}%` }) }}>
            {spot.label}
          </span>
        )}
      </div>
      <p className={`mt-1.5 text-right text-muted ${small}`}>{x} →</p>
    </div>
  );
}

export function Bars({ panels, top }: Of<"bars">) {
  const max = top ?? Math.max(...panels.flatMap((p) => p.bars.map((b) => b.value)));
  return (
    <div className={`grid gap-x-8 gap-y-5 ${panels.length > 1 ? "@sm:grid-cols-2" : ""}`}>
      {panels.map((p, i) => (
        <div key={i}>
          {p.title && <p className="mb-3 font-semibold">{p.title}</p>}
          <ul className="space-y-3">
            {p.bars.map((b) => (
              <BarRow key={b.label} bar={b} max={max} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
function BarRow({ bar, max }: { bar: Bar; max: number }) {
  const start = ((bar.from ?? 0) / max) * 100;
  const width = (bar.value / max) * 100 - start;
  return (
    <li>
      <span className="flex items-baseline justify-between gap-3 text-[0.9375rem]">
        <span className="font-medium">{bar.label}</span>
        <span className={`tabular-nums ${bar.strong ? "font-semibold" : "text-muted"}`}>{bar.says ?? bar.value}</span>
      </span>
      <span className="mt-1.5 block h-3.5 rounded-full bg-fill" aria-hidden>
        <span
          className="fig-grow block h-full rounded-full"
          style={{ marginLeft: `${start}%`, width: `${width}%`, minWidth: bar.value ? "0.5rem" : 0, background: bar.strong ? "var(--unit)" : "color-mix(in srgb, var(--unit) 42%, var(--surface))" }}
        />
      </span>
    </li>
  );
}

const SHAPES = [
  (x: number, y: number) => <circle cx={x} cy={y} r="6" />,
  (x: number, y: number) => <rect x={x - 5.5} y={y - 5.5} width="11" height="11" rx="2" />,
];
const SHAPE_COLORS = ["var(--unit)", "var(--ink)"];

/** Dots on a map. Two plots side by side when there are two. */
export function Plots({ x, y, plots }: Of<"plots">) {
  const names = [...new Set(plots.flatMap((p) => p.groups.flatMap((g) => g.name ?? [])))];
  const direct = plots.length === 1;
  return (
    <div>
      <div className={`grid items-end gap-3 @sm:gap-4 ${plots.length > 1 ? "grid-cols-2" : ""}`}>
        {plots.map((p, i) => (
          <div key={i}>
            {p.title && <p className="mb-2 text-[0.9375rem] font-semibold">{p.title}</p>}
            {y && <p className={`mb-1 text-muted ${small}`}>↑ {y}</p>}
            <OnePlot plot={p} wide={plots.length === 1} direct={direct} />
            {x && <p className={`mt-1 text-right text-muted ${small}`}>{x} →</p>}
          </div>
        ))}
      </div>
      {!direct && names.length > 1 && (
        <p className={`mt-3 flex gap-5 ${small}`}>
          {names.map((n, i) => (
            <span key={n} className="flex items-center gap-2">
              <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" fill={SHAPE_COLORS[i]} aria-hidden>
                {SHAPES[i](7, 7)}
              </svg>
              {n}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
function OnePlot({ plot, wide, direct }: { plot: Plot; wide: boolean; direct: boolean }) {
  const W = wide ? 420 : 210;
  const H = wide ? 200 : 160;
  const px = (v: number) => (v / 100) * W;
  const py = (v: number) => H - (v / 100) * H;
  const all = plot.groups.flatMap((g) => g.points);
  const { fresh } = plot;
  const near = fresh?.near ? [...all].sort((a, b) => dist(a, fresh.at) - dist(b, fresh.at)).slice(0, fresh.near) : [];
  function dist(a: [number, number], b: [number, number]) {
    return Math.hypot(px(a[0]) - px(b[0]), py(a[1]) - py(b[1]));
  }
  const numbered = plot.groups.some((g) => g.center);
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full rounded-xl bg-surface-raised ring-1 ring-line" aria-hidden>
        {near.map(([a, b]) => (
          <path key={`${a}${b}`} d={`M${px(fresh!.at[0])} ${py(fresh!.at[1])} L${px(a)} ${py(b)}`} stroke="var(--line-strong)" strokeWidth="2" />
        ))}
        {plot.groups.map((g, i) => (
          <g key={i} fill={numbered ? "var(--art2)" : SHAPE_COLORS[i]} className="module-art" stroke="var(--surface)" strokeWidth="1.5">
            {g.center && <Ring x={px(g.center[0])} y={py(g.center[1])} r={Math.max(...g.points.map((p) => dist(p, g.center!))) + 12} w={W} h={H} />}
            {g.points.map(([a, b]) => (
              <g key={`${a}-${b}`}>{SHAPES[numbered ? 0 : i](px(a), py(b))}</g>
            ))}
          </g>
        ))}
        {plot.groups.map(
          (g, i) =>
            g.center && (
              <g key={i} transform={`translate(${px(g.center[0])} ${py(g.center[1])})`}>
                <circle r="12" fill="var(--unit)" stroke="var(--surface)" strokeWidth="2.5" />
                <text textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="600" fill="var(--unit-on)">
                  {i + 1}
                </text>
              </g>
            ),
        )}
        {fresh && (
          <g transform={`translate(${px(fresh.at[0])} ${py(fresh.at[1])})`}>
            <circle r="13" fill="var(--surface)" stroke="var(--warn)" strokeWidth="3" />
            <text textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="600" fill="var(--ink)">
              {fresh.near ? "?" : "!"}
            </text>
          </g>
        )}
      </svg>
      {fresh && (
        <span className={`absolute -translate-y-1/2 font-semibold ${small}`} style={{ left: `calc(${fresh.at[0]}% + 1.25rem)`, top: `${100 - fresh.at[1]}%` }}>
          {fresh.label}
        </span>
      )}
      {direct &&
        plot.groups.map((g) => {
          if (!g.name) return null;
          const mid = g.points.reduce((s, p) => s + p[0], 0) / g.points.length;
          const high = Math.max(...g.points.map((p) => p[1]));
          const low = Math.min(...g.points.map((p) => p[1]));
          const above = high < 84;
          return (
            <span key={g.name} className={`absolute -translate-x-1/2 whitespace-nowrap font-semibold ${small}`} style={{ left: `${mid}%`, ...(above ? { bottom: `${high + 5}%` } : { top: `${100 - low + 5}%` }) }}>
              {g.name}
            </span>
          );
        })}
      {plot.words?.map(([w, a, b], i) => (
        <span key={w} className="fig-step absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 text-[0.9375rem] font-medium" style={{ left: `${a}%`, top: `${100 - b}%`, ...nth(i / 2) }}>
          <span className="h-2 w-2 rounded-full bg-[var(--unit)]" aria-hidden />
          {w}
        </span>
      ))}
    </div>
  );
}

/** The dashed line around a group. A group that fills the plot gets a rounded box instead of a circle. */
function Ring({ x, y, r, w, h }: { x: number; y: number; r: number; w: number; h: number }) {
  const look = { fill: "color-mix(in srgb, var(--unit) 10%, transparent)", stroke: "var(--unit)", strokeWidth: 1.5, strokeDasharray: "4 4" };
  return r > h / 2 ? <rect x="7" y="7" width={w - 14} height={h - 14} rx="26" {...look} /> : <circle cx={x} cy={y} r={r} {...look} />;
}

/** Drawings counted out, so "14 of these and 2 of those" is something you can see. */
export function Tally({ rows }: Of<"tally">) {
  return (
    <ul className="space-y-4.5">
      {rows.map((r, i) => (
        <li key={r.label} className="fig-step" style={nth(i)}>
          <p className="flex flex-wrap items-center gap-x-3 text-[0.9375rem]">
            <span className="font-semibold">{r.label}</span>
            {r.says && (
              <span className="ml-auto flex items-center gap-1.5 text-muted">
                {r.mark && <MarkIcon mark={r.mark} className="h-4.5 w-4.5" />}
                {r.says}
              </span>
            )}
          </p>
          <p className={`mt-2 flex flex-wrap gap-1 ${r.soft ? "opacity-45" : ""}`}>
            <span className="sr-only">{r.n}</span>
            {Array.from({ length: r.n }, (_, k) => (
              <Icon key={k} name={r.icon} className="h-5.5 w-5.5" />
            ))}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Emails lined up by how sure the AI is, and the line that decides which ones go to spam. */
export function Cut({ from, to, low, high, rows, good, bad }: Of<"cut">) {
  return (
    <div className="space-y-5">
      {rows.map((r, i) => (
        <div key={i} className="fig-step" style={nth(i * 2)}>
          {r.title && (
            <p className="mb-2 flex justify-between gap-3 text-[0.9375rem]">
              <span className="font-semibold">{r.title}</span>
              <span className="text-muted">{r.says}</span>
            </p>
          )}
          <div className="relative h-13 overflow-hidden rounded-xl bg-fill">
            <span className="unit-panel absolute inset-y-0 right-0" style={{ left: `${r.line}%` }} aria-hidden />
            <span className={`absolute top-1 left-2.5 text-muted ${small}`}>{low}</span>
            <span className={`absolute top-1 right-2.5 text-muted ${small}`}>{high.length * 1.9 > 100 - r.line ? high.split(" ")[0] : high}</span>
            <span className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ink" style={{ left: `${r.line}%` }} aria-hidden />
            {r.items.map((it) => {
              const wrong = it.bad !== it.at >= r.line;
              return (
                <svg key={it.at} viewBox="0 0 24 24" className="absolute bottom-1 h-5.5 w-5.5 -translate-x-1/2" style={{ left: `${it.at}%` }} aria-hidden>
                  {wrong && <circle cx="12" cy="12" r="10.5" fill="none" stroke="var(--warn)" strokeWidth="2.5" />}
                  {it.bad ? <rect x="7" y="7" width="10" height="10" rx="2" fill="var(--unit)" /> : <circle cx="12" cy="12" r="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.4" />}
                </svg>
              );
            })}
          </div>
          <div className={`relative mt-1 h-4.5 text-muted tabular-nums ${small}`}>
            <span className="absolute left-0">{from}</span>
            <span className="absolute -translate-x-1/2 font-semibold text-ink" style={{ left: `${r.line}%` }}>
              {r.line}%
            </span>
            {r.line < 88 && <span className="absolute right-0">{to}</span>}
          </div>
        </div>
      ))}
      <p className={`flex flex-wrap gap-x-5 gap-y-1 ${small}`}>
        <span className="flex items-center gap-1.5">
          <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden><circle cx="7" cy="7" r="5" fill="none" stroke="var(--ink)" strokeWidth="2.4" /></svg>
          {good}
        </span>
        <span className="flex items-center gap-1.5">
          <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden><rect x="2" y="2" width="10" height="10" rx="2" fill="var(--unit)" /></svg>
          {bad}
        </span>
        {rows.length > 1 && (
          <span className="flex items-center gap-1.5">
            <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden><circle cx="7" cy="7" r="5.5" fill="none" stroke="var(--warn)" strokeWidth="2.5" /></svg>
            in the wrong place
          </span>
        )}
      </p>
    </div>
  );
}

export function Day({ parts }: Of<"day">) {
  const shade = [100, 74, 54, 36, 20];
  const color = (i: number) => `color-mix(in srgb, var(--unit) ${shade[i]}%, var(--surface))`;
  return (
    <div>
      <div className="flex h-12 gap-0.5 overflow-hidden rounded-xl" aria-hidden>
        {parts.map((p, i) => (
          <span key={p.label} className="fig-step" style={{ flex: p.hours, background: color(i), ...nth(i) }} />
        ))}
      </div>
      <ul className="mt-4 grid gap-x-6 gap-y-2 text-[0.9375rem] @sm:grid-cols-2">
        {parts.map((p, i) => (
          <li key={p.label} className="flex items-center gap-2.5">
            <span className="h-3.5 w-3.5 shrink-0 rounded" style={{ background: color(i) }} aria-hidden />
            <span className="flex-1">{p.label}</span>
            <span className="text-muted tabular-nums">{p.hours} h</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Three pixels and the red, green and blue numbers behind each one. */
export function Mix({ pixels }: Of<"mix">) {
  const light = ["#e5484d", "#2f9e58", "#3b6ef0"];
  return (
    <ul className="grid grid-cols-3 gap-4 @sm:gap-6">
      {pixels.map((p, i) => (
        <li key={p.name} className="fig-step" style={nth(i)}>
          <span className="block h-16 rounded-md" style={{ background: `rgb(${p.rgb.join(" ")})` }} aria-hidden />
          <span className="mt-2 block text-[0.9375rem] leading-tight font-semibold">{p.name}</span>
          <span className="mt-2 block space-y-1.5">
            {["Red", "Green", "Blue"].map((c, k) => (
              <span key={c} className={`flex items-center gap-2 tabular-nums ${small}`}>
                <span className="w-3 font-semibold" aria-label={c}>
                  {c[0]}
                </span>
                <span className="h-2 flex-1 rounded-full bg-fill" aria-hidden>
                  <span className="fig-grow block h-full rounded-full" style={{ width: `${(p.rgb[k] / 255) * 100}%`, background: light[k] }} />
                </span>
                <span className="w-6 text-right text-muted">{p.rgb[k]}</span>
              </span>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A sentence with its next word missing, and how likely each word is. */
export function Gap({ before, after, panels }: Of<"gap">) {
  return (
    <div>
      <p className="text-xl leading-snug font-semibold tracking-tight">
        {before} <span className="inline-block w-16 border-b-4 border-[var(--unit)] align-baseline">&nbsp;</span> {after}
      </p>
      <div className={`mt-5 grid gap-x-8 gap-y-5 ${panels.length > 1 ? "@sm:grid-cols-2" : ""}`}>
        {panels.map((p, i) => (
          <div key={i}>
            {p.title && <p className="mb-2.5 text-[0.9375rem] font-semibold">{p.title}</p>}
            <ul className="space-y-2">
              {p.options.map(([word, percent], k) => (
                <li key={word} className="grid grid-cols-[4.75rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-[0.9375rem]">
                  <span className="font-medium">{word}</span>
                  <span className="h-3.5 rounded-full bg-fill" aria-hidden>
                    <span className="fig-grow block h-full rounded-full" style={{ width: `${percent}%`, minWidth: "0.4rem", background: k ? "color-mix(in srgb, var(--unit) 42%, var(--surface))" : "var(--unit)" }} />
                  </span>
                  <span className="text-right text-muted tabular-nums">{percent}%</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The same feed on three days. */
export function Feed({ days }: Of<"feed">) {
  const often = mostCommon(days[days.length - 1].icons);
  return (
    <ul className="grid grid-cols-3 gap-3 @sm:gap-5">
      {days.map((d, i) => (
        <li key={d.when} className="fig-step" style={nth(i * 2)}>
          <p className="mb-2 text-center text-[0.9375rem] font-semibold">{d.when}</p>
          <span className="grid grid-cols-2 gap-1.5 rounded-2xl border-[3px] border-line-strong p-1.5" aria-hidden>
            {d.icons.map((icon, k) => (
              <span key={k} className={`flex aspect-[4/3] items-center justify-center rounded-lg ${icon === often ? "unit-panel" : "bg-fill"}`}>
                <Icon name={icon} className="h-6 w-6" tint={icon === often ? undefined : "gray"} />
              </span>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}
const mostCommon = (icons: IconName[]) => [...icons].sort((a, b) => icons.filter((i) => i === b).length - icons.filter((i) => i === a).length)[0];
