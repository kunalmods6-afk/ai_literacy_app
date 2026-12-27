import type { Metadata } from "next";
import LessonFrame from "@/components/lesson/LessonFrame";
import CodingVsAiModule from "@/components/coding-vs-ai/CodingVsAiModule";

export const metadata: Metadata = {
  title: "Lesson 4: Coding vs AI · Alzara",
};

export default function CodingVsAiPage() {
  return (
    <LessonFrame module={1} moduleTitle="AI Basics" label="Lesson 4: Coding vs AI">
      <CodingVsAiModule />
    </LessonFrame>
  );
}
