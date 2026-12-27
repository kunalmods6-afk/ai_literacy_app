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
  return (
    <nav aria-label="Lesson progress" className="flex gap-3">
      {parts.map((name, i) => {
        const here = i === current;
        const [at, of] = here && steps ? [Number(steps[1]), Number(steps[2])] : [here ? 1 : 0, 1];
        return (
          <div key={name} className={`min-w-0 ${here && steps ? "flex-[2]" : "flex-1"}`} aria-current={here ? "step" : undefined}>
            <span className="flex gap-1" aria-hidden>
              {Array.from({ length: of }, (_, s) => (
                <span key={s} className={`h-1.5 flex-1 rounded-full ${i < current || s < at ? "bg-primary" : "bg-fill-strong"}`} />
              ))}
            </span>
            <span className={`mt-2 block truncate text-sm font-medium ${here ? "text-ink" : "text-muted"}`}>
              {name}
              {i < current && <span className="sr-only"> (done)</span>}
              {here && detail && <span className="font-medium text-muted"> {detail}</span>}
            </span>
          </div>
        );
      })}
    </nav>
  );
}
