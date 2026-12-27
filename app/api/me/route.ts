// GET    /api/me: a signed-in student's own first name, so the site can greet them.
// DELETE /api/me: a student 13+ deletes their own account and all its saved progress.
// Under-13 accounts are deleted by their parent on the parent page instead.

import { accountsConfigured, adminClient, getCaller, jsonError, readFirstNames } from "@/services/accounts/server";

export async function GET(request: Request) {
  if (!accountsConfigured()) return jsonError("Accounts aren't set up yet.", 503);
  const admin = adminClient();
  const caller = await getCaller(request, admin);
  if (!caller || caller.kind !== "child") return jsonError("Please sign in first.", 401);
  const names = await readFirstNames(admin, [caller.user.id]);
  return Response.json({ firstName: names[caller.user.id] ?? null });
}

export async function DELETE(request: Request) {
  if (!accountsConfigured()) return jsonError("Accounts aren't set up yet.", 503);
  const admin = adminClient();
  const caller = await getCaller(request, admin);
  if (!caller || caller.kind !== "child") return jsonError("Please sign in first.", 401);
  if (caller.parentId) return jsonError("Ask your parent to delete your account on the parent page.", 403);

  // Deleting the Auth user cascades to the profile and saved data.
  const { error } = await admin.auth.admin.deleteUser(caller.user.id);
  if (error) return jsonError("Couldn't delete the account. Please try again.", 500);
  return Response.json({ ok: true });
}
