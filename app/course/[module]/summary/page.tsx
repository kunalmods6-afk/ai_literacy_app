import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { unitOfModule } from "@/components/art/ModuleArt";
import PageBanner from "@/components/PageBanner";
import PrintButton from "@/components/PrintButton";
import { COURSE, getModule } from "@/core/course/catalog";
import { GLOSSARY } from "@/core/course/glossary";

// A one-page study sheet for a module: every lesson's takeaways and new words. Printable.
// Server-only: no browser code at all.

export function generateStaticParams() {
  return COURSE.map((m) => ({ module: String(m.number) }));
}

function find(module: string) {
  return /^\d+$/.test(module) ? getModule(Number(module)) : undefined;
}

export async function generateMetadata({ params }: PageProps<"/course/[module]/summary">): Promise<Metadata> {
  const m = find((await params).module);
  return { title: m ? `Module ${m.number} study sheet · Alzara` : "Alzara" };
}

export default async function SummaryPage({ params }: PageProps<"/course/[module]/summary">) {
  const m = find((await params).module);
  if (!m) notFound();
  return (
    <div data-page data-unit={unitOfModule(m.number)} className="space-y-10">
      <PageBanner
        unit={unitOfModule(m.number)}
        art={m.number}
        title={m.title}
        lead={m.question}
        above={
          <>
            <Link href={`/course/${m.number}`} className="hover:text-ink">
              Module {m.number}
            </Link>
            <span aria-hidden> / </span>Study sheet
          </>
        }
      >
        <div className="no-print flex flex-wrap gap-3">
          <PrintButton label="Print this sheet" />
          <Link href={`/course/${m.number}/check`} className="btn-secondary px-6 py-3">
            Take the module check
          </Link>
        </div>
      </PageBanner>
      <div className="mx-auto max-w-3xl space-y-5">
      {m.lessons.map((l) => {
        const words = GLOSSARY.filter((g) => g.lesson === l.id);
        return (
          <section key={l.id} className="print-keep space-y-3 rounded-3xl bg-surface p-6 sm:p-8" aria-labelledby={`sum-${l.id}`}>
            <h2 id={`sum-${l.id}`} className="text-xl">
              <span className="text-primary">{l.id}</span> {l.title}
            </h2>
            <ul className="space-y-1.5">
              {l.takeaways.map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            {words.length > 0 && (
              <dl className="space-y-1 border-t-2 border-line pt-4">
                {words.map((w) => (
                  <div key={w.term}>
                    <dt className="inline font-black">{w.term}: </dt>
                    <dd className="inline text-muted">{w.meaning}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        );
      })}
      </div>
    </div>
  );
}
