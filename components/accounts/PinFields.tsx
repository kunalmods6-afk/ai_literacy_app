"use client";

import { useState } from "react";
import {
  FIRST_NAME_HELP,
  FIRST_NAME_MAX,
  USERNAME_HELP,
  USERNAME_MAX,
  checkPin,
  cleanFirstName,
  cleanUsername,
} from "@/core/accounts/accounts";

// A "choose a PIN, type it again" form. Used by parents (new child, reset PIN) and by students 13+.
// With askAccount, it's the whole new-account form: username, optional first name, then the PIN
// ("self" = a 13+ student making their own, "child" = a parent making one for their child).

export interface AccountDetails {
  username: string;
  firstName: string | null;
}

const field =
  "w-full rounded-xl border-2 border-line bg-surface px-3 py-2.5 text-lg font-bold focus:border-primary focus:outline-none";

const PIN_HELP: Record<string, string> = {
  length: "The PIN needs exactly 4 digits.",
  "too-easy": "That PIN is too easy to guess (like 1111 or 1234). Try another.",
};

export default function PinFields({
  onSubmit,
  label,
  busy,
  askAccount,
}: {
  onSubmit: (pin: string, details: AccountDetails) => void;
  label: string;
  busy: boolean;
  askAccount?: "self" | "child";
}) {
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [again, setAgain] = useState("");
  const [problem, setProblem] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = cleanFirstName(askAccount ? name : "");
    if (!cleaned.ok) return setProblem(FIRST_NAME_HELP[cleaned.problem]);
    let chosen = "";
    if (askAccount) {
      const user = cleanUsername(username, cleaned.name);
      if (!user.ok) return setProblem(USERNAME_HELP[user.problem]);
      chosen = user.username;
    }
    const issue = checkPin(pin);
    if (issue) return setProblem(PIN_HELP[issue]);
    if (pin !== again) return setProblem("The two PINs don't match.");
    setProblem(null);
    onSubmit(pin, { username: chosen, firstName: cleaned.name });
  }

  const pinInput = (value: string, set: (v: string) => void, text: string) => (
    <label className="space-y-1">
      <span className="text-sm font-extrabold">{text}</span>
      <input
        type="password"
        inputMode="numeric"
        autoComplete="new-password"
        maxLength={4}
        value={value}
        onChange={(e) => set(e.target.value.replace(/\D/g, ""))}
        className={`${field} tracking-[0.5em]`}
      />
    </label>
  );

  return (
    <form onSubmit={submit} className="space-y-3">
      {askAccount && <UsernameField value={username} onChange={setUsername} who={askAccount} />}
      {askAccount && <FirstNameField value={name} onChange={setName} who={askAccount} />}
      <div className="grid grid-cols-2 gap-3">
        {pinInput(pin, setPin, "4-digit PIN")}
        {pinInput(again, setAgain, "Type it again")}
      </div>
      {problem && <p role="alert" className="font-bold text-warn">{problem}</p>}
      <button type="submit" disabled={busy} className="btn-primary w-full rounded-2xl px-6 py-3.5 text-lg font-black disabled:opacity-50">
        {busy ? "Saving…" : label}
      </button>
    </form>
  );
}

/** The username box. Letters, numbers and _ only (anything else is dropped as it's typed). */
function UsernameField({ value, onChange, who }: { value: string; onChange: (v: string) => void; who: "self" | "child" }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-extrabold">{who === "self" ? "Choose a username" : "Choose a username for your child"}</span>
      <input
        type="text"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        maxLength={USERNAME_MAX}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[^A-Za-z0-9_]/g, ""))}
        placeholder="like rocket_fan42"
        className={field}
      />
      <span className="block text-sm font-semibold text-muted">
        Use 3 to 16 letters or numbers (_ is OK too). {who === "self" ? "You" : "They"} sign in with it.{" "}
        <strong className="text-ink">Don&apos;t use a real name.</strong>
      </span>
    </label>
  );
}

/** An optional first-name box. Letters only, so phone numbers and emails can't be typed in. */
export function FirstNameField({ value, onChange, who }: { value: string; onChange: (v: string) => void; who: "self" | "child" }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-extrabold">
        {who === "self" ? "Your first name" : "Your child's first name"} <span className="font-semibold text-muted">(optional)</span>
      </span>
      <input
        type="text"
        autoComplete="off"
        maxLength={FIRST_NAME_MAX}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={field}
      />
      <span className="block text-sm font-semibold text-muted">
        First name only, no last name. {who === "self" ? "We use it to say hi to you." : "We use it only to greet them."} It&apos;s
        stored encrypted.
      </span>
    </label>
  );
}
