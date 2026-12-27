// POST /api/children { username, pin, firstName? }: a parent (who has given consent) creates a
//   child account. 409 if the username is taken. The optional first name is stored encrypted.
// GET  /api/children: the parent's children's first names, by id (only the server can unlock them).

import { FIRST_NAME_HELP, USERNAME_HELP, checkPin, cleanFirstName, cleanUsername } from "@/core/accounts/accounts";
import {
  USERNAME_TAKEN,
  accountsConfigured,
  adminClient,
  createStudent,
  getCaller,
  jsonError,
  readFirstNames,
} from "@/services/accounts/server";

const MAX_CHILDREN_PER_PARENT = 5;

export async function POST(request: Request) {
  if (!accountsConfigured()) return jsonError("Accounts aren't set up yet.", 503);
  const admin = adminClient();
  const caller = await getCaller(request, admin);
  if (!caller || caller.kind !== "parent") return jsonError("Please sign in as a parent.", 401);
  if (!caller.hasConsent) return jsonError("Please read and agree to the parent notice first.", 403);

  const body = (await request.json().catch(() => null)) as { pin?: unknown; firstName?: unknown; username?: unknown } | null;
  const pin = typeof body?.pin === "string" ? body.pin : "";
  if (checkPin(pin)) return jsonError("Pick a 4-digit PIN that isn't easy to guess.", 400);
  const name = cleanFirstName(typeof body?.firstName === "string" ? body.firstName : "");
  if (!name.ok) return jsonError(FIRST_NAME_HELP[name.problem], 400);
  const user = cleanUsername(typeof body?.username === "string" ? body.username : "", name.name);
  if (!user.ok) return jsonError(USERNAME_HELP[user.problem], 400);

  const { count } = await admin
    .from("children")
    .select("id", { count: "exact", head: true })
    .eq("parent_id", caller.user.id);
  if ((count ?? 0) >= MAX_CHILDREN_PER_PARENT) return jsonError("That's the most child accounts for one parent.", 400);

  const student = await createStudent(admin, caller.user.id, pin, user.username, name.name);
  if (student === "taken") return jsonError(USERNAME_TAKEN, 409);
  if (!student) return jsonError("Couldn't create the account. Please try again.", 500);
  return Response.json(student, { status: 201 });
}

export async function GET(request: Request) {
  if (!accountsConfigured()) return jsonError("Accounts aren't set up yet.", 503);
  const admin = adminClient();
  const caller = await getCaller(request, admin);
  if (!caller || caller.kind !== "parent" || !caller.hasConsent) return jsonError("Please sign in as a parent.", 401);
  const { data } = await admin.from("children").select("id").eq("parent_id", caller.user.id);
  return Response.json({ names: await readFirstNames(admin, (data ?? []).map((c) => c.id)) });
}
