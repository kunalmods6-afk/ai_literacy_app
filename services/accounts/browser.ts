// Accounts in the browser: who is signed in (nobody, a parent, or a child), signing in and out,
// and keeping a signed-in child's progress saved to their account. Screens use these functions
// and the useAccount() hook, never Supabase directly.
// If the Supabase keys aren't in .env.local, accounts are simply "off" and the site works as before.

"use client";

import { useSyncExternalStore } from "react";
import { createClient, type Session, type SupabaseClient } from "@supabase/supabase-js";
import { CONSENT_NOTICE_VERSION, consentIsCurrent } from "@/core/accounts/accounts";
import { mergeSaved, parseSaved, type SavedData } from "@/core/accounts/merge";
import { SAVED_EVENT, clearLocalSaved, readLocalSaved, writeLocalSaved } from "@/services/progress/localSaved";

export type Account =
  | { status: "loading" }
  | { status: "off" }
  | { status: "signed-out" }
  | { status: "parent"; userId: string; email: string; hasConsent: boolean }
  | { status: "child"; userId: string; nickname: string; hasParent: boolean; firstName: string | null };

let client: SupabaseClient | null | undefined;

export function getSupabase(): SupabaseClient | null {
  if (client === undefined) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    client = url && key ? createClient(url, key) : null;
  }
  return client;
}

// --- The "who is signed in" store ---

const LOADING: Account = { status: "loading" };
let current: Account = LOADING;
let started = false;
const listeners = new Set<() => void>();

function set(next: Account) {
  current = next;
  listeners.forEach((l) => l());
  if (next.status === "child") startSync(next.userId);
  else stopSync();
}

let retryTimer: number | undefined;

/** The database couldn't be reached: keep what's on screen and check again in a few seconds. */
function resolveLater(session: Session) {
  window.clearTimeout(retryTimer);
  retryTimer = window.setTimeout(() => void resolve(session), 5000);
}

async function resolve(session: Session | null) {
  window.clearTimeout(retryTimer);
  const supabase = getSupabase();
  if (!supabase) return set({ status: "off" });
  if (!session) return set({ status: "signed-out" });
  const user = session.user;
  const { data: child, error: childError } = await supabase.from("children").select("nickname, parent_id").eq("id", user.id).maybeSingle();
  // "Couldn't check" is not "not a student": without this, a student with bad wifi looks like a parent.
  if (childError) return resolveLater(session);
  if (child) {
    // The name is encrypted and only the server can unlock it, so ask our API for it.
    const res = await fetch("/api/me", { headers: { authorization: `Bearer ${session.access_token}` } }).catch(() => null);
    const me = res?.ok ? ((await res.json().catch(() => ({}))) as { firstName?: string | null }) : {};
    return set({
      status: "child",
      userId: user.id,
      nickname: child.nickname,
      hasParent: child.parent_id !== null,
      firstName: me.firstName ?? null,
    });
  }
  const { data: consent, error: consentError } = await supabase
    .from("parent_consents")
    .select("notice_version")
    .eq("parent_id", user.id)
    .maybeSingle();
  if (consentError) return resolveLater(session);
  set({
    status: "parent",
    userId: user.id,
    email: user.email ?? "",
    hasConsent: consentIsCurrent(consent?.notice_version),
  });
}

let linkFailed = false;

/** True if the page was opened from an email link that was already used or is too old. */
export function emailLinkFailed(): boolean {
  return linkFailed;
}

function start() {
  if (started) return;
  started = true;
  // Read this before Supabase does, because it tidies the address bar.
  linkFailed = /[#&?]error(_code|_description)?=/.test(window.location.hash + window.location.search);
  const supabase = getSupabase();
  if (!supabase) return set({ status: "off" });
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "TOKEN_REFRESHED") return;
    // Supabase advises not calling it again inside this callback, so run on the next tick.
    setTimeout(() => void resolve(session), 0);
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => listeners.delete(listener);
}

export function useAccount(): Account {
  return useSyncExternalStore(subscribe, () => current, () => LOADING);
}

/** Re-checks the account (for example, right after a parent gives consent). */
export async function refreshAccount() {
  const supabase = getSupabase();
  if (!supabase) return;
  const { data } = await supabase.auth.getSession();
  await resolve(data.session);
}

// --- Actions ---

type Result = { ok: true } | { ok: false; error: string };

const OFFLINE = "Can't connect right now. Check the internet and try again.";

/** Like fetch, but no internet gives a normal "not ok" answer instead of crashing the button. */
async function request(path: string, init: RequestInit): Promise<{ ok: boolean; body: Record<string, unknown> & { error?: string } }> {
  try {
    const res = await fetch(path, init);
    return { ok: res.ok, body: await res.json().catch(() => ({})) };
  } catch {
    return { ok: false, body: { error: OFFLINE } };
  }
}

export async function sendParentLink(email: string): Promise<Result> {
  const supabase = getSupabase();
  if (!supabase) return { ok: false, error: "Accounts aren't set up yet." };
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${window.location.origin}/parents` },
  });
  return error ? { ok: false, error: "Couldn't send the email. Check the address and try again." } : { ok: true };
}

export async function recordConsent(): Promise<Result> {
  const supabase = getSupabase();
  if (!supabase || current.status !== "parent") return { ok: false, error: "Please sign in first." };
  const { error } = await supabase
    .from("parent_consents")
    .upsert({ parent_id: current.userId, notice_version: CONSENT_NOTICE_VERSION, consented_at: new Date().toISOString() });
  if (error) return { ok: false, error: "Couldn't save your consent. Please try again." };
  await refreshAccount();
  return { ok: true };
}

export async function signInChild(nickname: string, pin: string): Promise<Result> {
  const supabase = getSupabase();
  if (!supabase) return { ok: false, error: "Accounts aren't set up yet." };
  const { ok, body } = await request("/api/child-session", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ nickname, pin }),
  });
  if (!ok) return { ok: false, error: body.error ?? "Something went wrong. Try again." };
  const { error } = await supabase.auth.setSession(body as unknown as { access_token: string; refresh_token: string });
  return error ? { ok: false, error: "Something went wrong. Try again." } : { ok: true };
}

/** A student 13+ makes their own account, then is signed straight in. Returns the username. */
export async function createOwnAccount(
  pin: string,
  details: { username: string; firstName: string | null },
): Promise<{ ok: true; nickname: string } | { ok: false; error: string; made?: boolean }> {
  if (!getSupabase()) return { ok: false, error: "Accounts aren't set up yet." };
  const { ok, body } = await request("/api/students", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pin, username: details.username, firstName: details.firstName ?? "" }),
  });
  if (!ok) return { ok: false, error: body.error ?? "Something went wrong. Try again." };
  const nickname = String(body.nickname);
  const signedIn = await signInChild(nickname, pin);
  // The account exists now, so trying again would only say "username taken".
  if (!signedIn.ok) return { ok: false, made: true, error: `Your account "${nickname}" is ready, but we couldn't sign you in.` };
  return { ok: true, nickname };
}

/** A student 13+ deletes their own account. Their progress is wiped from this browser too. */
export async function deleteOwnAccount(): Promise<Result> {
  const result = await callApi("/api/me", "DELETE");
  if (!result.ok) return result;
  stopSync();
  await getSupabase()?.auth.signOut();
  clearLocalSaved();
  return { ok: true };
}

/**
 * Signs out. For a student it saves their newest work first, then wipes it from this browser, so
 * the next student on a shared computer doesn't see it. If saving fails nobody is signed out,
 * unless force is set (the student was told and still wants to leave).
 */
export async function signOut({ force = false }: { force?: boolean } = {}): Promise<Result> {
  const wasChild = current.status === "child";
  if (wasChild && !(await flushSync()) && !force) {
    return { ok: false, error: "Your newest work isn't saved to your account yet. Check the internet and try again, or you may lose it." };
  }
  const out = await getSupabase()?.auth.signOut();
  if (out?.error) return { ok: false, error: "Couldn't sign out. Check the internet and try again." };
  if (wasChild) clearLocalSaved();
  return { ok: true };
}

/** Calls one of our /api routes as whoever is signed in (parent or student). */
export async function callApi<T = unknown>(path: string, method: string, body?: unknown) {
  const supabase = getSupabase();
  const { data } = (await supabase?.auth.getSession()) ?? { data: { session: null } };
  const { ok, body: json } = await request(path, {
    method,
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${data.session?.access_token ?? ""}`,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return ok ? ({ ok: true, data: json as T } as const) : ({ ok: false, error: json.error ?? "Something went wrong." } as const);
}

// --- Keeping a signed-in child's progress in their account ---

let syncingFor: string | null = null;
// True once this browser has read the account's copy. Until then nothing is uploaded: a failed
// read looks like "nothing saved", and uploading over it would erase the student's account.
let ready = false;
let saveTimer: number | undefined;
const RETRY_MS = 30_000;

/** Combines the account's copy with this browser's, keeping the better of each. */
async function combine(childId: string): Promise<boolean> {
  const supabase = getSupabase();
  if (!supabase) return false;
  const { data, error } = await supabase.from("saved_data").select("data").eq("child_id", childId).maybeSingle();
  if (error || syncingFor !== childId) return false;
  writeLocalSaved(mergeSaved(parseSaved(data?.data), readLocalSaved()));
  ready = true;
  return true;
}

/** Saves to the account now. False if it didn't work (it tries again by itself later). */
async function save(): Promise<boolean> {
  window.clearTimeout(saveTimer);
  const childId = syncingFor;
  const supabase = getSupabase();
  if (!supabase || !childId) return false;
  let saved = ready || (await combine(childId));
  if (syncingFor !== childId) return false; // signed out while we were waiting
  if (saved) {
    const { error } = await supabase.from("saved_data").upsert({ child_id: childId, data: readLocalSaved() });
    saved = !error;
  }
  if (!saved && syncingFor === childId) saveTimer = window.setTimeout(() => void save(), RETRY_MS);
  return saved;
}

function onLocalSave() {
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => void save(), 1000);
}

function startSync(childId: string) {
  if (syncingFor === childId) return;
  stopSync();
  syncingFor = childId;
  window.addEventListener(SAVED_EVENT, onLocalSave);
  window.addEventListener("online", onLocalSave);
  void save();
}

function stopSync() {
  syncingFor = null;
  ready = false;
  if (typeof window === "undefined") return;
  window.clearTimeout(saveTimer);
  window.removeEventListener(SAVED_EVENT, onLocalSave);
  window.removeEventListener("online", onLocalSave);
}

async function flushSync(): Promise<boolean> {
  return syncingFor ? save() : true;
}

// --- Parent page data ---

export interface ChildSummary {
  id: string;
  nickname: string;
  firstName: string | null;
  createdAt: string;
  lastActiveAt: string;
  saved: SavedData;
}

/** The signed-in parent's children and what's saved for each (row-level security limits it to theirs). Null if it couldn't load. */
export async function listChildren(): Promise<ChildSummary[] | null> {
  const supabase = getSupabase();
  if (!supabase || current.status !== "parent") return [];
  const { data: kids, error } = await supabase
    .from("children")
    .select("id, nickname, created_at, last_active_at")
    .eq("parent_id", current.userId)
    .order("created_at");
  if (error) return null;
  if (!kids?.length) return [];
  const [{ data: rows, error: rowsError }, names] = await Promise.all([
    supabase.from("saved_data").select("child_id, data").in("child_id", kids.map((k) => k.id)),
    callApi<{ names: Record<string, string> }>("/api/children", "GET"),
  ]);
  if (rowsError) return null;
  return kids.map((k) => ({
    id: k.id,
    nickname: k.nickname,
    firstName: names.ok ? (names.data.names[k.id] ?? null) : null,
    createdAt: k.created_at,
    lastActiveAt: k.last_active_at,
    saved: parseSaved(rows?.find((r) => r.child_id === k.id)?.data),
  }));
}
