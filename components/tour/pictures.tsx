// The picture on each tour card. Each one shows something you'll really meet at that stop: the
// sentence you finish, the question the history chatbot gets wrong, the three viral photos.

import { Fragment, type CSSProperties, type ReactNode } from "react";
import Icon from "@/components/figures/icons";
import { Arrow, MarkIcon } from "@/components/figures/parts";
import { Scene } from "@/components/games/exhibits/scenes";
import { DoodleLines } from "@/components/lab/Doodles";
import type { Mark } from "@/core/figures/types";
import { GRID, toGrid } from "@/core/lab/doodle";
import { sampleDoodle } from "@/core/lab/samples";
import { seededRandom } from "@/core/lesson/shuffle";

const card = "rounded-2xl bg-surface shadow-[0_0_0_1px_var(--line),0_8px_18px_-12px_rgb(20_22_30/0.35)]";
const small = "text-[0.8125rem] leading-snug";

/** A phone unlocking with a face. */
const FaceUnlock = () => (
  <svg viewBox="0 0 48 48" className="module-art h-12 w-12" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="1.5" width="30" height="45" rx="6" fill="currentColor" />
    <rect x="13" y="6.5" width="22" height="32" rx="2" fill="var(--art-bg)" />
    <path d="M16.5 14 V10.5 H20 M28 10.5 H31.5 V14 M31.5 31 V34.5 H28 M20 34.5 H16.5 V31" stroke="var(--art2)" strokeWidth="2.2" />
    <path d="M20.7 19.6 V20.6 M27.3 19.6 V20.6 M19.8 25.6 Q24 29.8 28.2 25.6" stroke="currentColor" strokeWidth="2.8" />
  </svg>
);

function Sort() {
  const things: [ReactNode, string][] = [[<Icon key="c" name="calculator" className="h-12 w-12" />, "Not AI"], [<FaceUnlock key="f" />, "AI"]];
  return (
    <div className="flex gap-3.5">
      {things.map(([drawing, answer]) => (
        <div key={answer} className={`${card} flex w-25 flex-col items-center gap-3 pt-4 pb-3`}>
          {drawing}
          <span className={`rounded-full px-2.5 py-0.5 font-semibold ${small} ${answer === "AI" ? "bg-[var(--unit)] text-white" : "bg-fill text-muted"}`}>{answer}</span>
        </div>
      ))}
    </div>
  );
}

function See() {
  return (
    <div className="flex items-center gap-1.5 text-[var(--unit)]">
      {(["edges", "shapes", "cat"] as const).map((name, i) => (
        <Fragment key={name}>
          {i > 0 && <Arrow className="w-4" />}
          <span className={`${card} grid h-15 w-15 place-items-center`}>
            <Icon name={name} className="h-9.5 w-9.5" />
          </span>
        </Fragment>
      ))}
    </div>
  );
}

function Teach() {
  const cat = sampleDoodle("cat", seededRandom(41));
  return (
    <div className="flex items-center gap-2 text-[var(--unit)]">
      <svg viewBox="0 0 100 100" className={`${card} h-24 w-24 p-2 text-ink`}>
        <DoodleLines doodle={cat} width={3.6} />
      </svg>
      <Arrow className="w-5" />
      <svg viewBox={`0 0 ${GRID} ${GRID}`} className={`${card} h-24 w-24 p-2`} shapeRendering="crispEdges">
        {[...toGrid(cat)].map((v, i) => (v > 0.12 ? <rect key={i} x={i % GRID} y={Math.floor(i / GRID)} width="1" height="1" fill="currentColor" opacity={v.toFixed(2)} /> : null))}
      </svg>
    </div>
  );
}

function Write() {
  const words: [string, number][] = [["ball", 62], ["cat", 25], ["moon", 1]];
  return (
    <div className="w-full max-w-58">
      <p className="text-[1.0625rem] font-semibold tracking-tight">
        The dog chased the <span className="inline-block w-11 border-b-[3px] border-[var(--unit)]">&nbsp;</span>
      </p>
      <ul className="mt-3 space-y-1.5">
        {words.map(([word, percent]) => (
          <li key={word} className={`grid grid-cols-[2.5rem_1fr_2rem] items-center gap-2 ${small}`}>
            <span className="font-medium">{word}</span>
            <span className="h-2.5 rounded-full bg-surface">
              <span className="block h-full min-w-1 rounded-full bg-[var(--unit)]" style={{ width: `${(percent / 62) * 100}%` }} />
            </span>
            <span className="text-right text-muted tabular-nums">{percent}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MadeUp() {
  return (
    <div className={`w-full max-w-60 ${small}`}>
      <p className="ml-7 rounded-2xl rounded-br-md bg-[color-mix(in_srgb,var(--unit)_18%,transparent)] px-3 py-2">What did George Washington say about airplanes?</p>
      <p className={`${card} mt-2 w-fit rounded-bl-md px-3 py-2`}>&ldquo;The future of travel.&rdquo;</p>
      <p className="mt-2 flex items-center gap-1.5 font-semibold text-warn">
        <MarkIcon mark="bad" className="h-4 w-4" />
        Made up
      </p>
    </div>
  );
}

/** Two applications with one line different, and two different answers. */
function Fair() {
  const people: { line: string; answer: string; mark: Mark }[] = [{ line: "80%", answer: "Yes", mark: "good" }, { line: "50%", answer: "No", mark: "bad" }];
  return (
    <div className="flex gap-3.5">
      {people.map((p) => (
        <div key={p.answer} className={`${card} w-25 px-3 pt-3 pb-2.5`}>
          <div className="flex items-center gap-2">
            <Icon name="person" className="h-7 w-7" />
            <span className="flex-1">
              <span className="block h-2 rounded-full bg-[var(--unit)]" style={{ width: p.line }} />
            </span>
          </div>
          <span className="mt-2.5 block h-1.5 rounded-full bg-fill-strong" />
          <span className="mt-1.5 block h-1.5 w-4/5 rounded-full bg-fill-strong" />
          <p className={`mt-3 flex items-center justify-center gap-1.5 font-semibold ${small} ${p.mark === "good" ? "text-success" : "text-warn"}`}>
            <MarkIcon mark={p.mark} className="h-4 w-4" />
            {p.answer}
          </p>
        </div>
      ))}
    </div>
  );
}

/** The three photos from the game at this stop. */
function Photos() {
  return (
    <div className="flex items-center">
      {(["lake", "bear", "concert"] as const).map((name, i) => (
        <span key={name} className={`relative rounded-lg bg-white p-1.5 pb-4 shadow-[0_0_0_1px_rgb(20_22_30/0.08),0_8px_18px_-8px_rgb(20_22_30/0.4)] ${i === 1 ? "z-10 -mx-3" : "translate-y-1.5"}`} style={{ rotate: `${[-5, 1, 6][i]}deg` } as CSSProperties}>
          <Scene name={name} square className="w-17! rounded" />
        </span>
      ))}
    </div>
  );
}

function Decide() {
  return (
    <div className={`w-full max-w-60 text-center font-semibold ${small}`}>
      <p className={`${card} mx-auto w-fit px-4 py-3 text-[0.9375rem]`}>&ldquo;Quiz me on chapter 4&rdquo;</p>
      <svg viewBox="0 0 120 22" className="mx-auto mt-1.5 block h-5.5 w-30 text-[var(--unit)]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 2 V7 Q60 11 54 11 H18 Q12 11 12 16 V20 M60 7 Q60 11 66 11 H102 Q108 11 108 16 V20" />
      </svg>
      <div className="mt-1 grid grid-cols-2 gap-2.5">
        <p className="rounded-xl bg-[color-mix(in_srgb,var(--unit)_18%,transparent)] px-2 py-2.5">Helps you learn</p>
        <p className="rounded-xl bg-[color-mix(in_srgb,var(--unit)_18%,transparent)] px-2 py-2.5">Does it for you</p>
      </div>
    </div>
  );
}

/** In the same order as TOUR in core/course/tour.ts. */
export const TOUR_PICTURES: readonly (() => ReactNode)[] = [Sort, See, Teach, Write, MadeUp, Fair, Photos, Decide];
