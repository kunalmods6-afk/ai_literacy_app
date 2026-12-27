import type { Metadata } from "next";
import LessonFrame from "@/components/lesson/LessonFrame";
import RealWorldModule from "@/components/ai-in-real-world/RealWorldModule";

export const metadata: Metadata = {
  title: "Lesson 2: AI in the Real World · Alzara",
};

export default function RealWorldPage() {
  return (
    <LessonFrame module={1} moduleTitle="AI Basics" label="Lesson 2: AI in the real world">
      <RealWorldModule />
    </LessonFrame>
  );
}
