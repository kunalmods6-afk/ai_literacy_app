// The progress bar at the top of a lesson. One segment per part ("Learn", "Sort"); the learn part
// is split into its steps, so students can see exactly how much is left.

interface Props {
  parts: readonly string[];
  /** Index of the part the student is on. */
  current: number;
  /** Extra detail for the current part, like "3 of 6". */
  detail?: string;
}

export default function ModuleProgress({ parts, current, detail }: Props) {
  const steps = detail?.match(/^(\d+) of (\d+)$/);

  function name(i: number, className: string) {
    const here = i === current;
    return (
      <span key={parts[i]} className={`truncate text-sm font-medium ${here ? "text-ink" : "text-muted"} ${className}`}>
        {parts[i]}
        {i < current && <span className="sr-only"> (done)</span>}
        {here && detail && <span className="text-muted"> {detail}</span>}
      </span>
    );
  }

  return (
    <nav aria-label="Lesson progress">
      <div className="flex gap-3">
        {parts.map((part, i) => {
          const here = i === current;
          const [at, of] = here && steps ? [Number(steps[1]), Number(steps[2])] : [here ? 1 : 0, 1];
          return (
            <div key={part} className={`min-w-0 ${here && steps ? "flex-[2]" : "flex-1"}`} aria-current={here ? "step" : undefined}>
              <span className="flex gap-1" aria-hidden>
                {Array.from({ length: of }, (_, s) => (
                  <span key={s} className={`h-1.5 flex-1 rounded-full ${i < current || s < at ? "bg-primary" : "bg-fill-strong"}`} />
                ))}
              </span>
              {name(i, "mt-2 hidden sm:block")}
            </div>
          );
        })}
      </div>
      {/* Phones: the names share a row of their own, so a long one has room. */}
      <div className="mt-2 flex justify-between gap-4 sm:hidden">{parts.map((_, i) => name(i, i === current ? "shrink-0" : "min-w-0"))}</div>
    </nav>
  );
}
