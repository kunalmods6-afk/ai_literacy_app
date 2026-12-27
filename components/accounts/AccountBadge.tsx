"use client";

import Link from "next/link";
import { signOut, useAccount } from "@/services/accounts/browser";

/** Header corner: "Sign in" for visitors; "Hi, Maya!" (or the nickname) and "Sign out" for a student. */
export default function AccountBadge() {
  const account = useAccount();

  if (account.status === "loading" || account.status === "off") return null;

  if (account.status === "child") {
    return (
      <span className="flex items-center gap-2">
        <span className="hidden rounded-full px-2 py-1.5 text-sm font-medium text-muted min-[400px]:inline">
          {account.firstName ? `Hi, ${account.firstName}!` : account.nickname}
        </span>
        <button onClick={() => void signOut()} className="btn-secondary rounded-full px-4 py-2 text-sm font-medium">
          Sign out
        </button>
      </span>
    );
  }

  if (account.status === "parent") {
    return (
      <Link href="/parents" className="btn-secondary rounded-full px-4 py-2 text-sm font-medium">
        Parent page
      </Link>
    );
  }

  return (
    <Link href="/sign-in" className="btn-secondary rounded-full px-4 py-2 text-sm font-medium">
      Sign in
    </Link>
  );
}
