// Lesson pictures made of icons, boxes and arrows: steps in order, loops, comparisons, decision
// trees, networks. Each one gets its content from core/figures.

import type { Branch, Figure, Item } from "@/core/figures/types";
import Icon from "./icons";
import { Arrow, MarkIcon, nth, Tile, Words } from "./parts";

type Of<K extends Figure["kind"]> = Extract<Figure, { kind: K }>;

const line = { fill: "none", vectorEffect: "non-scaling-stroke" as const, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Left to right with arrows; top to bottom on a phone. With `back`, the last one leads to the first. */
export function Flow({ items, back }: Of<"flow">) {
  const four = items.length > 3;
  return (
    <div>
      <ol className="grid gap-y-1 @sm:auto-cols-fr @sm:grid-flow-col @sm:gap-x-0">
        {items.map((it, i) => (
          <li key={i} className="fig-step relative flex items-center gap-4 pb-7 last:pb-0 @sm:flex-col @sm:gap-3 @sm:px-1 @sm:pb-0 @sm:text-center" style={nth(i)}>
            <Tile icon={it.icon} size={four ? "h-14 w-14 @sm:h-16 @sm:w-16" : "h-14 w-14 @sm:h-19 @sm:w-19"} art={four ? "h-8 w-8 @sm:h-9 @sm:w-9" : "h-8 w-8 @sm:h-11 @sm:w-11"} />
            <Words label={it.label} detail={it.detail} />
            {i < items.length - 1 && (
              <>
                <Arrow down className="absolute bottom-1 left-[1.375rem] h-5 @sm:hidden" />
                <Arrow className={`absolute hidden @sm:block ${four ? "top-[1.625rem] left-[calc(50%+2.5rem)] w-[calc(100%-5rem)]" : "top-8 left-[calc(50%+3rem)] w-[calc(100%-6rem)]"}`} />
              </>
            )}
          </li>
        ))}
      </ol>
      {back && (
        <div className="fig-step mt-4 flex items-center gap-2 text-[0.8125rem] font-medium text-muted" style={nth(items.length)}>
          <span className="fig-line relative hidden h-5 flex-1 rounded-bl-xl border-b-2 border-l-2 border-current @sm:block" style={{ marginLeft: `calc(${50 / items.length}% - 1px)` }} aria-hidden>
            <svg viewBox="0 0 12 12" className="absolute -top-1.5 -left-[7px] h-3 w-3 -rotate-90" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 1.5 L10.5 6 L6 10.5" />
            </svg>
          </span>
          <svg viewBox="0 0 24 24" className="fig-line h-5 w-5 @sm:hidden" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12 a7 7 0 1 0 2.5 -5.4 M7.5 2.5 V7 H12" />
          </svg>
          <span className="@sm:-mb-5">{back}</span>
          <span className="fig-line hidden h-5 flex-1 rounded-br-xl border-r-2 border-b-2 border-current @sm:block" style={{ marginRight: `calc(${50 / items.length}% - 1px)` }} aria-hidden />
        </div>
      )}
    </div>
  );
}

export function Cards({ items }: Of<"cards">) {
  const plain = items.every((it) => !it.detail);
  if (plain || items.length === 3) {
    const cols = items.length === 4 ? "@sm:grid-cols-4" : "@sm:grid-cols-3";
    return (
      <ul className={`grid gap-x-3 gap-y-5 ${plain ? "grid-cols-2" : ""} ${cols}`}>
        {items.map((it, i) => (
          <li key={i} className={`fig-step flex gap-3 ${plain ? "flex-col items-center text-center" : "items-center @sm:flex-col @sm:text-center"}`} style={nth(i)}>
            <Tile icon={it.icon} />
            <Words label={it.label} detail={it.detail} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="grid gap-x-5 gap-y-4 @sm:grid-cols-2">
      {items.map((it, i) => (
        <li key={i} className="fig-step flex items-center gap-3" style={nth(i)}>
          <Tile icon={it.icon} size="h-13 w-13" art="h-7.5 w-7.5" />
          <Words label={it.label} detail={it.detail} />
        </li>
      ))}
    </ul>
  );
}

/** Two cards side by side. Not inside another card. */
export function Versus({ sides }: Of<"versus">) {
  return (
    <div className="grid gap-3 @sm:grid-cols-2">
      {sides.map((s, i) => (
        <div key={i} className="fig-step rounded-3xl bg-surface p-5 shadow-elev" style={nth(i * 2)}>
          {/* Icon beside the title on phones, above it when there's room for two columns. */}
          <div className="flex items-center gap-3 @sm:block">
            {s.icon && <Tile icon={s.icon} size="h-11 w-11 @sm:h-14 @sm:w-14" art="h-6.5 w-6.5 @sm:h-8 @sm:w-8" quiet={s.mark === "bad"} />}
            <p className={`leading-snug font-semibold text-balance ${s.icon ? "@sm:mt-4" : ""}`}>
              {s.title}
              {s.mark && <MarkIcon mark={s.mark} className="ml-2 inline-block h-5 w-5 align-[-0.22em]" />}
            </p>
          </div>
          <ul className="mt-2.5 space-y-1.5 text-[0.9375rem] leading-snug @sm:mt-2">
            {s.lines.map((l) => (
              <li key={l} className="text-muted">
                {l}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Checks({ title, items }: Of<"checks">) {
  return (
    <div>
      {title && <p className="mb-3.5 font-semibold">{title}</p>}
      <ul className="space-y-3">
        {items.map((it, i) => (
          <li key={it.text} className="fig-step flex items-start gap-3 leading-snug" style={nth(i)}>
            <MarkIcon mark={it.ok ? "good" : "bad"} className="mt-px h-5.5 w-5.5" />
            <span>
              <span className="sr-only">{it.ok ? "Yes: " : "No: "}</span>
              {it.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Steps({ items }: Of<"steps">) {
  return (
    <ol>
      {items.map((it, i) => (
        <li key={it.label} className="fig-step relative flex gap-4 pb-4 last:pb-0" style={nth(i)}>
          {i < items.length - 1 && <span className="absolute top-8 bottom-0 left-[0.9375rem] w-0.5 bg-line" aria-hidden />}
          <span className="unit-panel relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[0.9375rem] font-semibold" aria-hidden>
            {i + 1}
          </span>
          <Words label={it.label} detail={it.detail} className="pt-[0.3125rem]" />
        </li>
      ))}
    </ol>
  );
}

/** One thing on top, and everything that belongs to it below. */
export function Hub({ center, items }: Of<"hub">) {
  const at = (i: number) => ((i + 0.5) / items.length) * 100;
  return (
    <div className="flex flex-col items-center">
      <div className="fig-step flex items-center gap-3" style={nth(0)}>
        <Tile icon={center.icon} size="h-15 w-15" art="h-9 w-9" />
        <Words label={center.label} detail={center.detail} />
      </div>
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="fig-line my-2 hidden h-9 w-full @sm:block" aria-hidden>
        {items.map((_, i) => (
          <path key={i} d={`M50 0 C50 18 ${at(i)} 8 ${at(i)} 30`} {...line} stroke="currentColor" strokeWidth="2" className="fig-step" style={nth(i)} />
        ))}
      </svg>
      <ul className={`mt-5 flex w-full flex-wrap justify-center gap-y-4 @sm:mt-0 @sm:flex-nowrap ${items.length % 2 ? "[&>li]:basis-1/3" : "[&>li]:basis-1/2"} @sm:[&>li]:flex-1`}>
        {items.map((it, i) => (
          <li key={it.label} className="fig-step flex flex-col items-center gap-2.5 px-1.5 text-center" style={nth(i + 1)}>
            <Tile icon={it.icon} size="h-13 w-13" art="h-7.5 w-7.5" />
            <Words label={it.label} detail={it.detail} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Ladder({ items, top, bottom }: Of<"ladder">) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center justify-between py-1 text-[0.8125rem] font-medium text-muted" aria-hidden>
        <span>{top}</span>
        <span className="relative my-2 w-0.5 flex-1 bg-line-strong">
          <svg viewBox="0 0 12 12" className="absolute -top-1 -left-[5px] h-3 w-3 -rotate-90 text-line-strong" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 1.5 L10.5 6 L6 10.5" />
          </svg>
        </span>
        <span>{bottom}</span>
      </div>
      <ol className="flex-1 space-y-1.5">
        {items.map((it, i) => (
          <li key={it.label} className="fig-step rounded-xl px-4 py-2.5" style={{ ...nth(i), background: `color-mix(in srgb, var(--unit) ${[52, 34, 20, 9][i]}%, var(--surface))` }}>
            <span className="block text-[0.9375rem] leading-snug font-semibold">{it.label}</span>
            <span className="block text-[0.8125rem] leading-snug">{it.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const leaves = (b?: Branch): number => (b?.ask ? leaves(b.yes) + leaves(b.no) : 1);

/** Yes goes left, no goes right. */
export function Tree({ root }: Of<"tree">) {
  return <TreeNode node={root} depth={0} />;
}
function TreeNode({ node, depth }: { node: Branch; depth: number }) {
  if (!node.ask) {
    return (
      <div className="fig-step flex flex-col items-center gap-1.5 px-0.5 text-center" style={nth(depth * 2)}>
        {node.icon && <Tile icon={node.icon} size="h-12 w-12" art="h-7 w-7" />}
        <span className="text-[0.8125rem] leading-tight font-semibold text-balance">{node.label}</span>
      </div>
    );
  }
  const [a, b] = [leaves(node.yes), leaves(node.no)];
  const left = (a / 2 / (a + b)) * 100;
  const right = ((a + b / 2) / (a + b)) * 100;
  return (
    <div className="w-full">
      <p className="fig-step mx-auto w-fit max-w-[19rem] rounded-xl bg-fill px-3.5 py-2 text-center text-[0.9375rem] leading-snug font-semibold text-balance" style={nth(depth * 2)}>
        {node.ask}
      </p>
      <div className="relative h-9" aria-hidden>
        <svg viewBox="0 0 100 36" preserveAspectRatio="none" className="fig-line absolute inset-0 h-full w-full">
          {[left, right].map((x) => (
            <path key={x} d={`M50 0 C50 20 ${x} 14 ${x} 36`} {...line} stroke="currentColor" strokeWidth="2" />
          ))}
        </svg>
        {[["Yes", left], ["No", right]].map(([word, x]) => (
          <span key={word} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 bg-surface px-1.5 text-[0.8125rem] font-semibold text-muted" style={{ left: `${(Number(x) + 50) / 2}%` }}>
            {word}
          </span>
        ))}
      </div>
      <div className="grid items-start" style={{ gridTemplateColumns: `${a}fr ${b}fr` }}>
        {[node.yes, node.no].map((n, i) => (
          <div key={i}>
            <span className="sr-only">{i ? "If no: " : "If yes: "}</span>
            {n && <TreeNode node={n} depth={depth + 1} />}
          </div>
        ))}
      </div>
    </div>
  );
}

/** One hidden reason behind two things that rise together. */
export function Fork({ cause, effects, not }: Of<"fork">) {
  return (
    <div className="flex flex-col items-center">
      <div className="fig-step flex items-center gap-3" style={nth(0)}>
        <Tile icon={cause.icon} size="h-15 w-15" art="h-9 w-9" />
        <Words label={cause.label} />
      </div>
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="my-1.5 h-10 w-full" aria-hidden>
        {[25, 75].map((x) => (
          <path key={x} d={`M50 1 C50 18 ${x} 8 ${x} 29`} {...line} stroke="var(--unit)" strokeWidth="3" className="fig-step" />
        ))}
      </svg>
      <div className="grid w-full grid-cols-[1fr_auto_1fr] items-start">
        <Effect item={effects[0]} />
        <span className="fig-step mt-5 flex w-20 flex-col items-center gap-1.5 text-center @sm:w-24" style={nth(3)}>
          <span className="relative flex h-4 w-full items-center justify-center" aria-hidden>
            <span className="absolute inset-x-0 border-t-2 border-dashed border-line-strong" />
            <MarkIcon mark="bad" className="relative h-5 w-5" />
          </span>
          <span className="text-[0.8125rem] leading-tight text-muted">{not}</span>
        </span>
        <Effect item={effects[1]} />
      </div>
    </div>
  );
}
function Effect({ item }: { item: Item }) {
  return (
    <div className="fig-step flex flex-col items-center gap-2.5 text-center" style={nth(2)}>
      <Tile icon={item.icon} size="h-14 w-14" art="h-8 w-8" />
      <Words label={item.label} />
    </div>
  );
}

export function Voices({ items }: Of<"voices">) {
  return (
    <ul className={`grid gap-4 ${items.length === 2 ? "@sm:grid-cols-2" : "@sm:grid-cols-3"}`}>
      {items.map((it, i) => (
        <li key={it.text} className="fig-step flex items-center gap-3 @sm:flex-col @sm:items-start @sm:gap-4" style={nth(i)}>
          <span className="order-2 flex-1 rounded-2xl rounded-bl-sm bg-fill px-4 py-3 text-[0.9375rem] leading-snug @sm:order-none">{it.text}</span>
          <Icon name="person" className={`h-9 w-9 ${["", "opacity-70", "opacity-45"][i]}`} />
        </li>
      ))}
    </ul>
  );
}

/** Reasoning, link by link. Everything after a broken link breaks too. */
export function Chain({ links }: Of<"chain">) {
  return (
    <ol>
      {links.map((l, i) => (
        <li key={l.text} className="fig-step relative flex items-center gap-4 pb-4 last:pb-0" style={nth(i)}>
          {i < links.length - 1 && <span className={`absolute top-8 bottom-0 left-[0.6875rem] ${links[i + 1].ok ? "border-l-2 border-line-strong" : "border-l-2 border-dashed border-warn"}`} aria-hidden />}
          <MarkIcon mark={l.ok ? "good" : "bad"} className="h-6 w-6" />
          <span className={`flex-1 rounded-xl px-4 py-2 text-[0.9375rem] ${l.ok ? "bg-fill" : "bg-warn-soft"}`}>
            <span className="sr-only">{l.ok ? "Good link: " : "Broken link: "}</span>
            {l.text}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Columns of neurons. Filled ones are switched on. */
export function Net({ layers }: Of<"net">) {
  const W = 400;
  const H = 150;
  const x = (l: number) => ((l + 0.5) / layers.length) * W;
  const y = (n: number, size: number) => H / 2 + (n - (size - 1) / 2) * 30;
  const on = (l: number, n: number) => [[0, 2, 3], [1, 2], [0, 3], [0]][l]?.includes(n);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="module-art block w-full" aria-hidden>
        {layers.slice(1).map((next, l) =>
          Array.from({ length: layers[l].size }, (_, a) =>
            Array.from({ length: next.size }, (_, b) => {
              const lit = on(l, a) && on(l + 1, b);
              return <line key={`${l}${a}${b}`} x1={x(l)} y1={y(a, layers[l].size)} x2={x(l + 1)} y2={y(b, next.size)} stroke={lit ? "currentColor" : "var(--line-strong)"} strokeWidth={lit ? 2.2 : 1.2} />;
            }),
          ),
        )}
        {layers.map((layer, l) =>
          Array.from({ length: layer.size }, (_, n) => <circle key={`${l}${n}`} cx={x(l)} cy={y(n, layer.size)} r="10" fill={on(l, n) ? "currentColor" : "var(--surface)"} stroke="currentColor" strokeWidth="2.5" />),
        )}
      </svg>
      <ul className="mt-3 grid auto-cols-fr grid-flow-col text-center">
        {layers.map((l) => (
          <li key={l.label}>
            <Words label={l.label} detail={l.detail} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Inputs times weights, added up, compared with the threshold. */
export function Neuron({ inputs, need, yes, no }: Of<"neuron">) {
  const total = inputs.reduce((sum, i) => sum + (i.on ? i.weight : 0), 0);
  const fires = total >= need;
  const sign = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");
  return (
    <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(2rem,0.6fr)_auto] items-center">
      <ul className="space-y-2.5">
        {inputs.map((inp, i) => (
          <li key={inp.label} className={`fig-step flex h-12 items-center justify-between gap-2 rounded-xl bg-fill pr-2 pl-3.5 text-[0.9375rem] leading-tight font-medium ${inp.on ? "" : "opacity-50"}`} style={nth(i)}>
            <span>{inp.label}</span>
            <span className={`rounded-lg px-2 py-1 text-[0.8125rem] font-semibold tabular-nums ${inp.weight > 0 ? "unit-panel" : "bg-warn-soft text-warn"}`}>{inp.on ? sign(inp.weight) : "no"}</span>
          </li>
        ))}
      </ul>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
        {inputs.map((inp, i) => {
          const y = ((i + 0.5) / inputs.length) * 100;
          return <path key={inp.label} d={`M4 ${y} C60 ${y} 40 50 98 50`} {...line} stroke={!inp.on ? "var(--line-strong)" : inp.weight > 0 ? "var(--unit)" : "var(--warn)"} strokeWidth={inp.on ? 1.5 + Math.abs(inp.weight) * 1.3 : 1.5} strokeDasharray={inp.on ? undefined : "3 6"} />;
        })}
      </svg>
      <div className="fig-step flex flex-col items-center gap-2 text-center" style={nth(inputs.length)}>
        <span className={`flex h-21 w-21 flex-col items-center justify-center rounded-full border-4 border-[var(--unit)] ${fires ? "unit-panel" : "bg-surface"}`}>
          <span className="text-2xl leading-none font-semibold tabular-nums">{total}</span>
          <span className="mt-1 text-[0.8125rem] leading-none text-muted">needs {need}</span>
        </span>
        <span className="flex items-center gap-1.5 text-[0.9375rem] leading-tight font-semibold">
          <MarkIcon mark={fires ? "good" : "bad"} />
          {fires ? yes : no}
        </span>
      </div>
    </div>
  );
}

/** A tilted scale: the lower side is the one that weighs more. */
export function Balance({ scales }: Of<"balance">) {
  return (
    <div className="grid gap-x-6 gap-y-7 @sm:grid-cols-2">
      {scales.map((s) => {
        const tilt = s.heavy === "left" ? -9 : 9;
        const drop = 78 * Math.sin((tilt * Math.PI) / 180);
        return (
          <div key={s.title}>
            <p className="text-center font-semibold">{s.title}</p>
            <svg viewBox="0 0 220 112" className="module-art mt-1 block w-full" aria-hidden>
              <path d="M110 22 V102 M84 106 H136" stroke="var(--line-strong)" strokeWidth="5" strokeLinecap="round" />
              <path d="M32 22 H188" stroke="currentColor" strokeWidth="5" strokeLinecap="round" transform={`rotate(${tilt} 110 22)`} />
              <circle cx="110" cy="22" r="6.5" fill="currentColor" />
              {([[33, 22 - drop, s.left.icon, s.heavy === "left"], [187, 22 + drop, s.right.icon, s.heavy === "right"]] as const).map(([x, y, icon, heavy]) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                  <path d="M0 0 L-25 50 M0 0 L25 50" stroke="var(--line-strong)" strokeWidth="1.8" />
                  <svg x="-16" y="17" width="32" height="32" viewBox="0 0 48 48" opacity={heavy ? 1 : 0.55}>
                    <IconInside name={icon} />
                  </svg>
                  <path d="M-30 50 H30 Q26 62 0 62 T-30 50 Z" fill={heavy ? "currentColor" : "var(--art2)"} />
                </g>
              ))}
            </svg>
            <div className="mt-1 grid grid-cols-2 gap-2 text-center">
              <Words label={s.left.label} detail={s.left.detail} />
              <Words label={s.right.label} detail={s.right.detail} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
function IconInside({ name }: { name: Item["icon"] }) {
  return <Icon name={name} className="" />;
}
