"use client";

import Link from "next/link";
import { MODULES } from "@/core/modules/registry";
import { useProgress } from "@/services/progress/localProgressStore";

export default function ModuleList() {
  const { progress } = useProgress();

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {MODULES.map((m) => {
        const done = progress[m.id];
        const body = (
          <>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-indigo-600">Module {m.number}</span>
              {done ? (
                <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                  ✓ Done · {done.bestScore}/{done.total}
                </span>
              ) : !m.available ? (
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">
                  Coming soon
                </span>
              ) : null}
            </div>
            <h2 className="mt-2 text-xl font-bold">{m.title}</h2>
            <p className="mt-1 text-slate-600">{m.summary}</p>
          </>
        );

        return (
          <li key={m.id}>
            {m.available ? (
              <Link
                href={`/modules/${m.id}`}
                className="block h-full rounded-2xl border-2 border-slate-200 bg-white p-5 transition hover:border-indigo-400 hover:shadow-md"
              >
                {body}
              </Link>
            ) : (
              <div className="h-full rounded-2xl border-2 border-dashed border-slate-200 bg-white/60 p-5 opacity-70">
                {body}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
