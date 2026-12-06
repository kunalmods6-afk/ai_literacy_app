# AI Explorers: curriculum map

**Draft for the team.** Have a teacher check this before quoting it in the App Challenge write-up.
Every standard code below is marked **verify**: confirm it against your state's list first.

The goals, Big Ideas and standards also live in code, in `core/curriculum/goals.ts`, and a test
(`goals.test.ts`) checks that every goal points to a quick check or activity that really exists.
**If you change a goal, change it there and here.**

- **Audience:** middle schoolers (ages 11–14), working on their own. No teacher accounts.
- **Length:** 4 lessons, each about 5–10 minutes.
- **Design approach:** backward design. First the goals, then the evidence that shows a student
  reached them, then the activities.

---

## 1. Learning goals and evidence

"Check" means a lesson quick check. "Challenge" means the optional bonus question. "Activity" means
the hands-on game at the end of the lesson. Only activity scores are saved; checks and challenges
aren't recorded.

### Lesson 1: What is AI?
| Students can… | Bloom's | Evidence |
|---|---|---|
| explain that AI learns patterns from examples instead of only following rules | Understand | Checks: meet-ai, rules-vs-learning |
| sort everyday tech into AI or not AI, and say why | Analyze | Activity: AI or not AI? card sort |
| predict how one-sided data leads to unfair mistakes | Apply | Check: data · Challenge: data (App A vs App B) |
| explain why AI's answers are guesses that should be checked | Understand | Checks: guesses, not-magic |

### Lesson 2: AI in the Real World
| Students can… | Bloom's | Evidence |
|---|---|---|
| identify how familiar apps use AI and what data they learn from | Remember | Check: apps-you-use · Activity: company matching game |
| explain why companies use AI and why it still makes mistakes | Understand | Check: why-companies |
| judge the risks of using AI to make decisions about people | Evaluate | Challenge: why-companies (essay-copying AI) · Check: studying |
| design an AI helper for a school problem: its job, its data, and what could go wrong | Create | Activity: Design your AI helper |

### Lesson 3: Pros vs Cons
| Students can… | Bloom's | Evidence |
|---|---|---|
| describe the kinds of jobs AI does well | Understand | Check: good-at |
| explain four limits of AI: mistakes, bias, privacy, and leaning on it too much | Understand | Checks: can-be-wrong, can-be-biased, privacy, over-relying |
| figure out which group a biased AI will treat unfairly | Analyze | Challenge: can-be-biased (voice assistant) |
| decide if AI should do a job alone, with a human checking, or not at all, and give a reason | Evaluate | Activity: Should AI do this? |

### Lesson 4: Coding vs AI
| Students can… | Bloom's | Evidence |
|---|---|---|
| compare writing rules with training on examples | Understand | Checks: two-ways, rules-break |
| test a rule on real examples and find where it breaks | Analyze | Activity: Be the programmer |
| tell when a model memorized its examples instead of learning | Analyze | Check: training · Challenge: training (100% vs 55%) |
| choose better training data to fix a model's mistakes | Apply | Check: more-examples |

---

## 2. Framework alignment

### AI4K12 Five Big Ideas ([ai4k12.org](https://ai4k12.org/))
| Lesson | Perception | Representation & Reasoning | Learning | Natural Interaction | Societal Impact |
|---|:-:|:-:|:-:|:-:|:-:|
| 1. What is AI? | ● | | ● | | ● |
| 2. AI in the Real World | | | ● | ● | ● |
| 3. Pros vs Cons | | | | ● | ● |
| 4. Coding vs AI | | ● | ● | | |

AI4K12's grade 6–8 progression charts are still open for public comment, so check the
[current charts](https://ai4k12.org/gradeband-progression-charts/) before citing specific concepts.

### CSTA K-12 Computer Science Standards (2017), level 2 — **verify**
| Code | Standard | Lessons |
|---|---|---|
| 2-IC-20 | Compare tradeoffs associated with computing technologies that affect people's everyday activities and career options. | 2, 3 |
| 2-IC-21 | Discuss issues of bias and accessibility in the design of existing technologies. | 1, 3 |
| 2-IC-23 | Describe tradeoffs between allowing information to be public and keeping information private and secure. | 2, 3 |
| 2-DA-09 | Refine computational models based on the data they have generated. | 4 (fully once the model-training part is built) |

Wording comes from public state copies of the CSTA standards
([Washington OSPI](https://ospi.k12.wa.us/sites/default/files/2026-06/k-12-wa-cs-standards-2018-impacts-computing-1.pdf),
[Iowa](https://educate.iowa.gov/media/5191/download)). Check the official list at
[csteachers.org](https://csteachers.org/k12standards/standards/). Sources disagree on the grade band
for level 2 (6–8 vs 6–12), and on where 2-DA-09 sits.

---

## 3. Bloom's taxonomy map

| Lesson | Remember | Understand | Apply | Analyze | Evaluate | Create |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| 1. What is AI? | | ●● | ● | ● | | |
| 2. AI in the Real World | ● | ● | | | ● | ● |
| 3. Pros vs Cons | | ●● | | ● | ● | |
| 4. Coding vs AI | | ● | ● | ●● | | |

**What this shows:**
- **Every lesson reaches at least "apply."** A test enforces this.
- **Understand is the most common level.** That fits short lessons, because most quick checks
  ask students to explain an idea.
- **Gaps:**
  - **Create** only happens in Lesson 2 (the AI helper designer). Lesson 4's planned
    "train a tiny model" activity would add a second Create task.
  - **Evaluate** isn't in Lessons 1 or 4. The bonus challenges add Analyze to Lessons 1, 3 and 4,
    and Evaluate to Lesson 2.
  - **Lesson 3's "Real photo or AI-made?"** (waiting on the team's images) would add more
    Evaluate practice: judging a source, not just how a picture looks.

---

## 4. Supporting different learners

All support is written ahead of time. There's no free-text input and nothing is generated live.

| Who | What's in the site |
|---|---|
| **Students who are stuck** | A **"Need a hint?"** link on every quick check (19) and on every challenge (4). Hints point to the key idea without giving the answer. Wrong answers explain *why*, then show the best answer. |
| **Most students** | Short reading, one quick check per step, then a hands-on activity. Lesson review pop-up during activities. |
| **Fast finishers** | One **bonus challenge** per lesson after the main quick check: a harder Analyze or Evaluate question. Optional, not scored, not saved. |
| **Everyone (UDL)** | Pictures and examples on most steps, big buttons, readable font and contrast, works on phones, respects "reduce motion." Students can redo any lesson. |

**Ideas for later (not built):** read-aloud audio for each step, a picture glossary of key words
(data, model, bias), and Spanish versions. Each would need a team decision first.

---

## 5. What the site can't show yet

- **Quick checks aren't recorded**, so the site can't tell how well a student did on the goals
  that rely only on checks. Activity scores are saved in the browser.
- **The AI Basics quiz** (`/quiz/ai-basics`, content in `core/quiz/aiBasicsQuiz.ts`) is the
  end-of-module check: 12 new scenarios, 3 per lesson, each tied to a goal above. It saves the
  best score in the browser and suggests which lessons to review. It's only given *after* the
  lessons, so it shows what students know, not how much they learned. Giving it before as well
  (pre/post) would show learning gains, and CLAUDE.md lists that as a later-stage decision.
- **Lesson 4's model training** and **Lesson 3's real-or-AI photos** are waiting on team decisions.
  Both are listed above as evidence gaps.
