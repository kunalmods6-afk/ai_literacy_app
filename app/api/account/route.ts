// DELETE /api/account: a parent withdraws consent. Deletes every child account, all saved data,
// the consent record, and the parent's own account (their email). Nothing is kept.

import { accountsConfigured, adminClient, getCaller, jsonError } from "@/services/accounts/server";

export async function DELETE(request: Request) {
  if (!accountsConfigured()) return jsonError("Accounts aren't set up yet.", 503);
  const admin = adminClient();
  const caller = await getCaller(request, admin);
  if (!caller || caller.kind !== "parent") return jsonError("Please sign in as a parent.", 401);

  const { data: children, error: listError } = await admin
    .from("children")
    .select("id")
    .eq("parent_id", caller.user.id);
  if (listError) return jsonError("Couldn't delete everything. Please try again.", 500);

  for (const child of children ?? []) {
    const { error } = await admin.auth.admin.deleteUser(child.id);
    if (error) return jsonError("Couldn't delete everything. Please try again.", 500);
  }
  const { error } = await admin.auth.admin.deleteUser(caller.user.id);
  if (error) return jsonError("Couldn't delete everything. Please try again.", 500);
  return Response.json({ ok: true });
}
