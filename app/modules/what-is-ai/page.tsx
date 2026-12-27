import type { Metadata } from "next";
import LessonFrame from "@/components/lesson/LessonFrame";
import { courseShape } from "@/core/course/outline";
import { playAfter } from "@/core/course/playNext";
import LessonExtras from "@/components/lesson/LessonExtras";
import WhatIsAiModule from "@/components/what-is-ai/WhatIsAiModule";
import { WHAT_IS_AI_LESSON } from "@/core/modules/what-is-ai/lesson";

export const metadata: Metadata = {
  title: "Lesson 1: What is AI? · Alzara",
};

export default function WhatIsAiPage() {
  return (
    <LessonFrame module={1} moduleTitle="AI Basics" label="Lesson 1: What is AI?">
      <LessonExtras lesson="what-is-ai" steps={WHAT_IS_AI_LESSON}>
        <WhatIsAiModule shape={courseShape()} play={playAfter("1.1")} />
      </LessonExtras>
    </LessonFrame>
  );
}
