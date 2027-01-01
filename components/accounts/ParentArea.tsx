"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { FIRST_NAME_HELP, cleanFirstName } from "@/core/accounts/accounts";
import { CONSENT_STATEMENT } from "@/core/accounts/notice";
import { courseStats, type CourseOutline } from "@/core/course/overview";
import {
  emailLinkFailed,
  listChildren,
  callApi,
  recordConsent,
  sendParentLink,
  signOut,
  useAccount,
  type ChildSummary,
} from "@/services/accounts/browser";
import NoticeText from "./NoticeText";
import PinFields, { FirstNameField, type AccountDetails } from "./PinFields";
import SaveCard from "./SaveCard";

const field =
  "w-full rounded-xl border-2 border-line bg-surface px-3 py-2.5 text-lg font-bold focus:border-primary focus:outline-none";
const panel = "rounded-3xl border-2 border-line bg-surface p-5 sm:p-6";


/**
 * The parent page, step by step:
 * 1. Sign in with an email link.  2. Read the notice and agree.  3. Create and manage child accounts.
 */
export default function ParentArea({ outline }: { outline: CourseOutline }) {
  const account = useAccount();

  if (account.status === "loading") return <p className="h-96 pt-10 text-center text-muted">Loading…</p>;

  return (
    <div className="animate-pop mx-auto max-w-2xl space-y-6">
      <div>
        <p className="mb-3 font-bold text-primary">For parents and guardians</p>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Save your child&apos;s progress</h1>
      </div>

      {account.status === "off" && (
        <p className={`${panel} font-semibold`}>Accounts aren&apos;t switched on yet. Every lesson still works without one.</p>
      )}
      {account.status === "child" && (
        <div className={`${panel} space-y-3`}>
          <p className="font-bold">This page is for grown-ups. You&apos;re signed in as {account.nickname}.</p>
          <Link href="/modules" className="btn-primary inline-block rounded-2xl px-6 py-3 font-black">
            Back to lessons
          </Link>
        </div>
      )}
      {account.status === "signed-out" && <EmailStep />}
      {account.status === "parent" && !account.hasConsent && <ConsentStep email={account.email} />}
      {account.status === "parent" && account.hasConsent && <Dashboard email={account.email} outline={outline} />}
    </div>
  );
}

function Steps({ at }: { at: 1 | 2 | 3 }) {
  const steps = ["Confirm your email", "Read and agree", "Make your child's account"];
  return (
    <ol className="grid gap-2 sm:grid-cols-3" aria-label="Steps">
      {steps.map((s, i) => {
        const n = i + 1;
        const state = n < at ? "done" : n === at ? "next" : "locked";
        return (
          <li key={s} className="flex items-center gap-2 font-bold" aria-current={n === at ? "step" : undefined}>
            <span className={`path-node path-node--${state} grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm`}>
              {n < at ? "✓" : n}
            </span>
            <span className={n === at ? "" : "text-muted"}>{s}</span>
          </li>
        );
      })}
    </ol>
  );
}

function EmailStep() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const result = await sendParentLink(email.trim());
    setBusy(false);
    if (result.ok) setSent(true);
    else setError(result.error);
  }

  return (
    <>
      <Steps at={1} />
      <p className="rounded-2xl bg-primary-soft px-4 py-3 font-bold">
        Students: ask a parent or guardian to do this part.
      </p>
      {emailLinkFailed() && !sent && (
        <p role="alert" className="rounded-2xl bg-warn-soft px-4 py-3 font-bold text-warn">
          That email link was already used or is too old. Enter your email and we&apos;ll send a new one.
        </p>
      )}
      {sent ? (
        <div className={`${panel} space-y-2`} role="status">
          <h2 className="text-xl font-black">Check your email</h2>
          <p className="font-semibold text-muted">
            We sent a sign-in link to <strong className="text-ink">{email}</strong>. Open it on this device to continue.
            Can&apos;t find it? Check the spam folder.
          </p>
          <button onClick={() => setSent(false)} className="font-bold text-primary underline-offset-4 hover:underline">
            Use a different email
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className={`${panel} space-y-4`}>
          <label className="block space-y-1">
            <span className="text-lg font-black">Your email (parent or guardian)</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field}
            />
          </label>
          <p className="text-sm font-semibold text-muted">
            We use it only to sign you in and record that a parent agreed. No password needed. If you don&apos;t
            agree within 7 days, we delete it.{" "}
            <Link href="/privacy" className="font-extrabold text-primary underline-offset-4 hover:underline">
              Privacy details
            </Link>
          </p>
          {error && <p role="alert" className="font-bold text-warn">{error}</p>}
          <button type="submit" disabled={busy} className="btn-primary rounded-2xl px-6 py-3 font-black disabled:opacity-50">
            {busy ? "Sending…" : "Email me a sign-in link"}
          </button>
        </form>
      )}
    </>
  );
}

function ConsentStep({ email }: { email: string }) {
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function agree() {
    setBusy(true);
    const result = await recordConsent();
    setBusy(false);
    if (!result.ok) setError(result.error);
  }

  return (
    <>
      <Steps at={2} />
      <div className={panel}>
        <h2 className="mb-4 text-xl font-black">Please read before making an account</h2>
        <NoticeText />
      </div>
      <div className={`${panel} space-y-4`}>
        <label className="flex items-start gap-3 font-bold">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-[var(--primary)]"
          />
          {CONSENT_STATEMENT}
        </label>
        {error && <p role="alert" className="font-bold text-warn">{error}</p>}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={agree}
            disabled={!agreed || busy}
            className="btn-primary rounded-2xl px-6 py-3 font-black disabled:opacity-50"
          >
            I agree
          </button>
          <button onClick={() => void signOut()} className="btn-secondary rounded-2xl px-6 py-3 font-extrabold">
            Not now, sign out
          </button>
        </div>
        <p className="text-sm font-semibold text-muted">Signed in as {email}.</p>
      </div>
    </>
  );
}

function Dashboard({ email, outline }: { email: string; outline: CourseOutline }) {
  const [children, setChildren] = useState<ChildSummary[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [created, setCreated] = useState<{ nickname: string; firstName: string | null } | null>(null);

  const show = useCallback((list: ChildSummary[] | null) => {
    if (list) setChildren(list);
    setFailed(list === null);
  }, []);
  const reload = useCallback(async () => show(await listChildren()), [show]);
  useEffect(() => {
    let live = true;
    void listChildren().then((list) => live && show(list));
    return () => {
      live = false;
    };
  }, [show]);

  return (
    <>
      {failed && (
        <div role="alert" className="space-y-3 rounded-2xl bg-warn-soft p-4 font-bold text-warn">
          <p>We couldn&apos;t load your children&apos;s accounts. They&apos;re still there; this is only a connection problem.</p>
          <button onClick={() => void reload()} className="btn-secondary rounded-xl px-4 py-2 text-sm font-extrabold">
            Try again
          </button>
        </div>
      )}
      {children !== null && children.length === 0 && !created && <Steps at={3} />}

      {created && (
        <SaveCard nickname={created.nickname} firstName={created.firstName} forParent onDone={() => setCreated(null)} />
      )}

      {children?.map((c) => <ChildCard key={c.id} child={c} outline={outline} onChanged={reload} />)}

      <AddChild
        onCreated={async (nickname, firstName) => {
          setCreated({ nickname, firstName });
          await reload();
        }}
      />

      <DeleteEverything />

      <p className="flex flex-wrap items-center gap-3 text-sm font-semibold text-muted">
        Signed in as {email}.
        <button onClick={() => void signOut()} className="font-extrabold text-primary underline-offset-4 hover:underline">
          Sign out
        </button>
        <Link href="/privacy" className="font-extrabold text-primary underline-offset-4 hover:underline">
          Privacy notice
        </Link>
      </p>
    </>
  );
}

function AddChild({ onCreated }: { onCreated: (nickname: string, firstName: string | null) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Goes up after each new account, so the form starts empty for the next child.
  const [made, setMade] = useState(0);

  async function create(pin: string, details: AccountDetails) {
    setBusy(true);
    setError(null);
    const result = await callApi<{ nickname: string }>("/api/children", "POST", {
      pin,
      username: details.username,
      firstName: details.firstName ?? "",
    });
    setBusy(false);
    if (result.ok) {
      setMade((n) => n + 1);
      onCreated(result.data.nickname, details.firstName);
    }
    else setError(result.error);
  }

  return (
    <section className={`${panel} space-y-3`}>
      <h2 className="text-xl font-black">Add a child</h2>
      <p className="font-semibold text-muted">
        Choose a username and a PIN with your child. Pick something they&apos;ll remember, but not their real
        name. You can also add their first name so the site can greet them; that&apos;s up to you.
      </p>
      <PinFields key={made} onSubmit={create} label="Create account" busy={busy} askAccount="child" />
      {error && <p role="alert" className="font-bold text-warn">{error}</p>}
    </section>
  );
}

function ChildCard({ child, outline, onChanged }: { child: ChildSummary; outline: CourseOutline; onChanged: () => void }) {
  const [mode, setMode] = useState<"view" | "pin" | "name" | "delete">("view");
  const [name, setName] = useState(child.firstName ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const stats = courseStats(outline, child.saved.progress, child.saved.course);
  const lastActive = new Date(child.lastActiveAt).toLocaleDateString();

  async function resetPin(pin: string) {
    setBusy(true);
    const result = await callApi(`/api/children/${child.id}`, "PATCH", { pin });
    setBusy(false);
    setMessage(result.ok ? "PIN changed." : result.error);
    if (result.ok) setMode("view");
  }

  async function saveName(value: string) {
    const cleaned = cleanFirstName(value);
    if (!cleaned.ok) return setMessage(FIRST_NAME_HELP[cleaned.problem]);
    setBusy(true);
    const result = await callApi(`/api/children/${child.id}`, "PATCH", { firstName: cleaned.name ?? "" });
    setBusy(false);
    setMessage(result.ok ? (cleaned.name ? "Name saved." : "Name removed.") : result.error);
    if (result.ok) {
      setMode("view");
      onChanged();
    }
  }

  async function remove() {
    setBusy(true);
    const result = await callApi(`/api/children/${child.id}`, "DELETE");
    setBusy(false);
    if (result.ok) onChanged();
    else setMessage(result.error);
  }

  return (
    <section className={`${panel} space-y-4`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl font-black break-all">
          {child.firstName ?? child.nickname}
          {child.firstName && <span className="ml-2 text-base font-bold text-muted">{child.nickname}</span>}
        </h2>
        <p className="text-sm font-semibold text-muted">Last active {lastActive}</p>
      </div>

      <dl className="grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
        <Stat label="Lessons done" value={`${stats.lessonsDone}/${stats.lessonsTotal}`} />
        <Stat label="Modules done" value={`${stats.modulesDone.length}/${outline.modules.length}`} />
        <Stat label="Checks passed" value={String(stats.checksPassed)} />
        <Stat label="Best streak" value={`${child.saved.daily.best}`} />
      </dl>

      {message && <p role="status" className="font-bold">{message}</p>}

      {mode === "view" && (
        <div className="flex flex-wrap gap-3">
          <button onClick={() => setMode("pin")} className="btn-secondary rounded-xl px-4 py-2 text-sm font-extrabold">
            Reset PIN
          </button>
          <button
            onClick={() => {
              setName(child.firstName ?? "");
              setMode("name");
            }} className="btn-secondary rounded-xl px-4 py-2 text-sm font-extrabold">
            {child.firstName ? "Change or remove name" : "Add first name"}
          </button>
          <button
            onClick={() => setMode("delete")}
            className="rounded-xl px-4 py-2 text-sm font-extrabold text-warn underline-offset-4 hover:underline"
          >
            Delete account
          </button>
        </div>
      )}
      {mode === "pin" && (
        <div className="space-y-2">
          <PinFields onSubmit={resetPin} label="Save new PIN" busy={busy} />
          <button onClick={() => setMode("view")} className="text-sm font-extrabold text-muted hover:underline">
            Cancel
          </button>
        </div>
      )}
      {mode === "name" && (
        <div className="space-y-3">
          <FirstNameField value={name} onChange={setName} who="child" />
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => void saveName(name)}
              disabled={busy}
              className="btn-primary rounded-xl px-4 py-2 text-sm font-black disabled:opacity-50"
            >
              Save name
            </button>
            {child.firstName && (
              <button
                onClick={() => void saveName("")}
                disabled={busy}
                className="rounded-xl px-4 py-2 text-sm font-extrabold text-warn underline-offset-4 hover:underline"
              >
                Remove name
              </button>
            )}
            <button onClick={() => setMode("view")} className="text-sm font-extrabold text-muted hover:underline">
              Cancel
            </button>
          </div>
        </div>
      )}
      {mode === "delete" && (
        <div className="space-y-3 rounded-2xl bg-warn-soft p-4">
          <p className="font-bold text-warn">
            Delete {child.firstName ?? child.nickname}&apos;s account and all their saved progress? This can&apos;t be undone.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={remove}
              disabled={busy}
              className="rounded-xl bg-warn px-4 py-2 text-sm font-black text-white disabled:opacity-50"
            >
              Yes, delete
            </button>
            <button onClick={() => setMode("view")} className="btn-secondary rounded-xl px-4 py-2 text-sm font-extrabold">
              Keep it
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-primary-soft px-2 py-3">
      <dt className="text-xs font-extrabold tracking-wide text-muted uppercase">{label}</dt>
      <dd className="text-xl font-black">{value}</dd>
    </div>
  );
}

function DeleteEverything() {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function withdraw() {
    setBusy(true);
    const result = await callApi("/api/account", "DELETE");
    if (result.ok) await signOut();
    else {
      setBusy(false);
      setError(result.error);
    }
  }

  return (
    <section className="space-y-3 rounded-3xl border-2 border-dashed border-line p-5 sm:p-6">
      <h2 className="text-lg font-black">Withdraw consent</h2>
      <p className="font-semibold text-muted">
        Deletes every child account, all saved progress, and your email, right away.
      </p>
      {error && <p role="alert" className="font-bold text-warn">{error}</p>}
      {confirming ? (
        <div className="flex flex-wrap gap-3">
          <button
            onClick={withdraw}
            disabled={busy}
            className="rounded-xl bg-warn px-4 py-2 text-sm font-black text-white disabled:opacity-50"
          >
            {busy ? "Deleting…" : "Yes, delete everything"}
          </button>
          <button onClick={() => setConfirming(false)} className="btn-secondary rounded-xl px-4 py-2 text-sm font-extrabold">
            Cancel
          </button>
        </div>
      ) : (
        <button onClick={() => setConfirming(true)} className="text-sm font-extrabold text-warn underline-offset-4 hover:underline">
          Withdraw consent and delete everything
        </button>
      )}
    </section>
  );
}
