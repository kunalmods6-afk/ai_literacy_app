// Wraps every lesson, check, quiz and practice screen: gives the page its unit's color and puts a
// line at the top saying which module you're in, with a link back to it.

import Link from "next/link";
import ModuleArt, { unitOfModule } from "@/components/art/ModuleArt";

export default function LessonFrame({
  module,
  moduleTitle,
  label,
  children,
}: {
  module: number;
  moduleTitle: string;
  /** What this screen is, e.g. "Lesson 2" or "Module check". */
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div data-page data-unit={unitOfModule(module)} className="lesson-frame relative mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <span className="unit-panel grid h-11 w-11 shrink-0 place-items-center rounded-xl">
          <ModuleArt name={module} className="h-7 w-7" />
        </span>
        <p className="leading-tight">
          <Link href={`/course/${module}`} className="font-semibold underline-offset-4 hover:underline">
            Module {module}: {moduleTitle}
          </Link>
          <span className="block text-sm text-muted">{label}</span>
        </p>
      </div>
      {children}
    </div>
  );
}
