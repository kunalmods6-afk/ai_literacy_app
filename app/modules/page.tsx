import type { Metadata } from "next";
import LessonList from "@/components/LessonList";
import { COURSE_MODULES } from "@/core/modules/registry";

export const metadata: Metadata = {
  title: "Modules · AI Explorers",
};

export default function ModulesPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Modules</h1>
        <p className="text-lg text-muted">
          Pick a lesson. Go in order if it&apos;s your first time. Your progress saves in this browser.
        </p>
      </div>

      {COURSE_MODULES.map((m, i) => (
        <LessonList key={m.title} module={m} number={i + 1} />
      ))}
    </div>
  );
}
