"use client";

// The /modules page. On a laptop the whole course is one neural network: pick a neuron and the panel
// beside it shows that module's lessons and the one button to press. On a phone, where 30 neurons
// won't fit, you pick a unit and get its modules as a list. Progress comes from this browser.

import { useRef, useState, type RefObject } from "react";
import Link from "next/link";
import { courseNetwork, type Layer, type Neuron as N } from "@/core/course/network";
import type { CourseOutline, LessonRef } from "@/core/course/overview";
import { moduleCheckId } from "@/core/course/review";
import { useCourseOverview } from "@/services/progress/useCourseOverview";
import { useQuizResults } from "@/services/progress/localQuizStore";
import Neuron from "./Neuron";
import Wires from "./Wires";

interface Props {
  outline: CourseOutline;
  /** One line about each module, by number. */
  summaries: Record<number, string>;
  /** What each unit asks, by number. */
  questions: Record<number, string>;
}

const HEAD = 60;
const ROW = 110;
const NEURON = 58;

export default function CourseMap({ outline, summaries, questions }: Props) {
  const o = useCourseOverview(outline);
  const { results } = useQuizResults();
  const layers = courseNetwork(outline, o.basics, o.progress, results["ai-basics"]);
  const current = o.next?.module ?? 30;
  const [picked, setPicked] = useState<number | null>(null);
  const panel = useRef<HTMLHeadingElement>(null);
  const at = picked ?? current;
  const layer = layers.find((l) => l.neurons.some((n) => n.number === at))!;
  const neuron = layer.neurons.find((n) => n.number === at)!;
  const titleOf = (n: number) => outline.modules.find((m) => m.number === n)!.title;

  return (
    <>
      <div className="hidden items-start gap-5 min-[1100px]:grid min-[1100px]:grid-cols-[minmax(0,1fr)_19rem]">
        <section aria-label="Course map" className="rounded-3xl bg-surface px-3 pt-5 pb-1">
          <div className="relative" style={{ height: HEAD + ROW * 5 }}>
            <Wires layers={layers} height={HEAD + ROW * 5} rowAt={(row) => HEAD + ROW * row + NEURON / 2} picked={at} />
            <div className="relative grid grid-cols-6">
              {layers.map((l) => (
                <div key={l.number} data-unit={l.number}>
                  <h2 className="px-1 text-center text-[0.9375rem] leading-tight" style={{ height: HEAD }}>
                    <span className="block text-sm font-medium text-muted">Unit {l.number}</span>
                    {l.title}
                  </h2>
                  {l.neurons.map((n) => (
                    <div key={n.number} className="flex justify-center" style={{ height: ROW }}>
                      <button
                        type="button"
                        aria-pressed={n.number === at}
                        aria-label={`Module ${n.number}: ${titleOf(n.number)}, ${progressText(n)}`}
                        onClick={(e) => {
                          setPicked(n.number);
                          // Picked with the keyboard: go straight to the panel instead of tabbing past 30 circles.
                          if (e.detail === 0) requestAnimationFrame(() => panel.current?.focus());
                        }}
                        className="neuron-button group flex w-full flex-col items-center self-start"
                      >
                        <span className="relative" style={{ width: NEURON, height: NEURON }}>
                          <Neuron neuron={n} className="h-full w-full" />
                          {o.ready && n.number === o.next?.module && (
                            <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-on-primary">{o.started ? "Next" : "Start"}</span>
                          )}
                        </span>
                        <span className="neuron-label mt-1 max-w-[8.25rem] rounded-lg px-1 pb-px text-center text-[0.875rem] leading-[1.1] font-medium text-balance">
                          <span>{titleOf(n.number)}</span>
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
        <ModulePanel heading={panel} neuron={neuron} title={titleOf(at)} summary={summaries[at]} unit={layer} overview={o} outline={outline} />
      </div>

      <UnitList layers={layers} titleOf={titleOf} summaries={summaries} questions={questions} start={layer.number} />
    </>
  );
}

const progressText = (n: N) => (n.done === 0 ? `${n.total} lessons` : n.done === n.total ? (n.passed ? "finished, check passed" : "finished") : `${n.done} of ${n.total} lessons done`);

/** The picked module: its lessons, and one button for whatever comes next in it. */
function ModulePanel({
  heading,
  neuron,
  title,
  summary,
  unit,
  overview: o,
  outline,
}: {
  heading: RefObject<HTMLHeadingElement | null>;
  neuron: N;
  title: string;
  summary: string;
  unit: Layer;
  overview: ReturnType<typeof useCourseOverview>;
  outline: CourseOutline;
}) {
  const lessons = outline.lessons.filter((l) => l.module === neuron.number);
  const left = lessons.filter((_, i) => !neuron.lessons[i]);
  const next = left.find((l) => l.id === o.next?.id) ?? left[0];
  const check = neuron.number === 1 ? "/quiz/ai-basics" : `/course/${neuron.number}/check`;
  const checkScore = o.progress[moduleCheckId(neuron.number)];
  const main = next
    ? { href: next.href, label: neuron.done > 0 ? `Continue: Lesson ${next.id}` : `Start Lesson ${next.id}` }
    : neuron.passed
      ? { href: `/course/${neuron.number}`, label: "Look back at it" }
      : { href: check, label: neuron.number === 1 ? "Take the quiz" : "Take the module check" };

  function score(l: LessonRef) {
    const basic = l.basicsId && o.basics[l.basicsId];
    const s = basic ? ([basic.bestScore, basic.total] as const) : o.progress[l.id];
    return s ? `${s[0]}/${s[1]}` : null;
  }

  return (
    <aside aria-label="Picked module" className="sticky top-20 rounded-3xl bg-surface p-5">
      <div key={neuron.number} className="animate-pop">
        <div className="flex items-center gap-4">
          <Neuron neuron={neuron} className="h-20 w-20" />
          <div className="min-w-0">
            <p className="text-sm text-muted">Module {neuron.number}</p>
            <h2 ref={heading} tabIndex={-1} className="mt-0.5 text-xl leading-[1.15] outline-none">
              {title}
            </h2>
          </div>
        </div>
        <p className="mt-4 text-[0.9375rem] leading-snug text-muted">{summary}</p>
        <Link href={main.href} className="btn-primary mt-4 block w-full px-5 py-3 text-center">
          {main.label}
        </Link>
        <ol className="-mx-2 mt-4 space-y-0.5">
          {lessons.map((l, i) => (
            <li key={l.id}>
              <Link href={l.href} className={`flex items-center gap-2.5 rounded-xl px-2 py-2 leading-tight hover:bg-fill ${l.id === next?.id ? "font-semibold" : ""}`}>
                <span className={`path-node path-node--${neuron.lessons[i] ? "done" : l.id === next?.id ? "next" : "open"} grid h-7 w-7 shrink-0 place-items-center rounded-lg text-sm`} aria-hidden>
                  {neuron.lessons[i] ? "✓" : l.lesson}
                </span>
                <span className="min-w-0 flex-1 text-[0.9375rem]">{l.title}</span>
                {score(l) && <span className="text-sm font-medium text-muted tabular-nums">{score(l)}</span>}
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4 text-[0.9375rem] font-medium text-primary">
          <Link href={`/course/${neuron.number}`} className="underline-offset-4 hover:underline">
            Module page
          </Link>
          <Link href={`/practice/${unit.number}`} className="underline-offset-4 hover:underline">
            Practice Unit {unit.number}
          </Link>
          {checkScore && next && (
            <Link href={check} className="underline-offset-4 hover:underline">
              Check: {checkScore[0]}/{checkScore[1]}
            </Link>
          )}
        </p>
      </div>
    </aside>
  );
}

/** Phones and small windows: pick a unit, then a module from its list. */
function UnitList({ layers, titleOf, summaries, questions, start }: { layers: Layer[]; titleOf: (n: number) => string; summaries: Record<number, string>; questions: Record<number, string>; start: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const unit = layers.find((l) => l.number === (picked ?? start))!;
  return (
    <div className="min-[1100px]:hidden" data-unit={unit.number}>
      <div role="group" aria-label="Units" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {layers.map((l) => (
          <button
            key={l.number}
            type="button"
            aria-pressed={l === unit}
            onClick={() => setPicked(l.number)}
            className={`shrink-0 rounded-full px-4 py-2 text-[0.9375rem] font-medium ${l === unit ? "bg-ink text-canvas" : "bg-surface text-muted ring-1 ring-line hover:text-ink"}`}
          >
            {l.title}
          </button>
        ))}
      </div>
      <section aria-labelledby="unit-title" className="mt-6">
        <h2 id="unit-title" className="text-2xl">
          Unit {unit.number}: {unit.title}
        </h2>
        <p className="mt-1.5 max-w-xl text-muted">{questions[unit.number]}</p>
        <ol className="mt-5 rounded-3xl bg-surface p-2">
          {unit.neurons.map((n, i) => (
            <li key={n.number} className="relative">
              {/* The line from this neuron down to the next one. */}
              {i < unit.neurons.length - 1 && <span aria-hidden className={`absolute top-1/2 left-[2.8125rem] h-full w-0.5 ${n.state === "lit" ? "bg-[var(--unit)]" : "bg-line"}`} />}
              <Link href={`/course/${n.number}`} className="row-link relative flex items-center gap-4 rounded-2xl p-3">
                <Neuron neuron={n} className="h-[4.25rem] w-[4.25rem]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-lg leading-snug font-semibold tracking-[-0.01em]">{titleOf(n.number)}</span>
                  <span className="mt-0.5 block text-[0.9375rem] leading-snug text-muted">{summaries[n.number]}</span>
                  <span className="mt-1.5 block text-sm font-medium text-muted first-letter:uppercase">{progressText(n)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <Link href={`/practice/${unit.number}`} className="btn-secondary mt-4 block w-full px-5 py-3 text-center">
          Practice this unit
        </Link>
      </section>
    </div>
  );
}
