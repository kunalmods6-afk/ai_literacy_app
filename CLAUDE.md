@AGENTS.md

# AI Explorers: rules for every session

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
- **Not yet (don't build unless asked):** pre/post quizzes, misconception engine,
  any accounts, Supabase, LLM calls, hosting/Vercel, AI_USAGE.md.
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
- Collect no personal data. No email, no password, no real names.
- Never send anything a student typed, or any student name, to an LLM API.
- Avoid free-text inputs; kids will type personal info into them.

## Libraries
- Approved: next, react, tailwindcss, vitest. TensorFlow.js and Supabase libraries when those
  stages start.
- **Ask before adding any other library or service.** (zod: not for now.)
