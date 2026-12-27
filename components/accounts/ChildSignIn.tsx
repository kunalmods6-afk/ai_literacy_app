"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { USERNAME_MAX, isUsernameFormat } from "@/core/accounts/accounts";
import { deleteOwnAccount, signInChild, signOut, useAccount } from "@/services/accounts/browser";
import SignOutButton from "./SignOutButton";

const field =
  "w-full rounded-xl border-2 border-line bg-surface px-3 py-2.5 text-lg font-bold focus:border-primary focus:outline-none";

/**
 * Student sign-in: type your username (capital letters don't matter), then your PIN.
 * Only letters, numbers and _ can be typed, so the box can't take an email or a full name.
 */
export default function ChildSignIn() {
  const account = useAccount();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (account.status === "loading") return <p className="h-96 pt-10 text-center text-muted">Loading…</p>;

  if (account.status === "off") {
    return (
      <Card>
        <h1 className="text-3xl font-black">Accounts are coming soon</h1>
        <p className="font-semibold text-muted">You can still do every lesson. Your progress saves on this computer.</p>
        <Link href="/modules" className="btn-primary inline-block rounded-2xl px-6 py-3 font-black">
          Start learning
        </Link>
      </Card>
    );
  }

  if (account.status === "child") {
    return (
      <Card>
        <h1 className="text-3xl font-black">You&apos;re signed in as {account.nickname}</h1>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/modules" className="btn-primary rounded-2xl px-6 py-3 font-black">
            Keep learning
          </Link>
          <SignOutButton className="btn-secondary rounded-2xl px-6 py-3 font-extrabold" />
        </div>
        {!account.hasParent && <DeleteOwnAccount nickname={account.nickname} />}
      </Card>
    );
  }

  if (account.status === "parent") {
    return (
      <Card>
        <h1 className="text-3xl font-black">A parent is signed in on this computer</h1>
        <p className="font-semibold text-muted">Sign the parent out first, then the student can sign in.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/parents" className="btn-secondary rounded-2xl px-6 py-3 font-extrabold">
            Parent page
          </Link>
          <button onClick={() => void signOut()} className="btn-primary rounded-2xl px-6 py-3 font-black">
            Sign parent out
          </button>
        </div>
      </Card>
    );
  }

  const ready = isUsernameFormat(username) && /^\d{4}$/.test(pin);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready || busy) return;
    setBusy(true);
    setError(null);
    const result = await signInChild(username, pin);
    setBusy(false);
    if (result.ok) router.push("/modules");
    else {
      setError(result.error);
      setPin("");
    }
  }

  return (
    <form onSubmit={submit} className="animate-pop mx-auto max-w-lg space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Sign in</h1>
        <p className="mt-3 text-lg text-muted">Save your progress and streak on any computer.</p>
      </div>

      <div className="space-y-3 rounded-3xl border-2 border-line bg-surface p-5 sm:p-6">
        <label className="block space-y-1">
          <span className="text-lg font-black">Username</span>
          <input
            type="text"
            autoComplete="username"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={USERNAME_MAX}
            value={username}
            onChange={(e) => setUsername(e.target.value.replace(/[^A-Za-z0-9_]/g, ""))}
            className={field}
          />
          <span className="block text-sm font-semibold text-muted">It&apos;s on your account card.</span>
        </label>

        <label className="block space-y-1 pt-2">
          <span className="block text-lg font-black">Your PIN</span>
          <input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
            className={`${field} max-w-40 tracking-[0.5em]`}
          />
          <span className="block text-sm font-semibold text-muted">
            Forgot it? If a parent made your account, they can set a new one on the{" "}
            <Link href="/parents" className="text-primary underline-offset-4 hover:underline">parent page</Link>.
          </span>
        </label>
      </div>

      {error && (
        <p role="alert" className="rounded-2xl bg-warn-soft px-4 py-3 font-bold text-warn">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!ready || busy}
        className="btn-primary w-full rounded-2xl px-6 py-4 text-lg font-black disabled:opacity-50"
      >
        {busy ? "Signing in…" : "Sign in"}
      </button>

      <div className="space-y-3 rounded-3xl bg-primary-soft p-5 text-center">
        <p className="text-lg font-black">Don&apos;t have an account?</p>
        <Link href="/sign-up" className="btn-secondary inline-block rounded-2xl px-6 py-3 text-lg font-black">
          Create one!
        </Link>
        <p className="text-sm font-semibold text-muted">Or keep learning without one. Every lesson still works.</p>
      </div>
    </form>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-pop mx-auto max-w-lg space-y-4 rounded-3xl border-2 border-line bg-surface p-6 text-center">
      {children}
    </div>
  );
}

/** Students 13+ have no parent to delete their account, so they can do it here. */
function DeleteOwnAccount({ nickname }: { nickname: string }) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function remove() {
    setBusy(true);
    const result = await deleteOwnAccount();
    if (!result.ok) {
      setBusy(false);
      setError(result.error);
    }
  }

  if (!confirming) {
    return (
      <button onClick={() => setConfirming(true)} className="text-sm font-extrabold text-warn underline-offset-4 hover:underline">
        Delete my account
      </button>
    );
  }
  return (
    <div className="space-y-3 rounded-2xl bg-warn-soft p-4">
      <p className="font-bold text-warn">Delete {nickname} and all its saved progress? This can&apos;t be undone.</p>
      {error && <p role="alert" className="font-bold text-warn">{error}</p>}
      <div className="flex flex-wrap justify-center gap-3">
        <button onClick={remove} disabled={busy} className="rounded-xl bg-warn px-4 py-2 text-sm font-black text-white disabled:opacity-50">
          {busy ? "Deleting…" : "Yes, delete"}
        </button>
        <button onClick={() => setConfirming(false)} className="btn-secondary rounded-xl px-4 py-2 text-sm font-extrabold">
          Keep it
        </button>
      </div>
    </div>
  );
}
