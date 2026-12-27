// The big score on results screens: a ring that fills to the score.
// Gold, because a score is something you earned. It sweeps round once (`.dial-sweep`).

export default function ScoreRing({ correct, total }: { correct: number; total: number }) {
  const pct = total ? correct / total : 0;
  const r = 66;
  const c = 2 * Math.PI * r;
  return (
    <div className="animate-pop relative mx-auto h-44 w-44" role="img" aria-label={`${correct} out of ${total} correct`}>
      <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="80" cy="80" r={r} fill="none" stroke="var(--fill-strong)" strokeWidth="13" />
        {pct > 0 && (
          <circle
            cx="80"
            cy="80"
            r={r}
            fill="none"
            stroke="var(--accent)" strokeLinecap="round"
            strokeWidth="13"
            strokeDasharray={`${c} ${c}`}
            strokeDashoffset={c * (1 - pct)}
            className="dial-sweep"
            style={{ ["--dial-c" as string]: c }}
          />
        )}
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display text-5xl leading-none font-semibold">
          {correct}
          <span className="text-2xl text-muted">/{total}</span>
        </span>
      </div>
    </div>
  );
}
