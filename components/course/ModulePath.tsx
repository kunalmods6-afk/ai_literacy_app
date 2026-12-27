// Shared pieces of a module page: the header (the module's neuron, and one button for what's next)
// and the path of lessons under it. Used by CoursePath (Modules 2-30) and LessonPath (Module 1).
// Tiles: green check = finished, blue = up next, gray number = not started.

import Link from "next/link";
import { unitOfModule } from "@/components/art/ModuleArt";
import type { Neuron as N } from "@/core/course/network";
import ActivityKind, { type Kind } from "./ActivityKind";
import Neuron from "./Neuron";

export type NodeState = "done" | "next" | "open" | "locked";

export function ModuleHeader({
  neuron,
  title,
  question,
  main,
  studySheet,
}: {
  neuron: N;
  title: string;
  question: string;
  /** The one blue button: the next lesson, the check, or the next module. */
  main: { href: string; label: string };
  studySheet?: string;
}) {
  const { number, done, total } = neuron;
  return (
    <header data-unit={unitOfModule(number)} className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10 lg:gap-14">
      <Neuron neuron={neuron} className="h-28 w-28 sm:h-52 sm:w-52 lg:h-60 lg:w-60" />
      <div className="min-w-0 flex-1">
        <p className="text-muted">
          <Link href="/modules" className="underline-offset-4 hover:text-ink hover:underline">
            Your network
          </Link>
          <span aria-hidden> / </span>Module {number}
        </p>
        <h1 id="module-title" className="mt-2 text-4xl sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{question}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href={main.href} className="btn-primary px-7 py-3.5 text-lg">
            {main.label}
          </Link>
          {studySheet && (
            <Link href={studySheet} className="btn-secondary px-6 py-3.5 text-lg">
              Study sheet
            </Link>
          )}
          <p className="w-full text-muted sm:ml-2 sm:w-auto">{done === total ? "All lessons done" : `${done} of ${total} lessons done`}</p>
        </div>
      </div>
    </header>
  );
}

export function LessonList({ children }: { children: React.ReactNode }) {
  return <ol className="module-path rounded-3xl bg-surface p-2 sm:p-3">{children}</ol>;
}

/** One lesson (or check) on the path. No href = locked: shown, but not a link. */
export function LessonRow({
  state,
  mark,
  href,
  meta,
  kind,
  title,
  summary,
  status,
}: {
  state: NodeState;
  /** What the tile shows before it is finished: the lesson number, or a symbol. */
  mark: string;
  href?: string;
  meta: string;
  /** What you do in it. */
  kind?: Kind;
  title: string;
  summary: string;
  /** Short text at the end of the row, e.g. "8/10" or "Up next". */
  status?: React.ReactNode;
}) {
  const body = (
    <>
      <span className={`path-node path-node--${state} grid h-12 w-12 shrink-0 place-items-center text-lg sm:h-14 sm:w-14`} aria-hidden>
        {state === "done" ? <Check /> : mark}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2.5 text-sm text-muted">
          {meta}
          {/* On phones the status rides on this line so the title and summary get the full width. */}
          {status && <span className="sm:hidden">{status}</span>}
        </span>
        <span className="mt-0.5 block text-lg leading-snug font-semibold tracking-[-0.012em] sm:text-xl">{title}</span>
        <span className="mt-0.5 block leading-snug text-muted">{summary}</span>
        {kind && (
          <span className="mt-1.5 block text-muted md:hidden">
            <ActivityKind kind={kind} className="text-sm font-medium" />
          </span>
        )}
      </span>
      {kind && <span className="hidden w-44 shrink-0 text-muted md:block"><ActivityKind kind={kind} className="text-[0.9375rem]" /></span>}
      <span className="hidden w-24 shrink-0 justify-end sm:flex">{status}</span>
    </>
  );
  const shape = "relative flex items-center gap-4 rounded-2xl p-3 sm:gap-6 sm:p-4";
  return (
    <li data-state={state}>
      {href ? (
        <Link href={href} className={`${state === "next" ? "path-next" : "row-link"} ${shape}`}>
          {body}
        </Link>
      ) : (
        <div className={`${shape} opacity-60`}>{body}</div>
      )}
    </li>
  );
}

const Check = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5 L10 17.5 L19 7" />
  </svg>
);

/** Status pills for the end of a row. */
export function UpNext({ halfway }: { /** They already started this lesson. */ halfway?: boolean }) {
  return <span className="rounded-full bg-primary px-3 py-1 text-sm font-semibold whitespace-nowrap text-on-primary">{halfway ? "Keep going" : "Up next"}</span>;
}
export function Score({ children }: { children: React.ReactNode }) {
  return <span className="text-lg font-semibold text-accent-strong tabular-nums">{children}</span>;
}
