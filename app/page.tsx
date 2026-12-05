import Link from "next/link";
import Constellation from "@/components/Constellation";
import ModuleList from "@/components/ModuleList";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="starfield relative overflow-hidden rounded-3xl border-2 border-line bg-surface px-7 py-10 sm:px-12 sm:py-16">
        <div className="relative grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="max-w-xl space-y-6">
          <h1 className="text-4xl leading-[1.1] font-extrabold tracking-tight sm:text-5xl">
            Figure out how AI works by trying it yourself.
          </h1>
          <p className="max-w-md text-lg text-muted">
            Four short modules. Sort, match, decide, and train a tiny AI of your own. No sign-up
            needed.
          </p>
          <Link
            href="/modules/what-is-ai"
            className="btn-primary inline-block rounded-2xl px-7 py-3.5 text-lg font-bold"
          >
            Start module 1
          </Link>
        </div>
        <Constellation className="hidden w-[240px] md:block lg:w-[300px]" />
        </div>
      </section>

      <ModuleList />
    </div>
  );
}
