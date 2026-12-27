import type { Metadata } from "next";
import LessonFrame from "@/components/lesson/LessonFrame";
import ProsConsModule from "@/components/pros-vs-cons/ProsConsModule";

export const metadata: Metadata = {
  title: "Lesson 3: Pros vs Cons · Alzara",
};

export default function ProsConsPage() {
  return (
    <LessonFrame module={1} moduleTitle="AI Basics" label="Lesson 3: Pros vs cons">
      <ProsConsModule />
    </LessonFrame>
  );
}
