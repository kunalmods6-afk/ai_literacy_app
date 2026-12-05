// The circular "8/10" score shown on results screens.

export default function ScoreRing({ correct, total }: { correct: number; total: number }) {
  const pct = total ? (correct / total) * 100 : 0;
  return (
    <div
      className="animate-pop mx-auto grid h-40 w-40 place-items-center rounded-full"
      style={{ background: `conic-gradient(var(--primary) ${pct}%, var(--line) 0)` }}
      role="img"
      aria-label={`${correct} out of ${total} correct`}
    >
      <div className="grid h-32 w-32 place-items-center rounded-full bg-canvas">
        <span className="text-4xl font-extrabold">
          {correct}
          <span className="text-xl text-muted">/{total}</span>
        </span>
      </div>
    </div>
  );
}
