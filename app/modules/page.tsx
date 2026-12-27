import type { Metadata } from "next";
import Link from "next/link";
import CourseMap from "@/components/course/CourseMap";
import CourseProgressLine from "@/components/course/CourseProgressLine";
import { courseOutline } from "@/core/course/outline";
import { COURSE, MODULE_1_CARD, UNITS } from "@/core/course/catalog";

export const metadata: Metadata = {
  title: "Modules · Alzara",
};

export default function ModulesPage() {
  const outline = courseOutline();
  const summaries = Object.fromEntries([MODULE_1_CARD, ...COURSE].map((m) => [m.number, m.summary]));
  const questions = Object.fromEntries(UNITS.map((u) => [u.number, u.question]));
  return (
    <div id="course-map" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <h1 className="text-4xl">Your network</h1>
          <p className="mt-1.5 text-lg text-muted">Each circle is a module. Finish its lessons to fill the ring and light it up.</p>
        </div>
        <CourseProgressLine outline={outline} />
      </div>
      <CourseMap outline={outline} summaries={summaries} questions={questions} />
      <p className="text-muted">
        Go in order or jump around. Only have an hour?{" "}
        <Link href="/tour" className="font-medium text-primary underline-offset-4 hover:underline">
          Take the tour ›
        </Link>
      </p>
    </div>
  );
}
