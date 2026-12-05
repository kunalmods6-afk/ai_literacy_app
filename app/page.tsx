import Link from "next/link";
import ModuleList from "@/components/ModuleList";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border-2 border-line bg-surface p-7 sm:p-10">
        {/* Decorative shapes */}
        <div
          aria-hidden
          className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-primary-soft"
        />
        <div
          aria-hidden
          className="absolute -right-6 -bottom-20 h-40 w-40 rounded-full bg-accent-soft"
        />

        <div className="relative max-w-xl space-y-5">
          <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-strong">
            4 hands-on modules · free · no sign-up
          </span>
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
            Figure out how AI <span className="text-primary">actually</span> works.
          </h1>
          <p className="text-lg text-muted">
            Less reading, more doing. Sort, match, decide, and even train your own tiny AI.
          </p>
          <Link
            href="/modules/what-is-ai"
            className="btn-primary inline-block rounded-2xl px-7 py-3.5 text-lg font-bold"
          >
            Start Module 1 →
          </Link>
        </div>
      </section>

      <ModuleList />
    </div>
  );
}
