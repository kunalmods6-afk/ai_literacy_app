"use client";

// Small pieces the six kinds of game share: the number meters and the shape of a finished game.

/** What a game hands back when it ends: the score, and a list of what happened to look back on. */
export interface GameResult {
  score: number;
  recapTitle: string;
  recap: { ok: boolean; text: string; note?: string }[];
}
export interface PlayProps<G> {
  game: G;
  seed: number;
  onDone: (result: GameResult) => void;
}

/** One number with a bar. `goal` draws a mark on the bar; `delta` shows what just changed. */
export function Meter({ label, value, goal, delta, tone = "primary", suffix = "", lowIsGood = false }: {
  label: string;
  value: number;
  goal?: number;
  delta?: number;
  tone?: "primary" | "success" | "warn";
  suffix?: string;
  lowIsGood?: boolean;
}) {
  const good = delta !== undefined && (lowIsGood ? delta < 0 : delta > 0);
  return (
    <div className="min-w-0 flex-1 rounded-2xl bg-surface px-3 py-2.5 ring-1 sm:px-4 sm:py-3 ring-line">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
        <p className="text-xs font-medium text-muted sm:text-sm">{label}</p>
        <p className="font-semibold tabular-nums">
          {!!delta && (
            <span className={`mr-1.5 text-sm ${good ? "text-success" : "text-warn"}`}>
              {delta > 0 ? "+" : "−"}
              {Math.abs(delta)}
            </span>
          )}
          {value}
          {suffix}
        </p>
      </div>
      <div className="relative mt-2 h-2 rounded-full bg-fill-strong" aria-hidden>
        <div
          className={`h-full rounded-full transition-[width] duration-300 ${tone === "success" ? "bg-success" : tone === "warn" ? "bg-warn" : "bg-primary"}`}
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
        {goal !== undefined && <span className="absolute -top-1 h-4 w-0.5 rounded bg-ink" style={{ left: `${goal}%` }} />}
      </div>
      {goal !== undefined && <p className="mt-1.5 text-xs text-muted">Goal: {goal}</p>}
    </div>
  );
}

export function TurnLabel({ children }: { children: React.ReactNode }) {
  return <p className="rounded-full bg-surface px-3.5 py-1 text-sm font-medium">{children}</p>;
}
