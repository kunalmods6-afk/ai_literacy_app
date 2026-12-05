// The "Part 1: Learn ── Part 2: Sort" bar at the top of every module.

interface Props {
  parts: readonly string[];
  /** Index of the part the student is on. */
  current: number;
  /** Extra detail for the current part, like "3 of 6". */
  detail?: string;
}

export default function ModuleProgress({ parts, current, detail }: Props) {
  return (
    <nav aria-label="Lesson progress" className="flex items-center gap-2 text-xs font-semibold sm:text-sm">
      {parts.map((name, i) => (
        <span key={name} className="contents">
          {i > 0 && <span className="h-px min-w-4 flex-1 bg-line" aria-hidden />}
          <span
            className={`whitespace-nowrap ${i === current ? "text-primary" : "text-muted"}`}
            aria-current={i === current ? "step" : undefined}
          >
            <span className="hidden sm:inline">Part </span>
            {i + 1}: {name}
            {i < current && " ✓"}
            {i === current && detail && ` (${detail})`}
          </span>
        </span>
      ))}
    </nav>
  );
}
