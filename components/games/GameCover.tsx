// The picture on a game's card and on its opening screen, drawn from the game's own content
// (core/games/cover.ts). Each kind of game has its own layout and color.

import type { GameCover as Cover } from "@/core/games/cover";

const paper = "rounded-xl bg-surface shadow-[0_1px_2px_rgb(20_22_30/0.08)]";

export default function GameCover({ cover, className = "" }: { cover: Cover; className?: string }) {
  return (
    <span aria-hidden className={`unit-panel relative flex flex-col justify-center gap-2 overflow-hidden p-4 text-left text-sm leading-snug text-ink ${className}`}>
      <Picture cover={cover} />
    </span>
  );
}

function Picture({ cover: c }: { cover: Cover }) {
  switch (c.kind) {
    case "rush":
      return (
        <>
          <span className="relative mx-auto w-[86%]">
            <span className={`absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-2 opacity-70 ${paper}`} />
            <span className={`relative block px-3 py-2.5 text-center font-medium ${paper}`}>
              <span className="line-clamp-2">{c.card}</span>
            </span>
          </span>
          <span className="mt-2 grid grid-cols-2 gap-2 text-center font-semibold">
            <span className="grid min-h-9 place-items-center rounded-lg bg-[var(--unit)] px-2 py-1 leading-tight text-[var(--unit-on)]">{c.bins[0]}</span>
            <span className="grid min-h-9 place-items-center rounded-lg bg-surface px-2 py-1 leading-tight">{c.bins[1]}</span>
          </span>
        </>
      );
    case "trust":
      return (
        <>
          <span className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-[var(--unit)] px-3 py-1.5 text-[var(--unit-on)]">
            <span className="line-clamp-2">{c.ask}</span>
          </span>
          <span className={`mr-auto max-w-[88%] rounded-bl-md px-3 py-1.5 ${paper}`}>
            <span className="line-clamp-2">{c.answer}</span>
          </span>
        </>
      );
    case "case":
      return (
        <>
          <span className={`px-3 py-2.5 ${paper}`}>
            <span className="line-clamp-3">{c.post}</span>
          </span>
          <span className="flex flex-wrap gap-x-2 gap-y-1.5 font-semibold">
            {c.verdicts.map((v) => (
              <span key={v} className="rounded-full border-[1.5px] border-dashed border-[var(--unit)] px-2.5 py-0.5">
                {v}?
              </span>
            ))}
          </span>
        </>
      );
    case "run":
      return (
        <>
          <span className={`px-3 py-2 ${paper}`}>
            <span className="line-clamp-2">{c.event}</span>
          </span>
          <span className="grid grid-cols-3 items-end gap-3">
            {[...c.meters, "Risk"].map((m, i) => (
              <span key={m} className="min-w-0">
                <span className="block leading-tight font-medium">{m}</span>
                <span className="mt-1 block h-2 rounded-full bg-surface">
                  <span className={`block h-full rounded-full ${i === 2 ? "bg-warn" : "bg-[var(--unit)]"}`} style={{ width: ["58%", "76%", "34%"][i] }} />
                </span>
              </span>
            ))}
          </span>
        </>
      );
    case "train": {
      const most = Math.max(...c.groups.map((g) => g.share), 1);
      return (
        <span className="grid gap-1.5">
          {c.groups.map((g) => (
            <span key={g.name} className="grid grid-cols-[1.25fr_1fr] items-center gap-3">
              <span className="leading-tight font-medium">{g.name}</span>
              <span className="h-2.5 rounded-full bg-surface">
                <span className="block h-full rounded-full bg-[var(--unit)]" style={{ width: `${Math.max(6, (g.share / most) * 100)}%` }} />
              </span>
            </span>
          ))}
        </span>
      );
    }
    case "tune":
      return <Humps {...c} />;
  }
}

/** Two groups of scores that overlap, and the line you get to move. */
function Humps({ good, bad, goodAt, badAt }: Extract<Cover, { kind: "tune" }>) {
  const line = (goodAt + badAt) / 2;
  return (
    <span className="block">
      <svg viewBox="0 0 200 66" className="block w-full overflow-visible">
        <path d={hump(goodAt, 46)} fill="var(--surface)" />
        <path d={hump(badAt, 38)} fill="var(--unit)" opacity="0.85" />
        <path d="M4 65 H196" stroke="var(--ink)" strokeWidth="1.5" opacity="0.25" />
        <path d={`M${4 + line * 1.92} 2 V65`} stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx={4 + line * 1.92} cy="8" r="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.5" />
      </svg>
      <span className="mt-1.5 flex justify-between gap-3 leading-tight font-medium">
        <span className="block first-letter:uppercase">{good}</span>
        <span className="block text-right first-letter:uppercase">{bad}</span>
      </span>
    </span>
  );
}

function hump(center: number, height: number): string {
  const points = Array.from({ length: 41 }, (_, i) => {
    const score = i * 2.5;
    return `${(4 + score * 1.92).toFixed(1)} ${(65 - height * Math.exp(-((score - center) ** 2) / 420)).toFixed(1)}`;
  });
  return `M4 65 L${points.join(" L")} L196 65 Z`;
}
