# Setting up accounts (Supabase)

About 15 minutes. You need a free Supabase account. Until this is done, the site works exactly as
before: no sign-in button, and progress saves in the browser.

## 1. Create the project

1. Go to supabase.com, sign in, and click **New project**. Pick a region close to you.
   Save the database password somewhere safe (a password manager), not in the repo.
2. When it's ready, open the file `supabase/migrations/0001_accounts.sql` in your code editor,
   select everything inside it (Ctrl+A) and copy it (Ctrl+C). Paste the SQL itself, not the
   file name, into **SQL Editor -> New query**, and click **Run**. If a "destructive operation"
   warning appears, click **Run this query** (it's the cleanup jobs; nothing is deleted now).
   You should see "Success", and 4 tables in the **Table Editor**.
3. Do the same with `supabase/migrations/0002_teen_accounts.sql` (lets students 13+ make their own
   account), then `supabase/migrations/0003_student_names.sql` (optional first names, encrypted).
   Then `supabase/migrations/0004_usernames.sql` (students choose their own username).
   Run them in order: 0001, 0002, 0003, 0004.
4. Optional, recommended: **Database -> Extensions**, enable **pg_cron**, then run the two
   `cron.schedule` lines at the bottom of that file. They delete unconsented parent emails after
   7 days and unused child accounts after 1 year, as the privacy notice promises.

## 2. Turn on email sign-in for parents

1. **Authentication -> Sign In / Providers -> Email**: make sure Email is enabled.
2. **Authentication -> URL Configuration**:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: add `http://localhost:3000/parents`
   (Add your real website address here too when you launch.)
3. Leave the email text as Supabase's default ("Your Magic Link") for now. Supabase only lets you
   edit it once you send from your own email address (custom SMTP), which is a before-launch
   step. Until then, the "We emailed your grown-up!" page tells the student what to look for.
4. Supabase's built-in email sender only sends a few emails per hour. That's fine for testing.
   Before launch you'll need a proper email sender (custom SMTP); see "Before real users" below.

## 3. Add the keys to the site

1. Copy `.env.example` to a new file named `.env.local` in the project folder.
2. From **Project Settings -> API**, fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`: the Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: the `anon` / publishable key
   - `SUPABASE_SERVICE_ROLE_KEY`: the `service_role` / secret key. **Treat it like a master
     password.** It can read and delete everything. Never paste it in chat, a screenshot, or GitHub.
3. `CHILD_PIN_SECRET`: any long random string. To make one, run
   `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
   Don't change it later, or every child's PIN stops working.
4. `NAME_ENCRYPTION_KEY`: make one the same way (it must be 64 characters). It encrypts students'
   first names. Everyone on the team who uses this Supabase project needs the **same** value as
   `CHILD_PIN_SECRET` and this key. Share them privately, never in GitHub. Changing it later makes
   every saved name unreadable.
5. Restart `npm run dev`. A **Sign in** button appears in the header.

## 4. Test the whole flow

How it works for students: **Sign in** (header) -> **Create one!** -> birth month and year ->
- **13 or older:** choose a username and PIN (and an optional first name), done. Signed in straight away.
- **Under 13:** type a parent's email. The parent clicks the link, reads the notice, agrees,
  chooses the username and PIN with their child, and gets the account card. The student then signs in.

Test both:
1. **13+:** `/sign-up`, pick a birth year at least 14 years ago, choose a username and PIN. Try a username that's taken to see the message.
   Sign out, then sign back in at `/sign-in`. Try **Delete my account** on the sign-in page.
2. **Under 13:** in a private/incognito window, `/sign-up`, pick a recent year, enter your own
   email. Open the email, click the link, agree, add the child with a username.
3. Sign out, go to `/sign-in`, type the username (capitals don't matter), and enter the PIN.
4. Finish a lesson or the daily challenge, then sign in on another browser: the progress is there.
5. Back on `/parents`, check the child's stats, reset the PIN, then try **Delete account**.

The browser remembers an "under 13" answer for a day, so pressing Back and picking an older
year still goes to the parent step. To test the 13+ path again, use a private window.

If creating a child fails, the server terminal shows why. Send me the error text (never the keys).

## Parent email text

Before launch, after custom SMTP is set up: **Authentication -> Emails -> Templates**, and paste
this into both **Magic link** and **Confirm sign up** (new emails get "Confirm sign up", returning
ones get "Magic link"). Leave `{{ .ConfirmationURL }}` and `{{ .SiteURL }}` exactly as written.

Subject: `AI Explorers: please confirm your child's account`

```html
<h2>AI Explorers</h2>
<p>Someone (probably your child) asked to make an account on AI Explorers, a free website that
teaches middle schoolers how AI works, and gave this email as their parent or guardian's.</p>
<p>The account only saves lesson progress. We never ask for your child's name, email, birthday or
school. Before anything is saved, you'll read our notice and decide.</p>
<p><a href="{{ .ConfirmationURL }}">Set up my child's account</a></p>
<p>If you didn't expect this, ignore it. If you don't agree within 7 days, we delete your email.
Privacy details: <a href="{{ .SiteURL }}/privacy">{{ .SiteURL }}/privacy</a></p>
```

## Before real users (needs an adult advisor)

- [ ] An adult advisor confirms the 13+ self-sign-up path and the age question (birth month and
      year from menus, never saved; an under-13 answer is remembered for a day).
- [ ] An adult advisor reviews `core/accounts/notice.ts` (the parent notice / privacy policy) and
      fills in the team name and contact email.
- [ ] **Follow-up email.** The FTC's "email plus" consent method expects a second, confirming
      email to the parent after they agree. Supabase's built-in emails can't send that, so before
      launch add a custom SMTP sender plus a small server job, or use another consent method your
      advisor approves.
- [ ] Custom SMTP (for example, through the team's email provider) so sign-in emails aren't limited,
      then change both email templates to the "Parent email text" above. Until then, a parent gets
      Supabase's plain "Your Magic Link" email with no explanation.
- [ ] A written security plan and data-retention policy (the 2025 COPPA rule update requires them).
- [ ] Spending caps on Supabase.
- [ ] Add the real website address to the Supabase URL settings.
