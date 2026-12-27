// Accounts in the browser: who is signed in (nobody, a parent, or a child), signing in and out,
// and keeping a signed-in child's progress saved to their account. Screens use these functions
// and the useAccount() hook, never Supabase directly.
// If the Supabase keys aren't in .env.local, accounts are simply "off" and the site works as before.

"use client";

import { useSyncExternalStore } from "react";
import { createClient, type Session, type SupabaseClient } from "@supabase/supabase-js";
import { CONSENT_NOTICE_VERSION } from "@/core/accounts/accounts";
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

async function resolve(session: Session | null) {
  const supabase = getSupabase();
  if (!supabase) return set({ status: "off" });
  if (!session) return set({ status: "signed-out" });
  const user = session.user;
  const { data: child } = await supabase.from("children").select("nickname, parent_id").eq("id", user.id).maybeSingle();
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
  const { data: consent } = await supabase
    .from("parent_consents")
    .select("notice_version")
    .eq("parent_id", user.id)
    .maybeSingle();
  set({
    status: "parent",
    userId: user.id,
    email: user.email ?? "",
    hasConsent: consent?.notice_version === CONSENT_NOTICE_VERSION,
  });
}

function start() {
  if (started) return;
  started = true;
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
  const res = await fetch("/api/child-session", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ nickname, pin }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) return { ok: false, error: body.error ?? "Something went wrong. Try again." };
  const { error } = await supabase.auth.setSession(body);
  return error ? { ok: false, error: "Something went wrong. Try again." } : { ok: true };
}

/** A student 13+ makes their own account, then is signed straight in. Returns the username. */
export async function createOwnAccount(
  pin: string,
  details: { username: string; firstName: string | null },
): Promise<{ ok: true; nickname: string } | { ok: false; error: string }> {
  if (!getSupabase()) return { ok: false, error: "Accounts aren't set up yet." };
  const res = await fetch("/api/students", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pin, username: details.username, firstName: details.firstName ?? "" }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) return { ok: false, error: body.error ?? "Something went wrong. Try again." };
  const signedIn = await signInChild(body.nickname, pin);
  return signedIn.ok ? { ok: true, nickname: body.nickname } : signedIn;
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

export async function signOut() {
  const wasChild = current.status === "child";
  await flushSync();
  await getSupabase()?.auth.signOut();
  // On shared computers, don't leave a child's progress behind for the next student.
  if (wasChild) clearLocalSaved();
}

/** Calls one of our /api routes as whoever is signed in (parent or student). */
export async function callApi<T = unknown>(path: string, method: string, body?: unknown) {
  const supabase = getSupabase();
  const { data } = (await supabase?.auth.getSession()) ?? { data: { session: null } };
  const res = await fetch(path, {
    method,
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${data.session?.access_token ?? ""}`,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  return res.ok ? ({ ok: true, data: json as T } as const) : ({ ok: false, error: json.error ?? "Something went wrong." } as const);
}

// --- Keeping a signed-in child's progress in their account ---

let syncingFor: string | null = null;
let uploadTimer: number | undefined;

async function upload() {
  const supabase = getSupabase();
  if (!supabase || !syncingFor) return;
  await supabase.from("saved_data").upsert({ child_id: syncingFor, data: readLocalSaved() });
}

function onLocalSave() {
  window.clearTimeout(uploadTimer);
  uploadTimer = window.setTimeout(() => void upload(), 1000);
}

async function startSync(childId: string) {
  if (syncingFor === childId) return;
  syncingFor = childId;
  const supabase = getSupabase();
  if (!supabase) return;
  // Combine what's in the account with what's in this browser, keeping the better of each.
  const { data } = await supabase.from("saved_data").select("data").eq("child_id", childId).maybeSingle();
  const merged = mergeSaved(parseSaved(data?.data), readLocalSaved());
  writeLocalSaved(merged);
  await upload();
  window.addEventListener(SAVED_EVENT, onLocalSave);
}

function stopSync() {
  syncingFor = null;
  window.clearTimeout(uploadTimer);
  if (typeof window !== "undefined") window.removeEventListener(SAVED_EVENT, onLocalSave);
}

async function flushSync() {
  if (!syncingFor) return;
  window.clearTimeout(uploadTimer);
  await upload();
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

/** The signed-in parent's children and what's saved for each (row-level security limits it to theirs). */
export async function listChildren(): Promise<ChildSummary[]> {
  const supabase = getSupabase();
  if (!supabase || current.status !== "parent") return [];
  const { data: kids } = await supabase
    .from("children")
    .select("id, nickname, created_at, last_active_at")
    .eq("parent_id", current.userId)
    .order("created_at");
  if (!kids?.length) return [];
  const [{ data: rows }, names] = await Promise.all([
    supabase.from("saved_data").select("child_id, data").in("child_id", kids.map((k) => k.id)),
    callApi<{ names: Record<string, string> }>("/api/children", "GET"),
  ]);
  return kids.map((k) => ({
    id: k.id,
    nickname: k.nickname,
    firstName: names.ok ? (names.data.names[k.id] ?? null) : null,
    createdAt: k.created_at,
    lastActiveAt: k.last_active_at,
    saved: parseSaved(rows?.find((r) => r.child_id === k.id)?.data),
  }));
}
