"use client";

// The drawings beside the simulators with a slider. They stay on screen while the slider moves, so
// the line sweeps, the bars even out and the feed fills up. What they show is worked out in
// core/course/simPictures.ts. Loaded only by lessons that have one.

import { useEffect, useRef, useState, type ReactNode } from "react";
import Stage, { round, small } from "@/components/figures/Stage";
import { useAnimator } from "@/components/motion/useAnimator";
import { EMAILS, FEED, FISHING, PICKED, TEMPERATURES, THRESHOLDS, isFlagged, nextWords, type Spot, type Video } from "@/core/course/simPictures";
import type { SliderPicture as Name } from "@/core/course/types";
import { Counters, easeOut, nth } from "./pictureParts";

// ---------------------------------------------------------------- 7.4 the threshold

const DOT = 6.5;
/** Solid is spam, hollow is a real email. Orange means it ended up in the wrong place. */
const Mail = ({ spam, wrong }: { spam: boolean; wrong: boolean }) => {
  const color = wrong ? "var(--warn)" : spam ? "currentColor" : "var(--muted)";
  return <circle r={DOT} fill={spam ? color : wrong ? "var(--warn-soft)" : "var(--surface)"} stroke={color} strokeWidth="2.2" />;
};
const Key = ({ children, art }: { children: ReactNode; art: ReactNode }) => (
  <li className="flex items-center gap-1.5">
    <svg viewBox="-9 -9 18 18" className="module-art h-4 w-4" aria-hidden>
      {art}
    </svg>
    {children}
  </li>
);

function Threshold({ step }: { step: number }) {
  const goal = THRESHOLDS[step];
  const [line, setLine] = useState(goal);
  const now = useRef(goal);
  const { play } = useAnimator();
  // The line sweeps from wherever it is, and each email switches sides as it passes.
  useEffect(() => {
    const from = now.current;
    play((ms) => {
      const t = Math.min(1, ms / 550);
      now.current = from + (goal - from) * easeOut(t);
      setLine(now.current);
      return t >= 1;
    });
  }, [goal, play]);

  const [W, H] = [420, 296];
  const X = (percent: number) => 12 + percent * 3.8;
  return (
    <>
      <Stage
        w={W}
        h={H}
        about={`100 emails in order of how sure the filter is that they're spam. A line at ${goal}% splits them. ${EMAILS.filter((e) => isFlagged(e, goal)).length} are right of the line, in the spam folder.`}
        className="overflow-hidden rounded-2xl bg-surface"
        tags={[
          { x: X(line) - 10, y: 19, side: "right", text: "Inbox", look: "strong" },
          { x: X(line) + 10, y: 19, side: "left", text: "Spam", look: "strong" },
        ]}
      >
        <rect x={X(line)} width={W} height={H} fill="color-mix(in srgb, currentColor 15%, var(--surface))" />
        {EMAILS.map((e) => (
          <g key={`${e.slice}.${e.up}`} transform={`translate(${X(e.slice * 5 + 2.5)} ${H - 12 - e.up * 16})`}>
            <Mail spam={e.spam} wrong={e.spam !== isFlagged(e, line)} />
          </g>
        ))}
        <path d={`M${X(line)} 0 V${H}`} stroke="var(--ink)" strokeWidth="2.5" />
      </Stage>
      <p className={`mt-2 flex justify-between text-muted ${small}`} aria-hidden>
        <span>← looks real</span>
        <span>looks like spam →</span>
      </p>
      <ul className={`mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 font-medium ${small}`}>
        <Key art={<Mail spam wrong={false} />}>Spam</Key>
        <Key art={<Mail spam={false} wrong={false} />}>Real email</Key>
        <Key art={<Mail spam wrong />}>In the wrong place</Key>
      </ul>
    </>
  );
}

// ---------------------------------------------------------------- 10.2 fishing spots

const SPOT_COLOR: Record<Spot, string> = { A: "#4a74f3", B: "var(--unit)", C: "#ef7a4c" };
const PER_ROW = 15;

const Fish = ({ color }: { color: string }) => (
  <g>
    <path d="M0 6 C4 -1 13 -1 17.5 5 L24 0.6 C23 4 23 8 24 11.4 L17.5 7 C13 13 4 13 0 6 Z" fill={color} />
    <circle cx="5" cy="4.6" r="1.2" fill="var(--surface)" />
  </g>
);
const SpotTag = ({ spot }: { spot: Spot }) => (
  <span className="mr-1 inline-grid h-5 w-5 place-items-center rounded-md text-xs font-semibold text-white" style={{ background: SPOT_COLOR[spot] }}>
    {spot}
  </span>
);

function Fishing({ step }: { step: number }) {
  const days = FISHING[step];
  const count = (spot: Spot) => days.filter((d) => d.spot === spot).length;
  const [ROW, GAP] = [106, 16];
  return (
    <>
      <Stage
        w={420}
        h={ROW * 2 + GAP}
        about={`Your catch on each of 30 days: ${(["A", "B", "C"] as const).map((s) => `${count(s)} days at spot ${s}`).join(", ")}. ${days.reduce((n, d) => n + d.fish, 0)} fish in all.`}
        className="rounded-2xl bg-surface p-3"
      >
        {days.map(({ spot, fish }, day) => {
          const x = (day % PER_ROW) * 28 + 1;
          const floor = Math.floor(day / PER_ROW) * (ROW + GAP) + ROW - 20;
          return (
            <g key={`${step}.${day}`} className="fig-step" style={nth(day * 0.6)}>
              {Array.from({ length: fish }, (_, n) => (
                <g key={n} transform={`translate(${x + 1} ${floor - 16 - n * 13.6})`}>
                  <Fish color={SPOT_COLOR[spot]} />
                </g>
              ))}
              <rect x={x + 3} y={floor} width="20" height="20" rx="5" fill={SPOT_COLOR[spot]} />
              <text x={x + 13} y={floor + 10.5} textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="600" fill="#fff">
                {spot}
              </text>
            </g>
          );
        })}
      </Stage>
      <Counters items={(["A", "B", "C"] as const).map((s) => [<span key={s} className="inline-flex items-center"><SpotTag spot={s} /> days</span>, count(s)])} />
    </>
  );
}

// ---------------------------------------------------------------- 12.4 temperature

function Words({ step }: { step: number }) {
  return (
    <div className="rounded-2xl bg-surface p-3 sm:p-5">
      <p className="px-1 pt-1 font-medium sm:p-0">
        The chance of each word after <strong className="font-semibold">“cat”</strong>
      </p>
      <ul className="mt-3 space-y-1">
        {nextWords(TEMPERATURES[step]).map(({ word, percent }) => {
          const picked = word === PICKED[step];
          return (
            <li key={word} className={`grid grid-cols-[4.75rem_1fr_2.5rem] items-center gap-2 rounded-xl border-2 px-2 py-2 sm:grid-cols-[5.25rem_1fr_2.75rem] sm:gap-3 sm:px-2.5 ${picked ? "border-[var(--unit)]" : "border-transparent"}`}>
              <span className={picked ? "font-semibold" : ""}>{word}</span>
              <span className="h-4 overflow-hidden rounded-full bg-fill" aria-hidden>
                <span
                  className={`block h-full rounded-full transition-[width] duration-500 ${picked ? "bg-[var(--unit)]" : "bg-[color-mix(in_srgb,var(--unit)_45%,var(--surface))]"}`}
                  style={{ width: `${percent}%` }}
                />
              </span>
              <span className="text-right font-semibold tabular-nums">{percent < 0.5 ? "<1" : Math.round(percent)}%</span>
            </li>
          );
        })}
      </ul>
      <p className={`mt-3 px-1 text-muted sm:px-0 ${small}`}>The outlined word is the one it picked this time.</p>
    </div>
  );
}

// ---------------------------------------------------------------- 28.1 a feed that learns

const COATS = [["#c98f5a", "#8a5a34"], ["#e0b87c", "#b98645"], ["#8d8f98", "#5f616b"]];
const LAWNS = ["#d9ecd3", "#d6e9f2", "#f6e8c8", "#e9e2f5"];

/** One video in the feed, 50 by 50. No two dog videos next to each other look the same. */
function VideoArt({ kind, i = 0 }: { kind: Video; i?: number }) {
  if (kind === "dog") {
    const [coat, ears] = COATS[(i * 2) % 3];
    return (
      <>
        <rect width="50" height="50" rx="10" fill={LAWNS[(i * 3 + Math.floor(i / 4)) % 4]} />
        <g transform={i % 2 ? "translate(50 0) scale(-1 1)" : undefined}>
          <path d="M16 23 C16 12.5 34 12.5 34 23 C34 34 31 39.5 25 39.5 C19 39.5 16 34 16 23 Z" fill={coat} />
          <path d="M17.5 15.5 C10 14.5 8 26 11 32.5 C15 33.5 17 27 19 20 Z M32.5 15.5 C40 13.5 43 23 40 29 C36 31 33.5 26 31.5 20 Z" fill={ears} />
          <ellipse cx="25" cy="32.6" rx="6.4" ry="5.3" fill="#f6e7d4" />
          <path d="M22.6 30 H27.4 L25 32.8 Z" fill="#2a1c12" stroke="#2a1c12" strokeWidth="1.4" {...round} />
          <path d="M25 33 V35" stroke="#2a1c12" strokeWidth="1.3" {...round} />
          <circle cx="21" cy="24.6" r="1.8" fill="#2a1c12" />
          <circle cx="29" cy="24.6" r="1.8" fill="#2a1c12" />
        </g>
      </>
    );
  }
  if (kind === "sport")
    return (
      <>
        <rect width="50" height="50" rx="10" fill="#cfe0f8" />
        <circle cx="25" cy="25" r="13" fill="#ea8038" />
        <path d="M25 12 V38 M12 25 H38 M16 15.5 C21 21 21 29 16 34.5 M34 15.5 C29 21 29 29 34 34.5" fill="none" stroke="#8d4312" strokeWidth="1.5" />
      </>
    );
  if (kind === "food")
    return (
      <>
        <rect width="50" height="50" rx="10" fill="#fbdfcb" />
        <path d="M34 32 L44 41" stroke="#4c4f59" strokeWidth="5" {...round} />
        <circle cx="23" cy="23" r="14" fill="#4c4f59" />
        <circle cx="23" cy="23" r="11.2" fill="#666a76" />
        <path d="M16 22 C16 16 23 14.5 27 17 C32 18 32 25 29 28 C25 32 17 30 16 22 Z" fill="#fffdf6" />
        <circle cx="23.5" cy="22.5" r="4" fill="#f6b52e" />
      </>
    );
  return (
    <>
      <rect width="50" height="50" rx="10" fill="#e6d6f7" />
      <path d="M20 33 V16.5 L34 13.5 V30" fill="none" stroke="#6d3fa9" strokeWidth="2.8" {...round} />
      <ellipse cx="16.6" cy="33.4" rx="4.3" ry="3.5" fill="#6d3fa9" />
      <ellipse cx="30.6" cy="30.4" rx="4.3" ry="3.5" fill="#6d3fa9" />
    </>
  );
}

const KINDS: { kind: Video; name: string }[] = [{ kind: "dog", name: "dog" }, { kind: "sport", name: "sports" }, { kind: "food", name: "cooking" }, { kind: "music", name: "music" }];

function Feed({ step }: { step: number }) {
  const videos = FEED[step];
  const count = (kind: Video) => videos.filter((v) => v === kind).length;
  return (
    <div className="flex items-center justify-center gap-6 sm:gap-10" role="img" aria-label={`A phone showing 20 videos: ${KINDS.map((k) => `${count(k.kind)} ${k.name}`).join(", ")}.`}>
      <svg viewBox="0 0 252 334" className="block w-44 min-w-0 shrink sm:w-56" aria-hidden>
        <rect width="252" height="334" rx="34" fill="#17181c" />
        <rect x="0.75" y="0.75" width="250.5" height="332.5" rx="33.5" fill="none" stroke="#5b5f6b" strokeWidth="1.5" />
        <rect x="9" y="9" width="234" height="316" rx="26" fill="var(--surface)" />
        <rect x="98" y="17" width="56" height="13" rx="6.5" fill="#17181c" />
        {videos.map((kind, i) => (
          <g key={`${i}.${kind}`} transform={`translate(${18.5 + (i % 4) * 55} ${40 + Math.floor(i / 4) * 55})`}>
            <g className="fig-step" style={nth(i * 0.5)}>
              <VideoArt kind={kind} i={i} />
            </g>
          </g>
        ))}
      </svg>
      <ul className="shrink-0 space-y-3" aria-hidden>
        {KINDS.map(({ kind }) => (
          <li key={kind} className={`flex items-center gap-3 transition-opacity duration-300 ${count(kind) ? "" : "opacity-40"}`}>
            <svg viewBox="0 0 50 50" className="h-9 w-9">
              <VideoArt kind={kind} />
            </svg>
            <span className="w-7 text-xl font-semibold tabular-nums">{count(kind)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ----------------------------------------------------------------

const DRAWINGS: Record<Name, (props: { step: number }) => ReactNode> = { threshold: Threshold, fishing: Fishing, words: Words, feed: Feed };

export default function SliderPicture({ name, step }: { name: Name; step: number }) {
  const Drawing = DRAWINGS[name];
  return <Drawing step={step} />;
}
