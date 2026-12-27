@AGENTS.md

# Alzara (formerly AI Explorers): rules for every session

An AI literacy **website** for middle schoolers, built by three high school students for next
year's Congressional App Challenge. Website only, no mobile app yet; it will become an app later,
so logic stays separate from screens.

## How to talk to us
- Explain things in simple, beginner-friendly language.
- Explain every new file in 2–3 plain sentences.
- Push back on bad ideas. Don't just agree.

## Current stage: simple prototype
- **In scope now:** home page, a Modules page, and 4 lessons, progress saved in the browser. Waiting on the team:
  Module 3 "real or AI" images, and a decision on what students train the Module 4 model on.
- **Built beyond v1 (Dec 2026, at Kunal's request; needs team + advisor review before launch):**
  all 30 modules / 149 lessons from `docs/full-course-plan.md` (content in `core/course/modules/`,
  pages at `/course/N/L`), module checks (`/course/N/check`), study sheets (`/course/N/summary`),
  unit practice (`/practice/U`), badges, certificate (no name), glossary (footer and lesson links only, not in the menu or on home), grown-ups guide (`/guide`),
  61 daily challenges, 100 games (`/games`; six kinds with their own rules in `core/games/rules.ts`,
  content in `core/games/content/`, structure modeled on Coinly: role, short turns, meters, target,
  replay for a best score; scores stay in this browser and are NOT synced to accounts), and a Night / Day theme picker. Visual design "quiet page, lively content" (Dec 25, after Kunal rejected the CGI look, the plain white one and a loud six-color one; studied from Brilliant, Linear, Notion, Stripe, Duolingo): light gray page, white rounded cards with a hairline and small shadow, Hanken Grotesk at 500-600, ONE blue main button per screen. Unit hues (`data-unit="1..6"`) appear only in the module drawings, their pale tiles and badges, never as big color blocks. Home is one screen on laptops with a trainable cat/dog classifier (`components/home/Playground.tsx`, math in `core/playground/`). `SiteNav` is on every page. Lesson screens share `components/lesson/ActivityParts.tsx` (read left, answer right on a `unit-panel`; feedback and Continue in one sticky `ActionBar`; no footer); use those parts for any new activity. No emoji as interface decoration, no photos, video (except lesson videos), glows, gradients or star fields; pen renders are off the site (files kept in `public/images/brand/` and `blender/`). Tokens and roles at the top of `app/globals.css`. Multiple-choice answers: right and wrong ones must be similar lengths, wrong ones believable, and every right answer needs a reason in its feedback (`core/course/answerLength.test.ts` enforces this; before Dec 27 the right answer was the longest about 85% of the time). Browser code gets the small `courseOutline()`
  (core/course/outline.ts), never the whole catalog.
- **Added Dec 27, 2026 (also needs team review):** AI Lab (`/lab`: draw, words, groups, maze; logic in `core/lab/`),
  a picture for every reading step (`core/figures/`, drawn on the server by `components/figures/`), pictures in the
  "Crack the case" games (`components/games/exhibits/`), and a one-hour tour (`/tour`; its state is `?tour` in the address).
  Simulator drawings: `core/course/simPictures.ts` works out the numbers, `StepPicture.tsx` and `SliderPicture.tsx` draw them,
  and `simPictures.test.ts` fails if a caption and its picture disagree. Reading help: the Listen button reads everything
  marked `data-read` in the nearest `data-read-area`, with a voice on the computer (nothing is sent anywhere).
  Lessons reopen where the student stopped (`ai-literacy-places-v1`) and lab work is kept in `ai-literacy-lab-v1`; both stay
  in this browser and are NOT synced to accounts. After a lesson, `core/course/playNext.ts` picks a matching game or lab.
  Finish screens: `services/progress/useFinish.ts` saves what was finished and announces any of the 22 badges it earned
  (`NewBadges`); checks, practice and the quiz also list how each lesson went (`LessonResults`). Pages that need badges get
  the small `courseShape()`, not the outline. Printing always uses the daylight colors; the certificate prints sideways.
- **Look and layout, later on Dec 27 (ideas and sources in `docs/what-great-learning-sites-do.md`):** `/modules` is the course
  drawn as a neural network (6 units x 5 modules; state in `core/course/network.ts`, drawn by `Neuron`, `Wires`, `CourseMap`; under
  1100px it's a unit picker and a list). Module pages are a path with one main button (`ModulePath.tsx`). Home shows `ReturningHome` to
  anyone who has started (`data-returning` on `<html>`, set before paint) and the welcome to everyone else; both must fit one laptop
  screen, down to 1366x657. Game covers come from the game's own content (`core/games/cover.ts`), and a game's color is its KIND, not its
  place. Buttons and answers press down onto a bottom edge. `text-xs`/`text-sm` are 13px/15px here, larger than Tailwind's.
- **Lesson videos (Dec 27, needs team + advisor review):** one short video (about 35 s) per lesson, made with Blender in
  `C:\Users\shris\ai_literacy_videos\blender` (scripts in `scripts/mNN.mjs`, queue in `queue.mjs`; read its `README.md` first).
  Finished ones are copied to `public/videos/lessons/` and listed in `core/course/videos.json` by `publish.mjs`: never edit that list by
  hand. `LessonVideo.tsx` (inside `LessonFrame`) shows a "Watch the video" thumbnail only when a lesson has one, and nothing downloads or
  plays until it's pressed. This is the only video on the site; the "no video" rule above still holds for decoration. If a lesson's facts
  change, change its script too.
- **Not yet (don't build unless asked):** pre/post quizzes, misconception engine,
  LLM calls, hosting/Vercel, AI_USAGE.md.
- **Accounts (team decision, 2026-12-05, updated same day):** optional. Students go Sign in ->
  "Create one!" -> birth month + year (menus, never saved; neutral, not "are you 13?").
  **13+:** choose a username + PIN, no parent (`children.parent_id` is null).
  **Under 13:** the student types a parent's email; the parent gets the link, agrees to the notice,
  and picks the username + PIN with the child. An under-13 answer is remembered in the browser for a day.
  Optional **first name** (decided 2026-12-06): under 13 only the parent types it, after consent;
  13+ students may type their own. Letters only, no spaces, max 20 (`cleanFirstName`). Stored
  AES-256-GCM encrypted in `student_names` (RLS on, no policies: server only), key
  `NAME_ENCRYPTION_KEY`. Used only for greeting. No student email on any account.
  Every lesson works without an account.
  Setup: `docs/accounts-setup.md`. Background: `docs/accounts-and-consent-plan.md`.
- **No teacher accounts.** Students use the site on their own.
- **No LLM calls** in the prototype. All activity answers and feedback are prepared ahead of time.

## The four lessons (v1 scope, don't add features beyond this)
Students see one module, **AI Basics**, with these as **Lesson 1–4** inside it (`/modules` page).
In the code they're still called modules (`ModuleId`, `MODULES`, URLs like `/modules/what-is-ai`)
so saved progress keeps working; `COURSE_MODULES` in `core/modules/registry.ts` groups them.
1. **What is AI**: simple explanation, then "AI or not AI?" card sort with feedback per card.
2. **AI in the real world**: match companies to how they use AI, then design an AI helper for a
   school problem (pick what it does, what data it needs, what could go wrong).
3. **Pros vs Cons**: "Should AI do this?" yes / no / only with a human checking, plus a reason.
   Also (added by the team): "Real photo or AI-made?" pairs. The team supplies the images in
   `public/images/real-or-ai/` with notes (source, license, AI tool, giveaway clue). No real
   people's faces. Teach that you often can't tell by looking, so check the source.
4. **Coding vs AI**: write rules to sort pictures and watch them break, then train a tiny
   TensorFlow.js model in the browser. Model must be very small.
Students should spend most of their time doing, not reading.

## Architecture
- Next.js (App Router, TypeScript) + Tailwind CSS. Read `node_modules/next/dist/docs/` before
  using Next.js APIs: this version differs from older training data.
- `core/`: plain TypeScript logic and content. **No React, Next.js, or browser APIs here**, and
  use relative imports, so a future mobile app can reuse it. Unit-tested with Vitest.
- `services/`: where data is saved. Today: `localStorage`. Later: Supabase. Screens use services,
  never storage directly.
- `app/` + `components/`: screens. Keep them thin; logic goes in `core/`.
- Run `npm test`, `npm run lint`, and `npm run build` before calling something done.

## Later-stage rules (keep in mind; apply when we get there)
- Supabase (Postgres) with row-level security on every table.
- LLM API calls only from server-side code, key in env vars, never in browser code.
  Rate-limit per student per day and put a timeout on every call.
- Server functions only for quick jobs. If something would run long (like heavier model
  training), tell us instead of forcing it in.
- Load heavy files (e.g. model files) only when the module that needs them opens; keep them small
  and cached in the browser.
- Before launch: remind us to set spending caps with the LLM provider and Supabase.
- Misconception engine: Kuku writes the classification logic. Claude writes only signatures,
  types, the config list, and failing tests, then reviews his code without rewriting it unless asked.

## Performance
- Target modern laptops and phones with a recent browser. Keep the first page load fast.
- Use a fixed set of prepared images and answers. Never generate images live.

## Privacy (users are middle schoolers, some under 13)
- Collect as little as possible from students. No student email, last name, birthday, or school.
  Personal data: the parent's email (sign-in and consent) and an optional, encrypted student
  first name (see Accounts). Never put the first name in logs, URLs, or the browser-readable
  `children` table. Children sign in with a
  chosen username + 4-digit PIN; the PIN is never stored. Usernames (decided 2026-12-06): 3-16
  letters/numbers/_, case-insensitive unique (`username_lower`), can't contain the first name,
  small blocked-words list (`cleanUsername`). DB column is still `children.nickname`.
- Any change to what is collected must update `core/accounts/notice.ts` and bump
  `CONSENT_NOTICE_VERSION`, and be reviewed by the team's adult advisor.
- Never send anything a student typed, or any student name, to an LLM API.
- Avoid free-text inputs; kids will type personal info into them.

## Libraries
- Approved: next, react, tailwindcss, vitest, @supabase/supabase-js. TensorFlow.js when that
  stage starts.
- **Ask before adding any other library or service.** (zod: not for now.)
