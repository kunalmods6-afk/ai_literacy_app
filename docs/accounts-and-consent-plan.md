# Student accounts and parental consent: options for the team

> **Decision (2026-12-05): Option C, parent-started.** Built as described in
> `docs/accounts-setup.md`: the parent signs in by email link and consents; children get a
> site-picked nickname + PIN (Option B's privacy, with Option C's parental consent).

**Draft for team discussion, not legal advice.** Have an adult advisor (a teacher sponsor, or
your school's data privacy officer) review the option you pick before anything is built.
Nothing in this document is built yet. Today all progress, quiz scores and streaks stay in the
student's own browser, and the site collects no personal data.

## Why this needs care

Some students are **under 13**. That makes the site an "operator" under **COPPA** (the
Children's Online Privacy Protection Act). Under COPPA, personal information includes a name,
an email, a birthday, a photo or voice recording, **and a lasting ID that can recognize a child
over time**. The FTC updated the COPPA Rule in 2025; operators have had to follow the new version
since April 2026.

FERPA mostly applies when a *school* shares education records with a vendor. Students sign up for
this site on their own, so COPPA is the main law. That would change if a school adopted the site
for class.

If the site collects personal info from under-13s, COPPA generally requires:

- [ ] A clear, public **privacy policy**: what's collected, why, how long it's kept, who sees it
- [ ] A **direct notice to the parent** before collecting anything from the child
- [ ] **Verifiable parental consent** (for example, "email plus": the parent confirms by email and
      gets a follow-up email). Asking for a parent's email *only to request consent* is allowed,
      but it must be deleted if the parent doesn't say yes within a reasonable time
- [ ] A way for parents to **see, delete, and withdraw consent** for their child's data
- [ ] **Collect only what's needed.** Joining can't require more info than the activity needs
- [ ] A **written security program** and **written data-retention policy** (2025 rule update)
- [ ] **No sharing** with third parties (analytics, ads) without separate consent

The project's own rules (CLAUDE.md) also say: no real names, no email, no password, avoid typing
boxes, and Supabase with row-level security on every table when accounts arrive.

---

## Option A: no accounts (what the site does today)

Streaks, quiz scores and progress are saved in the browser.

- **Good:** no personal data at all, nothing to protect, works today. Nothing to explain to judges.
- **Limit:** progress doesn't follow a student to another device, and clearing the browser loses it.

## Option B: "nickname accounts" with no personal info (recommended next step)

The site **makes up** a username like `BraveOtter482`, and the student picks a short PIN or picture
password. **No email, real name, birthday, school, or photo is ever asked for.** Progress and
streaks are saved to that username in Supabase.

- **Good:** works across devices, collects nothing that identifies the child, and matches the
  CLAUDE.md privacy rules. A random ID used only to keep the site working (saving progress) may
  fall under COPPA's "support for internal operations" exception, so no parental consent would
  be needed. **Have an adult advisor confirm this before relying on it.**
- **Limits:** a forgotten PIN can't be reset by email. The fix: show a printable "save card" with
  the username at sign-up. Also needs Supabase (an approval CLAUDE.md requires) and RLS on every
  table.
- **Rules:** no typing a username (the site picks it, so kids can't type their real name), no
  profile pictures, no chat, no public leaderboard with usernames.

## Option C: full accounts with parental consent

The student signs up, the parent gets an email, and the account only starts collecting data
after the parent confirms.

**The pipeline:**

1. Age screen first, **without hinting at the "right" age** (for example "Pick your birth year"
   from a list, not "Are you 13+?").
2. **13 or older:** a regular sign-up with as little data as possible.
3. **Under 13:** collect **only the parent's email**. Don't store anything about the child yet.
4. Send the parent a **direct notice**: what the site is, what it collects, why, a link to the
   privacy policy, and a "Yes, I consent" link.
5. Parent consents (email plus: confirmation link + follow-up email). **No consent in about 7 days
   → delete the parent's email** and the pending sign-up.
6. Activate the account. Store only what's needed: the username, progress, and streaks.
7. Give parents a page to **review, download, or delete** the data and withdraw consent.
8. Keep a log of when consent was given (a legal record), and delete accounts after a set time
   of no use (written in the retention policy).

- **Good:** the "proper" path if the site ever needs to collect real personal info.
- **Limits:** this is the most work and the most responsibility: email sending (a new service
  CLAUDE.md requires approval for), a privacy policy, security, parent tools, and records.
  It's a lot for a student team before the App Challenge, and it **must** have adult review.

---

## Recommendation

1. **For the App Challenge:** stay with **Option A**. Judges can see the daily challenge, streaks,
   quiz and progress working with zero privacy risk. "We collect no personal data from kids" is a
   strong point to make.
2. **After the challenge, if students need cross-device saving:** build **Option B** with
   Supabase, after an adult advisor confirms the COPPA reading.
3. **Only build Option C** if the site truly needs personal info. It's built for a real launch,
   with adult and legal review.

The daily-challenge streak is already built so it can move to accounts later:
`services/progress/localDailyStore.ts` can be swapped for an account version with the same
`useDaily()` hook, and the screens won't change.

## Decisions for the team

- [ ] Which option (A, B, or C), and when?
- [ ] Who is the adult advisor who reviews privacy before launch?
- [ ] Approve Supabase (needed for B and C)? Approve an email service (needed for C)?
- [ ] Update the CLAUDE.md "no accounts" rule once a decision is made.
