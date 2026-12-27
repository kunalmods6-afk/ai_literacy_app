import type { Metadata } from "next";
import LessonFrame from "@/components/lesson/LessonFrame";
import { courseShape } from "@/core/course/outline";
import { playAfter } from "@/core/course/playNext";
import { lessonVideo } from "@/core/course/videos";
import LessonExtras from "@/components/lesson/LessonExtras";
import CodingVsAiModule from "@/components/coding-vs-ai/CodingVsAiModule";
import { CODING_VS_AI_LESSON } from "@/core/modules/coding-vs-ai/lesson";

export const metadata: Metadata = {
  title: "Lesson 4: Coding vs AI · Alzara",
};

export default function CodingVsAiPage() {
  return (
    <LessonFrame module={1} moduleTitle="AI Basics" label="Lesson 4: Coding vs AI" video={lessonVideo("1.4")}>
      <LessonExtras lesson="coding-vs-ai" steps={CODING_VS_AI_LESSON}>
        <CodingVsAiModule shape={courseShape()} play={playAfter("1.4")} />
      </LessonExtras>
    </LessonFrame>
  );
}
