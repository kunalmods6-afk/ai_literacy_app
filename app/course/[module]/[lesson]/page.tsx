import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonRunner from "@/components/course/CourseLessonRunner";
import LessonExtras from "@/components/lesson/LessonExtras";
import { COURSE, getLesson, getModule, nextLessonAfter } from "@/core/course/catalog";
import { GLOSSARY } from "@/core/course/glossary";
import { courseShape } from "@/core/course/outline";
import { activityPictures } from "@/core/course/pictures";
import { playAfter } from "@/core/course/playNext";
import { lessonVideo } from "@/core/course/videos";

// One lesson from Modules 2-30. Only this lesson's content is sent to the browser.

export function generateStaticParams() {
  return COURSE.flatMap((m) => m.lessons.map((l) => ({ module: String(m.number), lesson: String(l.number) })));
}

function find(module: string, lesson: string) {
  if (!/^\d+$/.test(module) || !/^\d+$/.test(lesson)) return undefined;
  const m = getModule(Number(module));
  const l = getLesson(Number(module), Number(lesson));
  return m && l ? { m, l } : undefined;
}

export async function generateMetadata({ params }: PageProps<"/course/[module]/[lesson]">): Promise<Metadata> {
  const { module, lesson } = await params;
  const found = find(module, lesson);
  if (!found) return { title: "Alzara" };
  return { title: `Lesson ${found.l.id}: ${found.l.title} · Alzara`, description: found.l.summary };
}

export default async function LessonPage({ params }: PageProps<"/course/[module]/[lesson]">) {
  const { module, lesson } = await params;
  const found = find(module, lesson);
  if (!found) notFound();
  return (
    <LessonExtras lesson={found.l.id} steps={found.l.steps} alsoDraw={activityPictures(found.l.activity)}>
      <CourseLessonRunner
        lesson={found.l}
        moduleNumber={found.m.number}
        moduleTitle={found.m.title}
        next={nextLessonAfter(found.m.number, found.l.number)}
        shape={courseShape()}
        words={GLOSSARY.filter((g) => g.lesson === found.l.id)}
        play={playAfter(found.l.id)}
        video={lessonVideo(found.l.id)}
      />
    </LessonExtras>
  );
}
