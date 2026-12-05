"use client";

import Link from "next/link";
import { MODULES } from "@/core/modules/registry";
import { useProgress } from "@/services/progress/localProgressStore";

export default function ModuleList() {
  const { progress } = useProgress();
  const doneCount = MODULES.filter((m) => progress[m.id]?.completed).length;

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-2xl font-bold tracking-tight">Your modules</h2>
        <div className="flex items-center gap-3 text-sm font-semibold text-muted">
          <span>
            {doneCount} of {MODULES.length} done
          </span>
          <div
            className="h-2.5 w-32 rounded-full bg-line"
            role="progressbar"
            aria-label="Modules completed"
            aria-valuemin={0}
            aria-valuemax={MODULES.length}
            aria-valuenow={doneCount}
          >
            <div
              className="h-2.5 rounded-full bg-primary transition-all"
              style={{ width: `${(doneCount / MODULES.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {MODULES.map((m) => {
          const done = progress[m.id];
          const body = (
            <div className="flex gap-4">
              <div
                className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl ${
                  m.available ? "bg-primary-soft" : "bg-line/60 grayscale"
                }`}
                aria-hidden
              >
                {m.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-primary">Module {m.number}</span>
                  {done ? (
                    <span className="rounded-full bg-success-soft px-2 py-0.5 text-xs font-bold text-success">
                      ✓ Done · {done.bestScore}/{done.total}
                    </span>
                  ) : !m.available ? (
                    <span className="rounded-full bg-line/60 px-2 py-0.5 text-xs font-semibold text-muted">
                      Coming soon
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-1 text-xl font-bold tracking-tight">{m.title}</h3>
                <p className="mt-1 text-muted">{m.summary}</p>
                {m.available && (
                  <p className="mt-3 font-bold text-primary">{done ? "Play again →" : "Start →"}</p>
                )}
              </div>
            </div>
          );

          return (
            <li key={m.id}>
              {m.available ? (
                <Link
                  href={`/modules/${m.id}`}
                  className="block h-full rounded-3xl border-2 border-line bg-surface p-5 shadow-[0_4px_0_var(--line)] transition hover:-translate-y-0.5 hover:border-primary"
                >
                  {body}
                </Link>
              ) : (
                <div className="h-full rounded-3xl border-2 border-dashed border-line p-5 opacity-75">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
