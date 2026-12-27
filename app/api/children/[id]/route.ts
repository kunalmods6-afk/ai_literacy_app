// PATCH  /api/children/:id  { pin }        a parent sets a new PIN (kids forget them).
// PATCH  /api/children/:id  { firstName }  a parent changes the first name ("" removes it).
// DELETE /api/children/:id          a parent deletes the child's account and all its data.

import { FIRST_NAME_HELP, checkPin, cleanFirstName, usernameKey } from "@/core/accounts/accounts";
import {
  accountsConfigured,
  adminClient,
  childPassword,
  getCaller,
  jsonError,
  ownedChild,
  saveFirstName,
} from "@/services/accounts/server";

async function authorize(request: Request, childId: string) {
  if (!accountsConfigured()) return { error: jsonError("Accounts aren't set up yet.", 503) };
  const admin = adminClient();
  const caller = await getCaller(request, admin);
  if (!caller || caller.kind !== "parent") return { error: jsonError("Please sign in as a parent.", 401) };
  const child = await ownedChild(admin, caller.user.id, childId);
  if (!child) return { error: jsonError("Child account not found.", 404) };
  return { admin, child };
}

export async function PATCH(request: Request, ctx: RouteContext<"/api/children/[id]">) {
  const { id } = await ctx.params;
  const auth = await authorize(request, id);
  if ("error" in auth) return auth.error;

  const body = (await request.json().catch(() => null)) as { pin?: unknown; firstName?: unknown } | null;
  if (typeof body?.firstName === "string") {
    const name = cleanFirstName(body.firstName);
    if (!name.ok) return jsonError(FIRST_NAME_HELP[name.problem], 400);
    if (!(await saveFirstName(auth.admin, id, name.name))) return jsonError("Couldn't save the name. Please try again.", 500);
    return Response.json({ ok: true });
  }

  const pin = typeof body?.pin === "string" ? body.pin : "";
  if (checkPin(pin)) return jsonError("Pick a 4-digit PIN that isn't easy to guess.", 400);

  const { error } = await auth.admin.auth.admin.updateUserById(id, { password: childPassword(id, pin) });
  if (error) return jsonError("Couldn't change the PIN. Please try again.", 500);
  await auth.admin.from("login_locks").delete().eq("nickname", usernameKey(auth.child.nickname));
  return Response.json({ ok: true });
}

export async function DELETE(request: Request, ctx: RouteContext<"/api/children/[id]">) {
  const { id } = await ctx.params;
  const auth = await authorize(request, id);
  if ("error" in auth) return auth.error;

  // Deleting the Auth user cascades to the profile and saved data.
  const { error } = await auth.admin.auth.admin.deleteUser(id);
  if (error) return jsonError("Couldn't delete the account. Please try again.", 500);
  return Response.json({ ok: true });
}
