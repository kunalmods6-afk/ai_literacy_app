import type { Metadata } from "next";
import LessonFrame from "@/components/lesson/LessonFrame";
import { courseShape } from "@/core/course/outline";
import { playAfter } from "@/core/course/playNext";
import { lessonVideo } from "@/core/course/videos";
import LessonExtras from "@/components/lesson/LessonExtras";
import RealWorldModule from "@/components/ai-in-real-world/RealWorldModule";
import { REAL_WORLD_LESSON } from "@/core/modules/ai-in-real-world/lesson";

export const metadata: Metadata = {
  title: "Lesson 2: AI in the Real World · Alzara",
};

export default function RealWorldPage() {
  return (
    <LessonFrame module={1} moduleTitle="AI Basics" label="Lesson 2: AI in the real world" video={lessonVideo("1.2")}>
      <LessonExtras lesson="ai-in-real-world" steps={REAL_WORLD_LESSON}>
        <RealWorldModule shape={courseShape()} play={playAfter("1.2")} />
      </LessonExtras>
    </LessonFrame>
  );
}
