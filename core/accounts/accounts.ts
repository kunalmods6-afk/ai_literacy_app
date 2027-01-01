// Rules for student accounts (parent-started, with parental consent). Plain TypeScript, no React.
// Students never type an email: they sign in with a username and a 4-digit PIN.
// An optional first name is only for greeting them.

/** Bump this when the parent notice changes, so parents are asked to agree to the new version. */
export const CONSENT_NOTICE_VERSION = "2026-12-06.2";

/** A parent's saved consent only counts if it was for the notice as it reads now. Browser and server both use this. */
export function consentIsCurrent(noticeVersion: unknown): boolean {
  return noticeVersion === CONSENT_NOTICE_VERSION;
}

// --- Usernames ---
// Students sign in with a username + PIN. A 13+ student picks their own; for under-13s the parent
// picks it with their child, after agreeing to the notice. Letters, numbers and _ only, so nobody
// can type an email, a phone number with dashes, or spaces (full names). Capital letters don't
// count: "Maya_Cat" and "maya_cat" are the same username, so two can't look alike.
// (The database column is still called "nickname" so older accounts keep working.)

export const USERNAME_MIN = 3;
export const USERNAME_MAX = 16;

// Word pieces a username can't contain. Short on purpose: a list can't catch everything, so this
// only stops the obvious ones. Normal words like class, grass and skill still work; a few rare
// ones get caught (Dickens, Scunthorpe), and the student just picks another.
const BLOCKED_PIECES = [
  "fuck", "fuk", "shit", "bitch", "cunt", "asshole", "dick", "pussy", "penis", "vagina", "porn",
  "sex", "slut", "whore", "rape", "nigg", "fag", "nazi", "hitler", "admin", "moderator",
];

export type UsernameProblem = "length" | "characters" | "needs-letter" | "not-allowed" | "has-name";

export const USERNAME_HELP: Record<UsernameProblem, string> = {
  length: `Usernames need ${USERNAME_MIN} to ${USERNAME_MAX} characters.`,
  characters: "Use only letters, numbers and _ (no spaces or other symbols).",
  "needs-letter": "Put at least one letter in your username.",
  "not-allowed": "That username isn't allowed. Try another one.",
  "has-name": "Don't put your real name in your username. Try something else.",
};

/** The form a username is compared and stored in for lookups: lowercase. */
export function usernameKey(username: string): string {
  return username.trim().toLowerCase();
}

/** True if this could be a username at all (used when signing in). */
export function isUsernameFormat(input: string): boolean {
  return new RegExp(`^[A-Za-z0-9_]{${USERNAME_MIN},${USERNAME_MAX}}$`).test(input.trim());
}

/** Checks a new username. firstName, if given, must not appear in it. */
export function cleanUsername(
  input: string,
  firstName: string | null = null,
): { ok: true; username: string } | { ok: false; problem: UsernameProblem } {
  const username = input.trim();
  if (username.length < USERNAME_MIN || username.length > USERNAME_MAX) return { ok: false, problem: "length" };
  if (!/^[A-Za-z0-9_]+$/.test(username)) return { ok: false, problem: "characters" };
  if (!/[A-Za-z]/.test(username)) return { ok: false, problem: "needs-letter" };
  // Catch simple disguises like sh1t or b_i_t_c_h.
  const plain = username.toLowerCase().replace(/_/g, "").replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s").replace(/7/g, "t");
  if (BLOCKED_PIECES.some((piece) => plain.includes(piece))) return { ok: false, problem: "not-allowed" };
  if (firstName && firstName.length >= 3 && username.toLowerCase().includes(firstName.toLowerCase())) {
    return { ok: false, problem: "has-name" };
  }
  return { ok: true, username };
}

// --- PIN ---

export type PinProblem = "length" | "too-easy";

/** A PIN is 4 digits, not all the same and not a straight run like 1234 or 9876. */
export function checkPin(pin: string): PinProblem | null {
  if (!/^\d{4}$/.test(pin)) return "length";
  const d = [...pin].map(Number);
  const steps = d.slice(1).map((x, i) => x - d[i]);
  if (steps.every((s) => s === 0) || steps.every((s) => s === 1) || steps.every((s) => s === -1)) return "too-easy";
  return null;
}

// --- Sign-in lockout (stops someone guessing PINs) ---

export const MAX_PIN_FAILURES = 5;
export const LOCKOUT_MINUTES = 15;

export interface LoginLock {
  failures: number;
  lockedUntil: string | null; // ISO time
}

export const NO_LOCK: LoginLock = { failures: 0, lockedUntil: null };

export function isLocked(lock: LoginLock, now: Date): boolean {
  return lock.lockedUntil !== null && Date.parse(lock.lockedUntil) > now.getTime();
}

/** After a wrong PIN: count it, and lock for 15 minutes after 5 in a row. */
export function afterFailedLogin(lock: LoginLock, now: Date): LoginLock {
  const failures = (isLocked(lock, now) ? MAX_PIN_FAILURES : lock.failures) + 1;
  if (failures >= MAX_PIN_FAILURES) {
    return { failures: 0, lockedUntil: new Date(now.getTime() + LOCKOUT_MINUTES * 60_000).toISOString() };
  }
  return { failures, lockedUntil: null };
}

// --- Age check for making an account ---
// Students pick a birth month and year from menus (no "Are you 13?" button that hints at the
// answer). The site only uses it to choose a path; it is never saved or sent anywhere.

export const SELF_SIGNUP_MIN_AGE = 13;

/**
 * True only if the student is surely 13 or older. We don't ask for the day, so someone whose
 * 13th birthday falls in this month counts as under 13 (the safe side: a parent is asked).
 */
export function isSurelyOldEnough(birthYear: number, birthMonth: number, now: Date): boolean {
  if (!Number.isInteger(birthYear) || !Number.isInteger(birthMonth) || birthMonth < 1 || birthMonth > 12) return false;
  const months = (now.getFullYear() - birthYear) * 12 + (now.getMonth() + 1 - birthMonth);
  return months > SELF_SIGNUP_MIN_AGE * 12;
}

/** The birth years offered in the menu, newest first (ages about 5 to 100). */
export function birthYearOptions(now: Date): number[] {
  const newest = now.getFullYear() - 5;
  return Array.from({ length: 96 }, (_, i) => newest - i);
}

// --- Limit on new 13+ accounts (stops a script from making thousands) ---
// Counted per network address. A whole school shares one address, so the limit is generous.

export const SIGNUPS_PER_HOUR = 30;

export interface SignupWindow {
  count: number;
  windowStart: string; // ISO time
}

/** The updated counter if one more sign-up is allowed, or null if the limit is reached. */
export function nextSignupWindow(current: SignupWindow | null, now: Date): SignupWindow | null {
  const hourAgo = now.getTime() - 60 * 60_000;
  if (!current || Date.parse(current.windowStart) <= hourAgo) return { count: 1, windowStart: now.toISOString() };
  if (current.count >= SIGNUPS_PER_HOUR) return null;
  return { count: current.count + 1, windowStart: current.windowStart };
}

// --- Optional first name ---
// Under 13: only a parent types it, after agreeing to the notice. 13+: the student may type it.
// First name only: letters, with an optional hyphen or apostrophe (Mary-Jane, O'Neil). No spaces,
// so last names don't sneak in, and no digits or symbols, so phone numbers and emails can't either.

export const FIRST_NAME_MAX = 20;

export type FirstNameProblem = "too-long" | "characters";

/** "" means no name. Returns the tidied name, or what's wrong with it. */
export function cleanFirstName(input: string): { ok: true; name: string | null } | { ok: false; problem: FirstNameProblem } {
  const name = input.trim().replace(/’/g, "'");
  if (name === "") return { ok: true, name: null };
  if ([...name].length > FIRST_NAME_MAX) return { ok: false, problem: "too-long" };
  if (!/^\p{L}+(?:['-]\p{L}+)*$/u.test(name)) return { ok: false, problem: "characters" };
  return { ok: true, name };
}

export const FIRST_NAME_HELP: Record<FirstNameProblem, string> = {
  "too-long": `Keep it to ${FIRST_NAME_MAX} letters or fewer.`,
  characters: "Just a first name: letters only, no spaces, numbers or symbols.",
};
