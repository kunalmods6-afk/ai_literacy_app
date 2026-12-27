import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import PrintButton from "@/components/PrintButton";
import ModuleArt from "@/components/art/ModuleArt";
import { COURSE, MODULE_1_CARD, UNITS, lessonCount } from "@/core/course/catalog";
import { TOUR } from "@/core/course/tour";
import { GAMES } from "@/core/games/catalog";
import { LABS } from "@/core/lab/labs";
import { MODULES } from "@/core/modules/registry";

// For grown-ups (parents, teachers, judges): the whole course on one printable page, built from
// the same content files the lessons use, so it never goes out of date.

export const metadata: Metadata = { title: "Course guide for grown-ups · Alzara" };

/** Ends a title with a period, unless it already ends in "?" or "!". */
const sentence = (t: string) => (/[?!.]$/.test(t) ? t : `${t}.`);

export default function GuidePage() {
  return (
    <div className="space-y-16">
      <PageBanner unit={1} art={5} title="What students learn on Alzara" lead="The whole course on one page, for parents, teachers and other grown-ups.">
        <div className="no-print flex flex-wrap gap-3">
          <PrintButton />
          <Link href="/privacy" className="btn-secondary px-6 py-3">
            Privacy
          </Link>
        </div>
      </PageBanner>
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed">
        <p>
          {UNITS.length} units, {COURSE.length + 1} modules, and {lessonCount()} short, hands-on lessons for ages 11 to 14. Each lesson takes about 5
          to 10 minutes: a little reading with quick-check questions, then an activity (sorting, matching, predicting, spotting mistakes,
          choosing what to do, designing, or playing with a simulator). There are no chatbots or AI calls on the site: every answer and piece of
          feedback was written ahead of time. Students don&apos;t type anything into lessons, and every lesson works without an account.
        </p>
        <p>
          There&apos;s more to do between lessons. The{" "}
          <Link href="/lab" className="font-medium text-primary underline-offset-4 hover:underline">
            AI Lab
          </Link>{" "}
          has {LABS.length} small, real AIs to train. They run on the student&apos;s own computer, and drawings are never sent anywhere. There are also {GAMES.length}{" "}
          <Link href="/games" className="font-medium text-primary underline-offset-4 hover:underline">
            short games
          </Link>{" "}
          about AI in everyday life. For students who find reading hard, most computers can read the lessons out loud, and many AI words can be tapped for their meaning.
        </p>
      </div>

      <Link href="/tour" className="card-link no-print flex flex-wrap items-center gap-x-6 gap-y-4 rounded-3xl bg-surface p-6 sm:flex-nowrap">
        <span data-unit={3} className="unit-panel hidden h-20 w-20 shrink-0 place-items-center rounded-2xl sm:grid">
          <ModuleArt name={3} className="h-12 w-12" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xl font-semibold tracking-[-0.015em]">Short on time? See AI in one hour</span>
          <span className="mt-1 block text-muted">A good first look: {TOUR.length} stops with some of our best lessons, a lab and a few games.</span>
        </span>
        <span className="btn-secondary shrink-0 px-6 py-3" aria-hidden>
          Open the tour
        </span>
      </Link>

      {UNITS.map((u) => (
        <section key={u.number} data-unit={u.number} className="space-y-8" aria-labelledby={`guide-unit-${u.number}`}>
          <div className="print-keep border-b border-line pb-5 print:break-after-avoid">
            <p className="text-muted">Unit {u.number}</p>
            <h2 id={`guide-unit-${u.number}`} className="mt-1 text-3xl">
              {u.title}
            </h2>
            <p className="mt-2 text-lg text-muted">{u.question}</p>
          </div>
          {u.modules.map((n) => {
            if (n === 1) {
              return (
                <article key={n} className="print-keep grid gap-x-8 gap-y-3 sm:grid-cols-[5rem_1fr]">
                  <ModuleArt name={n} className="h-16 w-16" />
                <div className="max-w-3xl space-y-2">
                <h3 className="text-xl">Module 1: {MODULE_1_CARD.title}
                  </h3>
                  <ol className="list-decimal space-y-1 pl-6">
                    {MODULES.map((l) => (
                      <li key={l.id}>
                        <strong>{sentence(l.title)}</strong> <span className="text-muted">{l.summary}</span>
                      </li>
                    ))}
                  </ol>
                  </div>
                </article>
              );
            }
            const m = COURSE.find((x) => x.number === n);
            if (!m) return null;
            return (
              <article key={n} className="print-keep grid gap-x-8 gap-y-3 sm:grid-cols-[5rem_1fr]">
                <ModuleArt name={n} className="h-16 w-16" />
                <div className="max-w-3xl space-y-2">
                <h3 className="text-xl">Module {m.number}: {m.title}
                </h3>
                <p className="text-muted">{m.question}</p>
                <ol className="list-decimal space-y-1 pl-6">
                  {m.lessons.map((l) => (
                    <li key={l.id}>
                      <strong>{sentence(l.title)}</strong> <span className="text-muted">Students can {l.goals.join("; and ")}.</span>
                    </li>
                  ))}
                </ol>
                </div>
              </article>
            );
          })}
        </section>
      ))}
    </div>
  );
}
