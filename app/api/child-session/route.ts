// POST /api/child-session  { nickname, pin }: a child signs in ("nickname" = their username;
// capital letters don't matter).
// Checks the PIN on the server (with a lockout after 5 wrong tries) and returns a session the
// browser can use. The same message is given for an unknown username or a wrong PIN, so signing
// in can't be used to find out which usernames exist.

import {
  NO_LOCK,
  afterFailedLogin,
  isLocked,
  isUsernameFormat,
  usernameKey,
  type LoginLock,
} from "@/core/accounts/accounts";
import {
  accountsConfigured,
  adminClient,
  childEmail,
  childPassword,
  jsonError,
  publicClient,
} from "@/services/accounts/server";

const WRONG = "That username and PIN don't match. Check your account card and try again.";

export async function POST(request: Request) {
  if (!accountsConfigured()) return jsonError("Accounts aren't set up yet.", 503);
  const body = (await request.json().catch(() => null)) as { nickname?: unknown; pin?: unknown } | null;
  const typed = typeof body?.nickname === "string" ? body.nickname : "";
  const pin = typeof body?.pin === "string" ? body.pin : "";
  if (!isUsernameFormat(typed) || !/^\d{4}$/.test(pin)) return jsonError(WRONG, 401);
  const nickname = usernameKey(typed); // lowercase, so the lockout counts every spelling together

  const admin = adminClient();
  const now = new Date();
  const { data: lockRow } = await admin
    .from("login_locks")
    .select("failures, locked_until")
    .eq("nickname", nickname)
    .maybeSingle();
  const lock: LoginLock = lockRow ? { failures: lockRow.failures, lockedUntil: lockRow.locked_until } : NO_LOCK;
  if (isLocked(lock, now)) {
    return jsonError("Too many wrong tries. Wait 15 minutes and try again. (If a parent made your account, they can reset your PIN.)", 429);
  }

  const { data: child } = await admin.from("children").select("id").eq("username_lower", nickname).maybeSingle();
  if (child) {
    const { data, error } = await publicClient().auth.signInWithPassword({
      email: childEmail(child.id),
      password: childPassword(child.id, pin),
    });
    if (!error && data.session) {
      if (lockRow) await admin.from("login_locks").delete().eq("nickname", nickname);
      return Response.json({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      });
    }
  }

  const next = afterFailedLogin(lock, now);
  await admin
    .from("login_locks")
    .upsert({ nickname, failures: next.failures, locked_until: next.lockedUntil });
  return jsonError(WRONG, 401);
}
