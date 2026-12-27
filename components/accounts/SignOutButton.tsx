"use client";

import { useState } from "react";
import { signOut } from "@/services/accounts/browser";

/**
 * Signs a student out, but only after their newest work reached their account (signing out wipes it
 * from this browser). If saving fails, it says so; pressing again signs out anyway.
 */
export default function SignOutButton({ className }: { className: string }) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  async function leave() {
    setBusy(true);
    const result = await signOut({ force: problem !== null });
    setBusy(false);
    setProblem(result.ok ? null : result.error);
  }

  return (
    <span className="relative inline-block">
      <button onClick={() => void leave()} disabled={busy} className={className}>
        {busy ? "Saving…" : problem ? "Sign out anyway" : "Sign out"}
      </button>
      {problem && (
        <span
          role="alert"
          className="absolute top-full right-0 z-50 mt-2 block w-64 rounded-2xl bg-warn-soft p-3 text-left text-sm font-medium text-warn"
        >
          {problem}
        </span>
      )}
    </span>
  );
}
