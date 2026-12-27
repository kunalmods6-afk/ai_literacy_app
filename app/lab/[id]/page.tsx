import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import DrawLab from "@/components/lab/DrawLab";
import GroupsLab from "@/components/lab/GroupsLab";
import MazeLab from "@/components/lab/MazeLab";
import WordLab from "@/components/lab/WordLab";
import { LabFrame } from "@/components/lab/parts";
import { getLesson } from "@/core/course/catalog";
import { LABS, getLab, type LabId } from "@/core/lab/labs";

// One lab. The frame (title, things to try, explanation) is shared; the machine in it isn't.

const SCREENS: Record<LabId, ComponentType> = { draw: DrawLab, maze: MazeLab, words: WordLab, groups: GroupsLab };

export function generateStaticParams() {
  return LABS.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: PageProps<"/lab/[id]">): Promise<Metadata> {
  const lab = getLab((await params).id);
  return lab ? { title: `${lab.title} · Alzara`, description: lab.blurb } : { title: "Alzara" };
}

export default async function OneLabPage({ params }: PageProps<"/lab/[id]">) {
  const lab = getLab((await params).id);
  if (!lab) notFound();
  const Screen = SCREENS[lab.id];
  const [m, l] = lab.lesson.split(".").map(Number);
  const next = LABS[(LABS.indexOf(lab) + 1) % LABS.length];
  return (
    <LabFrame lab={lab} lesson={{ href: `/course/${m}/${l}`, label: `Lesson ${lab.lesson}: ${getLesson(m, l)?.title ?? ""}` }} next={{ href: `/lab/${next.id}`, label: `Next lab: ${next.title}` }}>
      <Screen />
    </LabFrame>
  );
}
