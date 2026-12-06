import Link from "next/link";
import { MODULES } from "@/core/modules/registry";

// Zig-zag positions for the little path picture (same idea as the real path on /modules).
const ART_OFFSETS = ["ml-0", "ml-16", "ml-28", "ml-10"];
// Picture only: shows what the path looks like (gold = finished, blue = next). Not real progress.
const ART_STATES = ["done", "done", "next", "open"] as const;

export default function HomePage() {
  return (
    <section className="rounded-[2rem] bg-primary-soft px-7 py-10 sm:px-12 sm:py-14">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="max-w-xl space-y-6">
          <h1 className="text-4xl leading-[1.08] font-black tracking-tight text-balance sm:text-5xl">
            Figure out how AI works by trying it yourself.
          </h1>
          <p className="max-w-md text-xl font-semibold text-muted">
            Four short lessons. Sort, match, decide, and train a tiny AI of your own. No sign-up needed.
          </p>
          <Link href="/modules" className="btn-primary inline-block rounded-2xl px-8 py-4 text-lg font-black">
            Start learning
          </Link>
        </div>

        <ol className="hidden space-y-5 md:block" aria-hidden>
          {MODULES.map((m, i) => (
            <li key={m.id} className={ART_OFFSETS[i]}>
              <div
                className={`path-node path-node--${ART_STATES[i]} grid h-16 w-16 place-items-center rounded-full text-3xl`}
              >
                {m.icon}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
