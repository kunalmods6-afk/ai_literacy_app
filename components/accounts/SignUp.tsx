"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { birthYearOptions, isSurelyOldEnough } from "@/core/accounts/accounts";
import { recentlyUnder13, rememberUnder13 } from "@/services/accounts/ageGate";
import { createOwnAccount, sendParentLink, signOut, useAccount } from "@/services/accounts/browser";
import PinFields, { type AccountDetails } from "./PinFields";
import SaveCard from "./SaveCard";

const field =
  "w-full rounded-xl border-2 border-line bg-surface px-3 py-2.5 text-lg font-bold focus:border-primary focus:outline-none";
const panel = "rounded-3xl border-2 border-line bg-surface p-5 sm:p-6";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

type Step = "age" | "own" | "parent";

/**
 * Making an account, step by step:
 * 1. Birth month and year (from menus, never saved), to pick the path.
 * 2a. 13 or older: choose a username and PIN, done.
 * 2b. Under 13: type a parent's email. The parent gets a link, agrees, and picks the username and PIN.
 */
export default function SignUp() {
  const account = useAccount();
  const [step, setStep] = useState<Step>("age");
  const heading = useRef<HTMLHeadingElement>(null);

  // On a new step, move to its heading so screen readers and keyboards don't get left behind.
  useEffect(() => {
    if (step !== "age") heading.current?.focus();
  }, [step]);

  if (account.status === "loading") return <p className="h-96 pt-10 text-center text-muted">Loading…</p>;

  if (account.status === "off") {
    return (
      <Centered title="Accounts are coming soon">
        <p className="font-semibold text-muted">You can still do every lesson. Your progress saves on this computer.</p>
        <Link href="/modules" className="btn-primary inline-block rounded-2xl px-6 py-3 font-black">
          Start learning
        </Link>
      </Centered>
    );
  }

  // A student who just made their own account is signed in, so let the "own" step show its save card.
  if (account.status === "child" && step !== "own") {
    return (
      <Centered title={`You're already signed in as ${account.nickname}`}>
        <Link href="/modules" className="btn-primary inline-block rounded-2xl px-6 py-3 font-black">
          Keep learning
        </Link>
      </Centered>
    );
  }

  if (account.status === "parent") {
    return (
      <Centered title="A parent is signed in on this computer">
        <p className="font-semibold text-muted">Parents add children on the parent page. Or sign out to make a student account.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/parents" className="btn-secondary rounded-2xl px-6 py-3 font-extrabold">
            Parent page
          </Link>
          <button onClick={() => void signOut()} className="btn-primary rounded-2xl px-6 py-3 font-black">
            Sign out
          </button>
        </div>
      </Centered>
    );
  }

  return (
    <div className="animate-pop mx-auto max-w-lg space-y-6">
      <div className="text-center">
        <p className="mb-3 font-bold text-primary">New account</p>
        <h1 ref={heading} tabIndex={-1} className="text-3xl font-black tracking-tight outline-none sm:text-4xl">
          {step === "age" ? "Let's make your account" : step === "own" ? "Make your account" : "Let's get a grown-up"}
        </h1>
      </div>

      {step === "age" && <AgeStep onDone={(oldEnough) => setStep(oldEnough ? "own" : "parent")} />}
      {step === "own" && <OwnAccountStep onBack={() => setStep("age")} />}
      {step === "parent" && <ParentEmailStep />}

      {account.status !== "child" && (
        <p className="text-center text-sm font-semibold text-muted">
          Already have an account?{" "}
          <Link href="/sign-in" className="font-extrabold text-primary underline-offset-4 hover:underline">
            Sign in
          </Link>
          {" · "}
          <Link href="/privacy" className="font-extrabold text-primary underline-offset-4 hover:underline">
            Privacy
          </Link>
        </p>
      )}
    </div>
  );
}

function AgeStep({ onDone }: { onDone: (oldEnough: boolean) => void }) {
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [years] = useState(() => birthYearOptions(new Date()));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // If they said "under 13" earlier today, keep it that way (no going back to pick an older year).
    const oldEnough = !recentlyUnder13() && isSurelyOldEnough(Number(year), Number(month), new Date());
    if (!oldEnough) rememberUnder13();
    onDone(oldEnough);
  }

  return (
    <form onSubmit={submit} className={`${panel} space-y-4`}>
      <fieldset className="space-y-3">
        <legend className="text-lg font-black">When were you born?</legend>
        <p className="text-sm font-semibold text-muted">
          We only use this to show you the right next step. We don&apos;t save it.
        </p>
        <div className="grid grid-cols-[1fr_8rem] gap-3">
          <label className="space-y-1">
            <span className="text-sm font-extrabold">Month</span>
            <select value={month} onChange={(e) => setMonth(e.target.value)} className={field}>
              <option value="">Pick…</option>
              {MONTHS.map((m, i) => (
                <option key={m} value={i + 1}>
                  {m}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-sm font-extrabold">Year</span>
            <select value={year} onChange={(e) => setYear(e.target.value)} className={field}>
              <option value="">Pick…</option>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>
      <button
        type="submit"
        disabled={!month || !year}
        className="btn-primary w-full rounded-2xl px-6 py-4 text-lg font-black disabled:opacity-50"
      >
        Next
      </button>
    </form>
  );
}

function OwnAccountStep({ onBack }: { onBack: () => void }) {
  const router = useRouter();
  const [nickname, setNickname] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [made, setMade] = useState(false);

  async function create(pin: string, details: AccountDetails) {
    setName(details.firstName);
    setBusy(true);
    setError(null);
    const result = await createOwnAccount(pin, details);
    setBusy(false);
    if (result.ok) setNickname(result.nickname);
    else {
      setError(result.error);
      setMade(result.made === true);
    }
  }

  if (made) {
    return (
      <section className={`${panel} space-y-4 text-center`} role="alert">
        <p className="font-bold">{error}</p>
        <Link href="/sign-in" className="btn-primary inline-block rounded-2xl px-6 py-3 font-black">
          Go to sign in
        </Link>
      </section>
    );
  }

  if (nickname) {
    return <SaveCard nickname={nickname} firstName={name} doneLabel="Start learning" onDone={() => router.push("/modules")} />;
  }

  return (
    <section className={`${panel} space-y-4`}>
      <p className="font-semibold text-muted">
        Pick a username and a 4-digit PIN. That&apos;s how you sign in, so you don&apos;t need an email.
      </p>
      <PinFields onSubmit={create} label="Make my account" busy={busy} askAccount="self" />
      {error && <p role="alert" className="font-bold text-warn">{error}</p>}
      <button onClick={onBack} className="text-sm font-extrabold text-muted hover:underline">
        ‹ Back
      </button>
    </section>
  );
}

function ParentEmailStep() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const result = await sendParentLink(email.trim());
    setBusy(false);
    if (result.ok) setSent(true);
    else setError(result.error);
  }

  if (sent) {
    return (
      <section className={`${panel} space-y-4 text-center`} role="status">
        <h2 className="text-2xl font-black">We emailed your grown-up!</h2>
        <p className="rounded-2xl bg-primary-soft px-4 py-3 font-bold">
          Tell them to look for an email called <strong>&ldquo;Your Magic Link&rdquo;</strong> (check the spam folder
          too) and click the link in it.
        </p>
        <p className="font-semibold text-muted">
          We sent it to <strong className="break-all text-ink">{email.trim()}</strong>.{" "}
          <button onClick={() => setSent(false)} className="text-primary underline-offset-4 hover:underline">
            Wrong email?
          </button>
        </p>
        <p className="font-semibold text-muted">
          They&apos;ll read what we save, then choose your username and PIN with you. After that, you can sign in.
        </p>
        <p className="font-semibold text-muted">Until then, keep learning. Your progress saves on this computer.</p>
        <Link href="/modules" className="btn-primary inline-block rounded-2xl px-6 py-3 font-black">
          Keep learning
        </Link>
      </section>
    );
  }

  return (
    <form onSubmit={submit} className={`${panel} space-y-4`}>
      <p className="rounded-2xl bg-primary-soft px-4 py-3 font-bold">
        A parent or guardian needs to say yes before you get an account. Ask them to type
        their email here.
      </p>
      <label className="block space-y-1">
        <span className="text-lg font-black">Parent or guardian&apos;s email</span>
        <input
          type="email"
          required
          autoComplete="off"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={field}
        />
      </label>
      <p className="text-sm font-semibold text-muted">
        We send them one link to set up your account. If they don&apos;t say yes within 7 days, we delete their email.
      </p>
      {error && <p role="alert" className="font-bold text-warn">{error}</p>}
      <button type="submit" disabled={busy} className="btn-primary w-full rounded-2xl px-6 py-4 text-lg font-black disabled:opacity-50">
        {busy ? "Sending…" : "Send the email"}
      </button>
    </form>
  );
}

function Centered({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="animate-pop mx-auto max-w-lg space-y-4 rounded-3xl border-2 border-line bg-surface p-6 text-center">
      <h1 className="text-3xl font-black">{title}</h1>
      {children}
    </div>
  );
}
