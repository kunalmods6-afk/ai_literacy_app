import type { Metadata } from "next";
import LessonFrame from "@/components/lesson/LessonFrame";
import WhatIsAiModule from "@/components/what-is-ai/WhatIsAiModule";

export const metadata: Metadata = {
  title: "Lesson 1: What is AI? · Alzara",
};

export default function WhatIsAiPage() {
  return (
    <LessonFrame module={1} moduleTitle="AI Basics" label="Lesson 1: What is AI?">
      <WhatIsAiModule />
    </LessonFrame>
  );
}
