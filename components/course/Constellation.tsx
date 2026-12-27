// Shared pieces of a module page: a large-title header with progress, then one bordered list
// with a row per lesson (number tile, title, one line of detail, and a status at the end).
// Used by CoursePath (Modules 2-30) and LessonPath (Module 1). Tiles: green check = finished,
// blue = up next, outlined number = not started.

import Link from "next/link";
import { unitOfModule } from "@/components/art/ModuleArt";
import PageBanner from "@/components/PageBanner";

export type NodeState = "done" | "next" | "open" | "locked";

export function ModuleHeader({
  number,
  title,
  question,
  done,
  total,
  studySheet,
}: {
  number: number;
  title: string;
  question: string;
  done: number;
  total: number;
  studySheet?: string;
}) {
  return (
    <PageBanner
      unit={unitOfModule(number)}
      art={number}
      title={title}
      titleId="module-title"
      lead={question}
      above={
        <>
          <Link href="/modules" className="hover:text-ink">
            All modules
          </Link>
          <span aria-hidden> / </span>Module {number}
        </>
      }
    >
      <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
        <div
          className="flex items-center gap-3 text-sm text-muted"
          role="progressbar"
          aria-label="Lessons completed"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
        >
          <span className="flex gap-1.5" aria-hidden>
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className={`h-1.5 w-8 rounded-full ${i < done ? "bg-primary" : "bg-fill-strong"}`} />
            ))}
          </span>
          {done} of {total} done
        </div>
        {studySheet && (
          <Link href={studySheet} className="btn-secondary px-5 py-2 text-sm">
            Study sheet
          </Link>
        )}
      </div>
    </PageBanner>
  );
}

/** The rounded surface that holds the rows. */
export function RowGroup({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <div>
      {label && <h2 className="mb-4 text-xl">{label}</h2>}
      <ol className="inset-group">{children}</ol>
    </div>
  );
}

/** One lesson (or check) in the list. No href = locked: shown, but not a link. */
export function LessonRow({
  state,
  mark,
  href,
  meta,
  title,
  summary,
  status,
}: {
  state: NodeState;
  /** What the tile shows before it is finished: the lesson number, or a symbol. */
  mark: string;
  href?: string;
  meta: string;
  title: string;
  summary: string;
  /** Short text at the end of the row, e.g. "8/10" or "Up next". */
  status?: React.ReactNode;
}) {
  const body = (
    <>
      <Tile state={state} mark={mark} />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-[0.8125rem] text-muted">
          {meta}
          {/* On phones the status rides on this line so the title and summary get the full width. */}
          {status && <span className="text-xs sm:hidden">{status}</span>}
        </span>
        <span className="mt-0.5 block text-lg leading-snug font-semibold tracking-[-0.012em]">{title}</span>
        <span className="mt-0.5 block text-[0.9375rem] leading-snug text-muted">{summary}</span>
      </span>
      <span className="flex shrink-0 items-center gap-2 pl-1 text-sm sm:pl-2">
        {status && <span className="hidden sm:inline-flex">{status}</span>}
        {href && (
          <span aria-hidden className="nudge text-lg text-muted/60">
            ›
          </span>
        )}
      </span>
    </>
  );
  return (
    <li>
      {href ? (
        <Link href={href} className="row-link group flex items-center gap-3 px-4 py-4 sm:gap-6 sm:px-7">
          {body}
        </Link>
      ) : (
        <div className="flex items-center gap-3 px-4 py-4 opacity-60 sm:gap-6 sm:px-7">{body}</div>
      )}
    </li>
  );
}

/** Status pills for the end of a row. */
export function UpNext() {
  return <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-on-primary">Up next</span>;
}
export function Score({ children }: { children: React.ReactNode }) {
  return <span className="font-semibold text-accent-strong tabular-nums">{children}</span>;
}

export function Tile({ state, mark }: { state: NodeState; mark: string }) {
  return (
    <span className={`path-node path-node--${state} grid h-11 w-11 shrink-0 place-items-center sm:h-12 sm:w-12`} aria-hidden>
      {state === "done" ? "✓" : mark}
    </span>
  );
}
