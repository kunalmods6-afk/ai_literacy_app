# AI Explorers: plan for Modules 2–5

**Draft for team discussion. Nothing here is built yet.** These are proposals: pick, cut, or
reorder before anyone writes code. Module 1 (AI Basics) is live; see `docs/curriculum-map.md`.

Planned with backward design (goals → evidence → activities). Every activity follows the
CLAUDE.md rules: **no LLM calls, no free-text inputs, no accounts, all answers and feedback
written ahead of time, and fixed images only.** Each module ends with a 12-question quiz like
the AI Basics quiz (`core/quiz/`).

---

## Course at a glance

| # | Module | Big question | Lessons | AI4K12 Big Ideas |
|---|---|---|---|---|
| 1 | **AI Basics** *(built)* | What is AI and how does it learn? | 4 | Learning, Perception, Societal Impact |
| 2 | **How AI Sees and Hears** | How does a computer turn the world into numbers? | 3 | Perception, Representation & Reasoning |
| 3 | **How Chatbots Work** | How can a program "talk" without understanding? | 4 | Natural Interaction, Learning |
| 4 | **Truth, Trust, and AI** | How do I know what's real online? | 3 | Societal Impact |
| 5 | **AI and Your Future** | How do we make AI fair, and what's my part? | 4 | Societal Impact, Learning (capstone: Create) |

**Why this order:** Module 1 gives the core idea (learning from examples). Module 2 opens the
"black box" with pictures and sound, which kids find concrete. Module 3 applies that to chatbots,
the AI they use most. Modules 4–5 move to judgment and design, the hardest Bloom's levels, once
students have the background.

All five AI4K12 Big Ideas are covered once Module 3 is done.

---

## Module 2: How AI Sees and Hears

**Essential question:** How does a computer turn pictures and sounds into something it can learn from?

### Lesson 2.1: Pictures are numbers
- **Goal:** explain that a picture is a grid of numbers (pixels) a computer can read. *(Understand)*
- **Activity: "Be the camera."** Tap squares on an 8×8 grid to draw a shape, and watch the grid of
  numbers fill in beside it. Then zoom into a prepared photo until you see the pixels.
- **Evidence:** quick checks + "which number grid is the smiley face?" matching.

### Lesson 2.2: How AI spots things
- **Goals:** describe how a model looks for features like edges and shapes *(Understand)*;
  predict when an unusual picture will fool a model *(Apply)*.
- **Activity: "Fool the AI."** Prepared photos (an upside-down banana, a dog in a costume, a blurry
  cat) with the model's guesses worked out ahead of time. Students predict which ones fool it, then
  see the real guesses and confidence scores.
- **Evidence:** predict-then-reveal score.

### Lesson 2.3: How AI hears and reads
- **Goals:** explain how speech becomes text *(Understand)*; analyze why speech and text tools
  make more mistakes for some people or some kinds of writing *(Analyze)*.
- **Activity:** read prepared speech-to-text transcripts (different accents, a noisy room, a kid's
  voice) and tap the words it got wrong. Then label short sentences happy/sad and see where a
  word-counting model gets tricked, for example by sarcasm.
- **Evidence:** "spot the error" taps + quick checks.

**Privacy note:** don't use the webcam or microphone. Recording children's faces or voices raises
COPPA issues even if it stays in the browser. Prepared photos and transcripts teach the same idea.

---

## Module 3: How Chatbots Work

**Essential question:** How can a chatbot sound smart without understanding anything?

### Lesson 3.1: Guessing the next word
- **Goal:** explain that chatbots write by predicting likely next words. *(Understand)*
- **Activity: "Be the chatbot."** Build a sentence one word at a time by picking from prepared
  probability bars ("The dog chased the… ball 62% / cat 25% / moon 1%"). Try picking unlikely
  words and see the sentence go strange.

### Lesson 3.2: Why chatbots make things up
- **Goal:** identify made-up facts ("hallucinations") in a chatbot answer, and choose how to check them. *(Analyze)*
- **Activity: "Spot the hallucination."** Prepared chatbot answers where one sentence is invented.
  Tap the sentence, then pick the best way to check it.

### Lesson 3.3: Asking good questions
- **Goal:** compare how the wording of a question changes a chatbot's answer. *(Analyze)*
- **Activity: "Prompt builder."** Build a question from tiles (what you want + details + format),
  with **no typing**. Every combination shows a prepared answer, so students can compare a vague
  question with a clear one.

### Lesson 3.4: Chatbots aren't people
- **Goals:** explain why chatbots can seem like friends but aren't *(Understand)*;
  judge what's safe to share with one *(Evaluate)*.
- **Activity:** "Should you tell the chatbot?" scenarios (yes / no / talk to a trusted adult),
  including chatbots that always agree with you, and feeling lonely.
- **Note:** connects to Module 1 Lesson 3's privacy step. Many chatbots require users to be 13+.

**Flag:** the site never connects to a real chatbot (CLAUDE.md: no LLM calls, never send what a
student typed). All "chatbot" text is written by the team.

---

## Module 4: Truth, Trust, and AI

**Essential question:** When anyone can make a fake picture or video, how do I decide what to believe?

### Lesson 4.1: AI-made pictures and videos
- **Goals:** explain why you often can't spot AI-made media just by looking *(Understand)*;
  use source-checking steps to judge a post *(Apply)*.
- **Activity:** a prepared fake social feed. For each post, pick a move: check who posted it, look
  for other trusted sources, or trace the original. This builds on Module 1 Lesson 3's
  "real or AI-made?" pairs, once the team has the images.
- **Rule:** no real people's faces (same as Lesson 3's image rules).

### Lesson 4.2: Why your feed looks the way it does
- **Goal:** analyze how a recommendation system narrows what you see. *(Analyze)*
- **Activity: "Feed simulator."** Like or skip prepared posts and watch a simple, rules-based feed
  narrow over time into a "bubble." Then try to break out of it. The feed logic lives in `core/`
  and is fully testable, so it's not real AI and runs instantly.

### Lesson 4.3: Who's responsible?
- **Goal:** map who builds, uses, and is affected by an AI system. *(Analyze)*
- **Activity:** card sort. For a few AI systems (a homework helper, a face-unlock phone, a
  hiring tool), drag each person or group to "built it," "uses it," or "affected by it." Then
  choose who should fix a problem.

---

## Module 5: AI and Your Future

**Essential question:** How do we make AI fair and useful, and what's my part?

### Lesson 5.1: Your data trail
- **Goal:** describe what data apps collect in a normal day and choose privacy settings. *(Understand → Apply)*
- **Activity:** tap through an invented student's day (alarm, maps, music, games) and see the data
  each app collects. Then pick settings for an imaginary phone. **Use the invented student's day,
  never the real student's.**

### Lesson 5.2: Be a fairness auditor
- **Goal:** test an AI for unfair results by changing one thing at a time. *(Analyze → Evaluate)*
- **Activity:** a prepared "school club recommender" with results worked out ahead of time.
  Change one detail (like which neighborhood an invented applicant lives in) and see whether the
  result changes when it shouldn't. Write up the problem by choosing from options.

### Lesson 5.3: AI and jobs
- **Goal:** sort tasks in jobs into "AI helps," "human needed," or "both." *(Analyze)*
- **Activity:** pick a job card (nurse, game designer, farmer, teacher), sort its tasks, and see
  which human skills matter most.

### Lesson 5.4: Capstone: design a responsible AI
- **Goal:** design an AI system that includes data, safeguards, and a human check, then defend the
  choices. *(Create, Evaluate)*
- **Activity:** extends Module 1's "Design your AI helper" with more choices: who could be
  harmed, how to test it for fairness, and what data **not** to collect. Students get a
  "responsibility report card" built from their picks (logic in `core/`, like `helper.ts`).

---

## Bloom's coverage across the course

| Module | Remember | Understand | Apply | Analyze | Evaluate | Create |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| 1. AI Basics | ● | ● | ● | ● | ● | ● |
| 2. Sees and Hears | | ● | ● | ● | | |
| 3. Chatbots | | ● | | ● | ● | |
| 4. Truth and Trust | | ● | ● | ● | | |
| 5. Your Future | | ● | ● | ● | ● | ● |

The course moves up the levels: Modules 1–3 build understanding, and Modules 4–5 ask for
judgment and design.

## Standards (verify)

The level 2 CSTA standards already used in Module 1 extend here: **2-IC-20** (tradeoffs: Modules
3.4, 5.3), **2-IC-21** (bias: Modules 2.3, 5.2), **2-IC-23** (public vs private: Modules 3.4, 5.1),
**2-DA-09** (refine models from data: Module 2.2). Map the rest against your state standards and
AI4K12's [grade 6–8 charts](https://ai4k12.org/gradeband-progression-charts/) before quoting them.

---

## Decisions the team needs to make

1. **Is 5 modules the right size** for the App Challenge deadline? A smaller version: Modules 1–3
   only (covers all five Big Ideas).
2. **Which module comes next.** I'd suggest **Module 3 (Chatbots)**: it's the AI students use most,
   and every activity can be built without images.
3. **Images:** Modules 2 and 4 need prepared photos, with the same notes as Lesson 3's images
   (source, license, AI tool, giveaway clue; no real people's faces). Who makes or finds them?
4. **Pre/post quizzes:** each module quiz could also be given *before* the module, to show
   learning gains. That's the strongest evidence for judges. CLAUDE.md lists pre/post quizzes
   as a later stage, so this needs a decision.
5. **Module 1's open items** still come first: the Lesson 3 real-or-AI images, and what students
   train the Lesson 4 model on.
