import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LessonPath from "@/components/LessonPath";
import CoursePath from "@/components/course/CoursePath";
import { COURSE, getModule, moduleCard } from "@/core/course/catalog";
import { COURSE_MODULES } from "@/core/modules/registry";

// One module's lesson path. Module 1 (AI Basics) uses its original path; Modules 2-30 use CoursePath.

export function generateStaticParams() {
  return [{ module: "1" }, ...COURSE.map((m) => ({ module: String(m.number) }))];
}

export async function generateMetadata({ params }: PageProps<"/course/[module]">): Promise<Metadata> {
  const { module } = await params;
  const m = module === "1" ? { title: "AI Basics", summary: "What AI is, where you meet it, when to trust it, and how it learns." } : getModule(Number(module));
  return m ? { title: `Module ${module}: ${m.title} · Alzara`, description: m.summary } : { title: "Alzara" };
}

export default async function ModulePage({ params }: PageProps<"/course/[module]">) {
  const { module } = await params;
  if (module === "1") {
    return (
      <div className="space-y-10">
        <LessonPath module={COURSE_MODULES[0]} number={1} />
        <ModuleNav number={1} />
      </div>
    );
  }
  const m = /^\d+$/.test(module) ? getModule(Number(module)) : undefined;
  if (!m) notFound();
  return (
    <div className="space-y-10">
      <CoursePath module={moduleCard(m)} nextModule={getModule(m.number + 1)?.number} />
      <ModuleNav number={m.number} />
    </div>
  );
}

/** Previous and next module links at the bottom of a module page. */
function ModuleNav({ number }: { number: number }) {
  const prev = number === 2 ? { number: 1, title: "AI Basics" } : getModule(number - 1);
  const next = getModule(number + 1);
  return (
    <nav aria-label="Other modules" className="mt-10 flex flex-wrap justify-between gap-3 border-t border-line pt-8">
      {prev ? (
        <Link href={`/course/${prev.number}`} className="btn-secondary rounded-full px-5 py-2.5 text-sm font-medium">
          ‹ Module {prev.number}: {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={`/course/${next.number}`} className="btn-secondary rounded-full px-5 py-2.5 text-sm font-medium">
          Module {next.number}: {next.title} ›
        </Link>
      )}
    </nav>
  );
}
