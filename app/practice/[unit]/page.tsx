import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PracticeRunner from "@/components/course/PracticeRunner";
import { COURSE, UNITS } from "@/core/course/catalog";
import { practiceRounds } from "@/core/course/review";

// Mixed practice for one unit. Only that unit's questions are sent to the browser.

export function generateStaticParams() {
  return UNITS.map((u) => ({ unit: String(u.number) }));
}

function find(unit: string) {
  return /^\d+$/.test(unit) ? UNITS.find((u) => u.number === Number(unit)) : undefined;
}

export async function generateMetadata({ params }: PageProps<"/practice/[unit]">): Promise<Metadata> {
  const u = find((await params).unit);
  return { title: u ? `Unit ${u.number} practice · Alzara` : "Alzara" };
}

export default async function PracticePage({ params }: PageProps<"/practice/[unit]">) {
  const u = find((await params).unit);
  if (!u) notFound();
  const rounds = practiceRounds(COURSE.filter((m) => u.modules.includes(m.number)));
  return <PracticeRunner unit={u.number} title={u.title} rounds={rounds} />;
}
