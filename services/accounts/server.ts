// Server-only helpers for accounts. This file holds the Supabase "service role" key, which can
// skip row-level security, so it must never reach the browser. `import "server-only"` makes the
// build fail if a browser component ever imports it.

import "server-only";
import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, randomUUID } from "node:crypto";
import { consentIsCurrent, usernameKey } from "@/core/accounts/accounts";
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name} in .env.local`);
  return value;
}

export function accountsConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
      process.env.CHILD_PIN_SECRET &&
      process.env.NAME_ENCRYPTION_KEY,
  );
}

const noSession = { auth: { persistSession: false, autoRefreshToken: false } };

/** Full-access client. Server only. */
export function adminClient(): SupabaseClient {
  return createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), noSession);
}

/** Ordinary client, used only to sign a child in and hand the session to their browser. */
export function publicClient(): SupabaseClient {
  return createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("NEXT_PUBLIC_SUPABASE_ANON_KEY"), noSession);
}

/**
 * Children sign in with nickname + PIN. Supabase needs an email and a password, so each child
 * gets an address that can never receive mail (.invalid is reserved for exactly that) and a
 * password mixed from their PIN and a server secret. The PIN itself is never stored anywhere.
 */
export function childEmail(childId: string): string {
  return `${childId}@kids.aiexplorers.invalid`;
}

export function childPassword(childId: string, pin: string): string {
  return createHmac("sha256", env("CHILD_PIN_SECRET")).update(`${childId}:${pin}`).digest("hex");
}

export type Caller =
  | { kind: "parent"; user: User; hasConsent: boolean }
  | { kind: "child"; user: User; parentId: string | null };

/** Works out who sent a request from the "Authorization: Bearer <token>" header. */
export async function getCaller(request: Request, admin: SupabaseClient): Promise<Caller | null> {
  const token = request.headers.get("authorization")?.replace(/^Bearer /, "");
  if (!token) return null;
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return null;
  const user = data.user;

  const { data: child } = await admin.from("children").select("id, parent_id").eq("id", user.id).maybeSingle();
  if (child) return { kind: "child", user, parentId: child.parent_id };

  // Consent only counts for the notice as it reads now. When the notice changes, parents agree again
  // before they can add a child (the browser checks the same thing).
  const { data: consent } = await admin
    .from("parent_consents")
    .select("notice_version")
    .eq("parent_id", user.id)
    .maybeSingle();
  return { kind: "parent", user, hasConsent: consentIsCurrent(consent?.notice_version) };
}

/** The parent who owns this child, or null. */
export async function ownedChild(admin: SupabaseClient, parentId: string, childId: string) {
  const { data } = await admin
    .from("children")
    .select("id, nickname")
    .eq("id", childId)
    .eq("parent_id", parentId)
    .maybeSingle();
  return data as { id: string; nickname: string } | null;
}

// --- First names, encrypted ---
// AES-256-GCM: a standard, built-in way to scramble text so only someone with the key can read it,
// and to notice if anyone tampered with it. The key is NAME_ENCRYPTION_KEY in .env.local; the
// database never sees it. Stored as "v1:<random start value>:<tamper check>:<scrambled name>".

function nameKey(): Buffer {
  const key = Buffer.from(env("NAME_ENCRYPTION_KEY"), "hex");
  if (key.length !== 32) throw new Error("NAME_ENCRYPTION_KEY must be 64 hex characters");
  return key;
}

export function encryptName(name: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", nameKey(), iv);
  const data = Buffer.concat([cipher.update(name, "utf8"), cipher.final()]);
  return ["v1", iv.toString("base64"), cipher.getAuthTag().toString("base64"), data.toString("base64")].join(":");
}

export function decryptName(stored: string): string | null {
  try {
    const [version, iv, tag, data] = stored.split(":");
    if (version !== "v1") return null;
    const decipher = createDecipheriv("aes-256-gcm", nameKey(), Buffer.from(iv, "base64"));
    decipher.setAuthTag(Buffer.from(tag, "base64"));
    return Buffer.concat([decipher.update(Buffer.from(data, "base64")), decipher.final()]).toString("utf8");
  } catch {
    return null; // wrong key or tampered: show no name rather than crash
  }
}

/** Saves (or, with null, removes) a student's first name. */
export async function saveFirstName(admin: SupabaseClient, childId: string, name: string | null): Promise<boolean> {
  const { error } = name
    ? await admin
        .from("student_names")
        .upsert({ child_id: childId, name_encrypted: encryptName(name), updated_at: new Date().toISOString() })
    : await admin.from("student_names").delete().eq("child_id", childId);
  if (error) console.error("[accounts] saving a first name failed:", error.code, error.message);
  return !error;
}

/** First names for these students, by id. Students without a name are left out. */
export async function readFirstNames(admin: SupabaseClient, childIds: string[]): Promise<Record<string, string>> {
  if (!childIds.length) return {};
  const { data } = await admin.from("student_names").select("child_id, name_encrypted").in("child_id", childIds);
  const names: Record<string, string> = {};
  for (const row of data ?? []) {
    const name = decryptName(row.name_encrypted);
    if (name) names[row.child_id] = name;
  }
  return names;
}

export const USERNAME_TAKEN = "That username is already taken. Try a different one.";

/** True if nobody has this username yet (capital letters don't count). */
export async function usernameFree(admin: SupabaseClient, username: string): Promise<boolean> {
  const { data } = await admin.from("children").select("id").eq("username_lower", usernameKey(username)).maybeSingle();
  return !data;
}

/**
 * Creates a student account: an Auth user with a made-up email, then a profile with the chosen
 * username, then the optional first name. parentId is null for a student 13+.
 * Returns "taken" if someone already has the username.
 */
export async function createStudent(
  admin: SupabaseClient,
  parentId: string | null,
  pin: string,
  username: string,
  firstName: string | null = null,
): Promise<{ id: string; nickname: string } | "taken" | null> {
  if (!(await usernameFree(admin, username))) return "taken";
  const id = randomUUID();
  const created = await admin.auth.admin.createUser({
    id,
    email: childEmail(id),
    password: childPassword(id, pin),
    email_confirm: true, // no email is ever sent to this made-up address
  });
  if (created.error) {
    console.error("[accounts] creating the sign-in user failed:", created.error.message);
    return null;
  }

  const { error } = await admin.from("children").insert({ id, parent_id: parentId, nickname: username });
  if (!error && (!firstName || (await saveFirstName(admin, id, firstName)))) return { id, nickname: username };

  // Something failed: undo the sign-in user so no half-made account is left behind.
  await admin.auth.admin.deleteUser(id);
  if (error?.code === "23505") return "taken"; // someone took it a split second earlier
  // No personal data is logged, only the error code.
  if (error) console.error("[accounts] saving the student profile failed:", error.code, error.message);
  return null;
}

/** A scrambled version of the caller's network address, for the sign-up limit. Never stored raw. */
export function networkKey(request: Request): string {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "local";
  return "signup:" + createHash("sha256").update(env("CHILD_PIN_SECRET") + ip).digest("hex").slice(0, 32);
}

export function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
