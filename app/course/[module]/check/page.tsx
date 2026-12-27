import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ModuleCheckRunner from "@/components/course/ModuleCheckRunner";
import { COURSE, getModule } from "@/core/course/catalog";
import { moduleCheckRounds } from "@/core/course/review";

// The end-of-module check for Modules 2-30 (Module 1 has its own quiz at /quiz/ai-basics).

export function generateStaticParams() {
  return COURSE.map((m) => ({ module: String(m.number) }));
}

function find(module: string) {
  return /^\d+$/.test(module) ? getModule(Number(module)) : undefined;
}

export async function generateMetadata({ params }: PageProps<"/course/[module]/check">): Promise<Metadata> {
  const m = find((await params).module);
  return { title: m ? `Module ${m.number} check: ${m.title} · Alzara` : "Alzara" };
}

export default async function ModuleCheckPage({ params }: PageProps<"/course/[module]/check">) {
  const m = find((await params).module);
  if (!m) notFound();
  const nextModule = getModule(m.number + 1);
  return (
    <ModuleCheckRunner
      moduleNumber={m.number}
      moduleTitle={m.title}
      rounds={moduleCheckRounds(m)}
      next={nextModule ? { href: `/course/${nextModule.number}`, label: `Next: Module ${nextModule.number}` } : null}
    />
  );
}
