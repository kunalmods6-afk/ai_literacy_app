import type { Metadata } from "next";
import ContinueCard from "@/components/course/ContinueCard";
import CourseMap from "@/components/course/CourseMap";
import { courseOutline } from "@/core/course/outline";
import { COURSE, MODULE_1_CARD, UNITS, lessonCount } from "@/core/course/catalog";

export const metadata: Metadata = {
  title: "Modules · Alzara",
};

export default function ModulesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl sm:text-5xl">Modules</h1>
        <p className="mt-3 text-lg text-muted">
          {COURSE.length + 1} modules and {lessonCount()} lessons, 5 to 10 minutes each. Go in order or jump around.
        </p>
      </div>
      <ContinueCard outline={courseOutline()} />
      <CourseMap units={UNITS} module1={MODULE_1_CARD} modules={COURSE.map((m) => ({ number: m.number, title: m.title, icon: m.icon, summary: m.summary, lessons: m.lessons.map((l) => ({ id: l.id })) }))} />
    </div>
  );
}
