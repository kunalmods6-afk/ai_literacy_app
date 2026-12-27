import type { Metadata } from "next";
import LessonFrame from "@/components/lesson/LessonFrame";
import { courseShape } from "@/core/course/outline";
import { playAfter } from "@/core/course/playNext";
import LessonExtras from "@/components/lesson/LessonExtras";
import ProsConsModule from "@/components/pros-vs-cons/ProsConsModule";
import { PROS_CONS_LESSON } from "@/core/modules/pros-vs-cons/lesson";

export const metadata: Metadata = {
  title: "Lesson 3: Pros vs Cons · Alzara",
};

export default function ProsConsPage() {
  return (
    <LessonFrame module={1} moduleTitle="AI Basics" label="Lesson 3: Pros vs cons">
      <LessonExtras lesson="pros-vs-cons" steps={PROS_CONS_LESSON}>
        <ProsConsModule shape={courseShape()} play={playAfter("1.3")} />
      </LessonExtras>
    </LessonFrame>
  );
}
