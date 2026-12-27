"use client";

/**
 * Shown once after an account is made: the username to write down or print.
 * forParent: a parent made it for their child (they can reset the PIN later).
 * Otherwise a student 13+ made it themselves (nobody can reset their PIN, so we say so).
 * firstName: if one was added, we greet with it and explain the username is what they sign in with.
 */
export default function SaveCard({
  nickname,
  firstName = null,
  onDone,
  forParent = false,
  doneLabel = "Got it",
}: {
  nickname: string;
  firstName?: string | null;
  onDone: () => void;
  forParent?: boolean;
  doneLabel?: string;
}) {
  return (
    <section className="print-alone animate-pop space-y-4 rounded-3xl border-2 border-[var(--accent-edge)] bg-accent-soft p-6 text-center" role="status">
      {/* The site's name is in the header, which isn't printed, so the paper needs its own. */}
      <p className="hidden text-xl font-semibold print:block">Alzara</p>
      <p className="no-print text-sm font-extrabold tracking-wider text-accent-strong uppercase">Account ready!</p>
      {firstName && (
        <p className="text-2xl font-black">{forParent ? `We'll greet them as ${firstName}.` : `Welcome, ${firstName}!`}</p>
      )}
      <p className="text-sm font-bold">
        {firstName
          ? forParent
            ? "To sign in, they use this username and the PIN you chose:"
            : "We'll call you by your name on the site. To sign in, you use this username and your PIN:"
          : forParent
            ? "Your child signs in with this username and the PIN you chose:"
            : "This is your username. You sign in with it and your PIN:"}
      </p>
      <p className="text-4xl font-black tracking-tight break-all">{nickname}</p>
      <p className="text-sm font-semibold text-muted">
        {forParent
          ? "Write it down or print this. We can't email it, because we don't have your child's email."
          : "Write it down or print this now. We don't have your email, so if you forget your username or PIN, nobody can reset it and you'd need a new account."}
      </p>
      <div className="no-print flex flex-wrap justify-center gap-3">
        <button onClick={() => window.print()} className="btn-secondary rounded-2xl px-5 py-2.5 font-extrabold">
          Print
        </button>
        <button onClick={onDone} className="btn-primary rounded-2xl px-5 py-2.5 font-black">
          {doneLabel}
        </button>
      </div>
    </section>
  );
}
