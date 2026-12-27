import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { GLOSSARY } from "@/core/course/glossary";
import { courseOutline } from "@/core/course/outline";

// The AI glossary. Letter links jump down the page (no search box: CLAUDE.md avoids free-text inputs).

export const metadata: Metadata = { title: "AI Glossary · Alzara" };

function letterOf(term: string) {
  return term[0].toUpperCase();
}

export default function GlossaryPage() {
  const lessons = new Map(courseOutline().lessons.map((l) => [l.id, l]));
  const letters = [...new Set(GLOSSARY.map((g) => letterOf(g.term)))];

  return (
    <div data-unit={2} className="space-y-10">
      <PageBanner
        unit={2}
        art="glossary"
        title="AI words, in plain language"
        lead={`${GLOSSARY.length} words. Each one links to the lesson where you can try it out.`}
      />

      <nav aria-label="Jump to a letter" className="flex flex-wrap gap-1.5">
        {letters.map((L) => (
          <a key={L} href={`#letter-${L}`} className="option grid h-10 w-10 place-items-center text-sm font-medium">
            {L}
          </a>
        ))}
      </nav>

      {letters.map((L) => (
        <section key={L} id={`letter-${L}`} aria-labelledby={`h-${L}`} className="grid scroll-mt-28 gap-x-10 gap-y-4 border-t border-line pt-7 lg:grid-cols-[8rem_1fr]">
          <h2 id={`h-${L}`} className="text-4xl">
            {L}
          </h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {GLOSSARY.filter((g) => letterOf(g.term) === L).map((g) => {
              const lesson = lessons.get(g.lesson);
              return (
                <div key={g.term} className="space-y-1.5">
                  <dt className="text-lg font-semibold">
                    {g.term}
                  </dt>
                  <dd className="leading-relaxed">{g.meaning}</dd>
                  {lesson && (
                    <dd>
                      <Link href={lesson.href} className="text-sm font-extrabold text-primary hover:underline">
                        Lesson {lesson.id}: {lesson.title}
                      </Link>
                    </dd>
                  )}
                </div>
              );
            })}
          </dl>
        </section>
      ))}
    </div>
  );
}
