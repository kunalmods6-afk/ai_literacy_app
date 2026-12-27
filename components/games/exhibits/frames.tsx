// What each clue in the "Crack the case" games looks like: a photo, a voice message, a video call, a
// shop listing, an email. They're pictures of things, so nothing in them can be clicked.

import type { ReactNode } from "react";
import Icon from "@/components/figures/icons";
import type { IconName } from "@/core/figures/types";
import { Scene, type SceneName } from "./scenes";

const card = "w-full max-w-80 rounded-2xl bg-surface text-left shadow-[0_0_0_1px_var(--line),0_14px_30px_-18px_rgb(20_22_30/0.45)]";
const small = "text-[0.8125rem] leading-snug";
const round = { strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const Lines = ({ widths, className = "" }: { widths: number[]; className?: string }) => (
  <span className={`block space-y-1.5 ${className}`} aria-hidden>
    {widths.map((w, i) => <span key={i} className="block h-1.5 rounded-full bg-fill-strong" style={{ width: `${w}%` }} />)}
  </span>
);

function Face({ icon = "person", className = "h-10 w-10" }: { icon?: IconName; className?: string }) {
  return (
    <span className={`unit-panel grid shrink-0 place-items-center overflow-hidden rounded-full ${className}`} aria-hidden>
      <Icon name={icon} className="h-[62%] w-[62%]" />
    </span>
  );
}

const From = ({ name, note, icon }: { name: string; note: string; icon?: IconName }) => (
  <div className="flex items-center gap-3">
    <Face icon={icon} />
    <p className="min-w-0 leading-tight">
      <span className="block font-semibold">{name}</span>
      <span className={`mt-0.5 block text-muted ${small}`}>{note}</span>
    </p>
  </div>
);

/** A photo, or a video when it has a length. */
export function Shot({ scene, clip }: { scene: SceneName; clip?: string }) {
  return (
    <div className={`${card} p-2`}>
      <div className="overflow-hidden rounded-xl">
        <Scene name={scene} />
      </div>
      {clip && (
        <div className="flex items-center gap-2.5 px-2 pt-2 pb-1 text-[0.75rem] font-medium text-muted tabular-nums" aria-hidden>
          <svg viewBox="0 0 12 12" className="h-3.5 w-3.5 text-[var(--unit)]" fill="currentColor"><path d="M2.4 1 L10.8 6 L2.4 11 Z" /></svg>
          <span className="h-1 flex-1 rounded-full bg-fill-strong"><span className="block h-full w-1/4 rounded-full bg-[var(--unit)]" /></span>
          {clip}
        </div>
      )}
    </div>
  );
}

const WAVE = [5, 9, 14, 8, 18, 24, 15, 9, 20, 28, 17, 10, 6, 13, 22, 26, 14, 8, 17, 23, 12, 7, 15, 10, 5];
export function Voice({ from, text }: { from: string; text: string }) {
  return (
    <div className={`${card} p-4`}>
      <From name={from} note="Voice message" />
      <div className="mt-3.5 flex items-center gap-3 rounded-full bg-fill py-2 pr-4 pl-2" aria-hidden>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--unit)] text-white">
          <svg viewBox="0 0 12 12" className="h-4 w-4" fill="currentColor"><path d="M3.2 1.6 L10.6 6 L3.2 10.4 Z" /></svg>
        </span>
        <svg viewBox="0 0 150 32" className="h-8 min-w-0 flex-1 text-[var(--unit)]">
          {WAVE.map((h, i) => <rect key={i} x={i * 6} y={16 - h / 2} width="3" height={h} rx="1.5" fill="currentColor" opacity={i < 7 ? 1 : 0.4} />)}
        </svg>
        <span className={`text-muted tabular-nums ${small}`}>0:06</span>
      </div>
      <p data-read className="mt-3.5 leading-snug">&ldquo;{text}&rdquo;</p>
    </div>
  );
}

export function Message({ from, note, text }: { from: string; note: string; text: string }) {
  return (
    <div className={`${card} p-4`}>
      <From name={from} note={note} />
      <p data-read className="mt-3.5 w-fit rounded-2xl rounded-tl-md bg-fill px-4 py-3 leading-snug">{text}</p>
    </div>
  );
}

/** A video call. When it's frozen, the picture tears into strips. */
export function Call({ name, text, frozen }: { name: string; text: string; frozen?: boolean }) {
  const shifts = frozen ? [0, 5, -6, 3, -4] : [0];
  const strip = 100 / shifts.length;
  return (
    <div className="w-full max-w-80 overflow-hidden rounded-2xl bg-[#1c2030] text-left text-white shadow-[0_14px_30px_-18px_rgb(20_22_30/0.6)]">
      <div className="relative">
        <svg viewBox="0 0 160 88" className="block w-full" aria-hidden>
          <rect width="160" height="88" fill="#39415c" />
          <rect x="14" y="10" width="34" height="26" rx="2" fill="#4a5474" />
          <rect x="118" y="0" width="30" height="62" fill="#4a5474" />
          {shifts.map((dx, i) => (
            <svg key={i} x="0" y={(i * strip * 88) / 100} width="160" height={(strip * 88) / 100 + 0.4} viewBox={`0 ${(i * strip * 88) / 100} 160 ${(strip * 88) / 100 + 0.4}`} preserveAspectRatio="none">
              <g transform={`translate(${dx} 0)`}>
                <path d="M46 88 V80 C46 64 60 59 80 59 C100 59 114 64 114 80 V88 Z" fill="#6b7fd0" />
                <path d="M74 48 H86 V60 Q80 65 74 60 Z" fill="#d7a37e" />
                <ellipse cx="80" cy="37" rx="15" ry="18" fill="#d7a37e" />
                <path d="M63.5 37 C61 11 99 11 96.5 37 C94 29 88 25.5 80 25.5 C72 25.5 66 29 63.5 37 Z" fill="#2c2320" />
                <circle cx="74.5" cy="38" r="1.7" fill="#2a2320" />
                <circle cx="85.5" cy="38" r="1.7" fill="#2a2320" />
                <path d="M75.5 46.5 Q80 49.5 84.5 46.5" fill="none" stroke="#2a2320" strokeWidth="1.6" {...round} />
              </g>
            </svg>
          ))}
        </svg>
        <p className={`absolute top-2.5 left-3 rounded-full bg-[rgb(16_18_26/0.6)] px-2.5 py-0.5 font-medium ${small}`}>{name}</p>
        {frozen && <p className={`absolute top-2.5 right-3 rounded-full bg-[rgb(16_18_26/0.6)] px-2.5 py-0.5 ${small}`}>Weak signal</p>}
      </div>
      <p data-read className="px-4 pt-3 leading-snug">&ldquo;{text}&rdquo;</p>
      <div className="flex justify-center gap-3 pt-3 pb-3.5" aria-hidden>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15">
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" {...round}><rect x="5.8" y="1.8" width="4.4" height="7.4" rx="2.2" fill="currentColor" stroke="none" /><path d="M3.4 7.4 a4.6 4.6 0 0 0 9.2 0 M8 12 V14.2" /></svg>
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15">
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor"><rect x="1.6" y="4" width="8.6" height="8" rx="1.8" /><path d="M11.2 7 L14.6 4.8 V11.2 L11.2 9 Z" /></svg>
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#e5484d]">
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor"><path d="M1.6 9.6 C4.8 5.6 11.2 5.6 14.4 9.6 L12.6 11.8 L10.2 10.6 V8.9 Q8 8.2 5.8 8.9 V10.6 L3.4 11.8 Z" /></svg>
        </span>
      </div>
    </div>
  );
}

/** A screenshot from a phone. The time in the corner is worth a look. */
export function Phone({ time, title, children }: { time: string; title: string; children: ReactNode }) {
  return (
    <div className="w-full max-w-64 rounded-[1.75rem] bg-[#1c2030] p-1.5 text-left shadow-[0_14px_30px_-18px_rgb(20_22_30/0.6)]">
      <div className="overflow-hidden rounded-[1.4rem] bg-surface">
        <div className="flex items-center justify-between px-5 pt-2 text-[0.75rem] font-semibold tabular-nums">
          {time}
          <svg viewBox="0 0 24 12" className="h-3 w-6" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden><rect x="1" y="1.5" width="18.5" height="9" rx="2.4" /><rect x="3" y="3.5" width="11" height="5" rx="1" fill="currentColor" stroke="none" /><path d="M21.8 4.6 V7.4" {...round} strokeWidth="1.8" /></svg>
        </div>
        <p className={`border-b border-line px-5 pt-1.5 pb-2 text-center font-semibold ${small}`}>{title}</p>
        <div className="min-h-32 space-y-2.5 p-3.5">{children}</div>
      </div>
    </div>
  );
}
export const Said = ({ who, you, children }: { who?: string; you?: boolean; children: ReactNode }) => (
  <div className={you ? "text-right" : ""}>
    {who && <p data-read className="mx-1 mb-0.5 text-[0.75rem] font-medium text-muted">{who}</p>}
    <p data-read className={`inline-block rounded-2xl px-3.5 py-2 text-left leading-snug ${you ? "unit-panel rounded-br-md" : "rounded-bl-md bg-fill"} ${small}`}>{children}</p>
  </div>
);

export function Headline({ site, scene, children }: { site: string; scene: SceneName | IconName; children: ReactNode }) {
  return (
    <div className={`${card} overflow-hidden`}>
      <div className={`flex items-center gap-2 border-b border-line px-4 py-2.5 font-medium text-muted ${small}`}>
        <span className="h-4 w-4 rounded bg-[var(--unit)]" aria-hidden />
        <span className="flex-1">{site}</span>
        <span>2 min ago</span>
      </div>
      <div className="flex items-center gap-4 p-4">
        <p data-read className="flex-1 text-lg leading-snug font-semibold tracking-[-0.01em]">{children}</p>
        <span className="unit-panel grid h-22 w-22 shrink-0 place-items-center overflow-hidden rounded-xl" aria-hidden>
          {scene === "bees" ? <Scene name="bees" square className="h-full" /> : <Icon name={scene as IconName} className="h-12 w-12" />}
        </span>
      </div>
    </div>
  );
}

export function Profile({ handle, note, icon, photos, children }: { handle: string; note: string; icon?: IconName; photos?: SceneName[]; children?: ReactNode }) {
  return (
    <div className={`${card} p-4`}>
      <From name={`@${handle}`} note={note} icon={icon} />
      {photos && (
        <div className="mt-3.5 grid grid-cols-3 gap-1.5">
          {photos.map((p) => <span key={p} className="overflow-hidden rounded-lg"><Scene name={p} square /></span>)}
        </div>
      )}
      {children && <div className="mt-3.5 space-y-2">{children}</div>}
    </div>
  );
}

const Headphones = () => (
  <svg viewBox="0 0 48 48" className="module-art h-24 w-24" fill="none" aria-hidden>
    <path d="M8 30 V24 a16 16 0 0 1 32 0 V30" stroke="var(--art2)" strokeWidth="4.5" strokeLinecap="round" />
    <rect x="4" y="26" width="10" height="17" rx="4.5" fill="currentColor" />
    <rect x="34" y="26" width="10" height="17" rx="4.5" fill="currentColor" />
  </svg>
);
const Toaster = () => (
  <svg viewBox="0 0 48 48" className="module-art h-24 w-24" fill="none" aria-hidden>
    <path d="M13 17 V9.5 a4 4 0 0 1 4 -4 h12 a4 4 0 0 1 4 4 V17 Z" fill="var(--art2)" />
    <path d="M4.5 41 V22 a6.5 6.5 0 0 1 6.5 -6.5 H35 a6.5 6.5 0 0 1 6.5 6.5 V41 Z" fill="currentColor" />
    <path d="M41.5 25 H45.5 V31" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="13.5" cy="32" r="4" fill="var(--art-bg)" />
    <path d="M13.5 32 V29.4 M22 32 H34" stroke="var(--art2)" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);
const OWN = { headphones: Headphones, toaster: Toaster };

/** Something for sale or for rent. */
export function Listing({ what, scene, title, price, note }: { what?: IconName | keyof typeof OWN; scene?: SceneName; title: string; price?: string; note: ReactNode }) {
  const Own = what && what in OWN ? OWN[what as keyof typeof OWN] : null;
  return (
    <div className={`${card} p-2`}>
      {scene ? (
        <div className="overflow-hidden rounded-xl"><Scene name={scene} /></div>
      ) : (
        <div className="unit-panel grid h-36 place-items-center rounded-xl">{Own ? <Own /> : <Icon name={what as IconName} className="h-24 w-24" />}</div>
      )}
      <div className="px-2 pt-3 pb-2">
        <p className="flex items-baseline justify-between gap-3">
          <span data-read className="font-semibold">{title}</span>
          {price && <span data-read className="text-lg font-semibold whitespace-nowrap">{price}</span>}
        </p>
        <p data-read className={`mt-0.5 text-muted ${small}`}>{note}</p>
      </div>
    </div>
  );
}

export function Email({ from, subject, button, children }: { from: string; subject: string; button?: string; children: ReactNode }) {
  return (
    <div className={`${card} overflow-hidden`}>
      <div className="flex items-center gap-3 border-b border-line p-4">
        <Face icon="mail" className="h-9 w-9" />
        <p className="min-w-0 leading-tight">
          <span className={`block text-muted ${small}`}>{from}</span>
          <span data-read className="mt-0.5 block font-semibold">{subject}</span>
        </p>
      </div>
      <div className="p-4 leading-snug">
        <p data-read>{children}</p>
        {button && <p className={`mt-3 w-fit rounded-full bg-[var(--unit)] px-4 py-2 font-semibold text-white ${small}`}>{button}</p>}
      </div>
    </div>
  );
}

/** How bright a star was, day by day. `dips` are days; `depth` is how much light went missing, 0 to 1. */
export function Starlight({ dips, depth, width, square }: { dips: number[]; depth: number; width: number; square?: boolean }) {
  const X = (day: number) => 14 + day * 7.1;
  const Y = (light: number) => 18 + (1 - light) * 74;
  const points: string[] = [`M${X(0)} ${Y(1)}`];
  for (const d of dips) {
    const [l, r, b] = [X(d - width), X(d + width), Y(1 - depth)];
    points.push(square ? `H${l} V${b} H${r} V${Y(1)}` : `H${l} Q${(l + X(d)) / 2} ${Y(1)} ${X(d - width * 0.4)} ${(Y(1) + b * 3) / 4} Q${X(d)} ${b + (b - Y(1)) * 0.2} ${X(d + width * 0.4)} ${(Y(1) + b * 3) / 4} Q${(r + X(d)) / 2} ${Y(1)} ${r} ${Y(1)}`);
  }
  points.push(`H${X(38)}`);
  return (
    <div className={`${card} p-4`}>
      <p className={`font-medium text-muted ${small}`}>Brightness</p>
      <svg viewBox="0 0 300 112" className="mt-1 block w-full" aria-hidden>
        <path d="M14 92 H286" stroke="var(--line-strong)" strokeWidth="1" />
        <path d={points.join(" ")} fill="none" stroke="var(--unit)" strokeWidth="2.4" {...round} />
        {[0, 12, 24, 36].map((d) => (
          <g key={d}>
            <path d={`M${X(d)} 92 V96`} stroke="var(--line-strong)" strokeWidth="1" />
            <text x={X(d)} y="108" textAnchor={d === 0 ? "start" : "middle"} fontSize="10.5" fill="var(--muted)">{d === 0 ? "Day 0" : d}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/** A page of someone's writing, with a sticker on it. */
export function Sheet({ title, sticker, bad, quotes }: { title: string; sticker?: string; bad?: boolean; quotes?: boolean }) {
  return (
    <div className={`relative w-full max-w-52 rounded-lg ${sticker ? "mb-3" : ""} bg-surface px-5 pt-5 pb-6 text-left shadow-[0_0_0_1px_var(--line),0_14px_30px_-18px_rgb(20_22_30/0.45)]`}>
      <p className="font-semibold">{title}</p>
      {quotes ? (
        [1, 2, 3].map((n) => (
          <div key={n} className="mt-3.5 flex gap-2.5" aria-hidden>
            <span className="-mt-1 text-3xl leading-none font-semibold text-[var(--unit)]">&ldquo;</span>
            <Lines widths={n === 2 ? [100, 55] : [100, 78]} className="flex-1 pt-1" />
          </div>
        ))
      ) : (
        <Lines widths={[100, 92, 97, 60, 100, 88, 95, 40]} className="mt-4" />
      )}
      {sticker && (
        <p className={`absolute -right-4 -bottom-3 rounded-full bg-surface font-semibold shadow-sm ring-1 ring-surface ${small}`}>
          <span className={`block rounded-full px-3 py-1.5 ${bad ? "bg-warn-soft text-warn" : "bg-success-soft text-success"}`}>{sticker}</span>
        </p>
      )}
    </div>
  );
}

/** A small form or log: rows of a name and a value, one of them worth a second look. */
export function Slip({ title, rows, look }: { title: string; rows: [string, ReactNode][]; look: number }) {
  return (
    <div className={`${card} p-5`}>
      <p className="font-semibold">{title}</p>
      <dl className="mt-3 text-[0.9375rem]">
        {rows.map(([name, value], i) => (
          <div key={name} className={`-mx-2 flex items-baseline justify-between gap-4 rounded-lg px-2 py-1.5 ${i === look ? "bg-warn-soft font-semibold" : ""}`}>
            <dt className={i === look ? "" : "text-muted"}>{name}</dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Three streets with coupons and one without. */
export function Streets() {
  return (
    <div className={`${card} grid grid-cols-2 gap-2 p-3`}>
      {["Oak Street", "River Street", "Hill Street", "Mill Street"].map((s, i) => (
        <div key={s} className={`rounded-xl px-3 pt-3 pb-2.5 ${i === 3 ? "border-[1.5px] border-dashed border-line-strong" : "unit-panel"}`}>
          <span className="flex items-end justify-between" aria-hidden>
            <Icon name="house" className={`h-9 w-9 ${i === 3 ? "opacity-45" : ""}`} />
            {i < 3 && <Icon name="tag" className="h-6 w-6" />}
          </span>
          <p className={`mt-1.5 font-medium ${small}`}>{s}</p>
          <p className={`text-muted ${small}`}>{i < 3 ? "Coupons sent" : "None"}</p>
        </div>
      ))}
    </div>
  );
}
