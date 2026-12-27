// POST /api/students  { username, pin, firstName? }: a student who is 13 or older makes their own
// account. No parent, email or birthday. The optional first name is stored encrypted.
// Answers 409 if the username is taken, so the student can pick another.
// (The age check happens in the browser; under-13s are sent to the parent path instead.)
// Limited per network address so a script can't make thousands of accounts.

import { FIRST_NAME_HELP, USERNAME_HELP, checkPin, cleanFirstName, cleanUsername, nextSignupWindow, type SignupWindow } from "@/core/accounts/accounts";
import {
  USERNAME_TAKEN,
  accountsConfigured,
  adminClient,
  createStudent,
  jsonError,
  networkKey,
  usernameFree,
} from "@/services/accounts/server";

export async function POST(request: Request) {
  if (!accountsConfigured()) return jsonError("Accounts aren't set up yet.", 503);
  const body = (await request.json().catch(() => null)) as { pin?: unknown; firstName?: unknown; username?: unknown } | null;
  const pin = typeof body?.pin === "string" ? body.pin : "";
  if (checkPin(pin)) return jsonError("Pick a 4-digit PIN that isn't easy to guess.", 400);
  const name = cleanFirstName(typeof body?.firstName === "string" ? body.firstName : "");
  if (!name.ok) return jsonError(FIRST_NAME_HELP[name.problem], 400);
  const user = cleanUsername(typeof body?.username === "string" ? body.username : "", name.name);
  if (!user.ok) return jsonError(USERNAME_HELP[user.problem], 400);

  const admin = adminClient();
  // Check before counting toward the sign-up limit, so trying a few taken names doesn't use it up.
  if (!(await usernameFree(admin, user.username))) return jsonError(USERNAME_TAKEN, 409);
  const key = networkKey(request);
  const { data: row } = await admin.from("signup_limits").select("count, window_start").eq("key", key).maybeSingle();
  const current: SignupWindow | null = row ? { count: row.count, windowStart: row.window_start } : null;
  const next = nextSignupWindow(current, new Date());
  if (!next) return jsonError("Lots of accounts were just made from this network. Try again in an hour.", 429);
  await admin.from("signup_limits").upsert({ key, count: next.count, window_start: next.windowStart });

  const student = await createStudent(admin, null, pin, user.username, name.name);
  if (student === "taken") return jsonError(USERNAME_TAKEN, 409);
  if (!student) return jsonError("Couldn't create the account. Please try again.", 500);
  return Response.json({ nickname: student.nickname }, { status: 201 });
}
