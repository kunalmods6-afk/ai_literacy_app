// The little circle for one tour stop: a number, or a tick once it's answered. `here` marks the stop
// you're on, answered or not.

const LOOK = {
  done: "bg-success-soft text-success",
  here: "bg-primary text-on-primary",
  open: "bg-fill text-muted",
};

export default function StopMark({ number, done, here, className = "" }: { number: number; done: boolean; here?: boolean; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-semibold tabular-nums ${LOOK[here ? "here" : done ? "done" : "open"]} ${className}`}>
      {done ? (
        <svg viewBox="0 0 24 24" className="h-[52%] w-[52%]" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12.5 L10 17.5 L19 7" />
        </svg>
      ) : (
        number
      )}
    </span>
  );
}
