# Alzara: full course plan (30 modules, 149 lessons)

**Status (2026-12-23): all 30 modules are built as a first draft** (content in `core/course/modules/m02.ts`–`m30.ts`, pages at `/course/N/L`). None of it has had a team or advisor review yet, and a few lessons differ from this plan (for example 4.1 uses text cards and 7.5 uses a step-through instead of real training, while images and the TensorFlow.js decision are pending). This plan grows the 5-module draft in
`docs/course-plan.md` into a full course. Modules 2–5 keep every lesson from that draft and add
one each. Pick, cut, and reorder before anyone writes code. Have the team's adult advisor review it,
especially the units on safety, privacy, and wellbeing (Units 4 and 6).

Every lesson follows the CLAUDE.md rules: **no LLM calls, no free-text inputs, no webcam or
microphone, no real people's faces, and every answer and piece of feedback written ahead of time.**
Lessons that need prepared images are marked 🖼️.

- **Audience:** ages 11–14, working on their own. Each lesson takes about 5–10 minutes, so the whole
  course is about 15–20 hours, roughly a semester elective at 2–3 lessons a week.
- **Every lesson** has the same shape as Module 1: short "learn + quick check" steps (`LessonStep`
  in `core/lesson/types.ts`), with hints and an optional bonus challenge, then one hands-on activity.
- **Every module** ends with a 12-question quiz like `core/quiz/aiBasicsQuiz.ts` (3 per lesson for
  4-lesson modules, otherwise 2–3 per lesson).
- **The course spirals.** Big ideas like bias, privacy, and "check the AI" come back in later units
  in more depth, each time pointing back to where students first met them.

---

## How to build 149 lessons without 149 custom games

Module 1 has a separate custom game for each lesson. That doesn't scale. Almost every activity
below fits one of **8 reusable activity engines**. Each engine is built once: logic in `core/`
with tests, a screen in `components/`. After that, a new lesson is mostly a content file.

| Engine | What students do | Already exists as |
|---|---|---|
| **SORT** | Put cards into 2–4 bins, get feedback per card | AI or not AI? (Lesson 1), Should AI do this? (Lesson 3) |
| **MATCH** | Pair items from two columns | Company matching game (Lesson 2) |
| **PREDICT** | Guess what will happen, then see the prepared result | (new) |
| **SPOT** | Tap the wrong word, sentence, or part of a picture | (new) |
| **SCENARIO** | A short story with choices and written-ahead outcomes | (new) |
| **BUILD** | Pick options from menus or tiles, get a "report card" | Design your AI helper (Lesson 2) |
| **SIM** | A small simulator with sliders or a grid. Rules-based, in `core/`, tested | Be the programmer (Lesson 4) |
| **TRAIN** | Train a tiny TensorFlow.js model in the browser | (planned for Lesson 4) |

**Suggested build order:** PREDICT, SPOT, and SCENARIO first. Together with the existing SORT,
MATCH, and BUILD, they cover about 80% of the lessons below.

---

## Course at a glance

| Unit | Modules | Big question |
|---|---|---|
| **1. Foundations** | 1–5 | What is AI, how do I use it, and what's my part? *(team draft)* |
| **2. How Machines Learn** | 6–10 | How does a computer actually learn from data? |
| **3. Inside the Machine** | 11–15 | What's going on inside neural networks, chatbots, image makers, planners, and robots? |
| **4. AI and Society** | 16–20 | Who is helped, who is harmed, and who makes the rules? |
| **5. AI All Around You** | 21–25 | How is AI changing school, health, games, science, and access? |
| **6. Smart, Safe, and Ready** | 26–30 | How do I use AI well, stay safe, and build something good? |

Unit 1 works as a stand-alone short course (it covers all five AI4K12 Big Ideas). Units 2–6 go deeper.

---

# Unit 1: Foundations

## Module 1: AI Basics *(built)*
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 1.1 | What is AI? | explain that AI learns patterns from examples *(Understand)* | SORT: AI or not AI? |
| 1.2 | AI in the Real World | identify how apps use AI and design an AI helper *(Create)* | MATCH + BUILD |
| 1.3 | Pros vs Cons | decide when AI needs a human checking *(Evaluate)* | SORT: Should AI do this? |
| 1.4 | Coding vs AI | compare writing rules with training on examples *(Analyze)* | SIM: Be the programmer |

## Module 2: How AI Sees and Hears
**Essential question:** How does a computer turn pictures and sounds into something it can learn from?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 2.1 | Pictures are numbers | explain that a picture is a grid of numbers *(Understand)* | SIM: draw on an 8×8 grid and watch the numbers fill in 🖼️ |
| 2.2 | How AI spots things | predict when an unusual picture fools a model *(Apply)* | PREDICT: "Fool the AI" with prepared guesses and confidence scores 🖼️ |
| 2.3 | How AI hears | explain how speech becomes text *(Understand)* | SPOT: tap mistakes in prepared transcripts (accents, noise, a kid's voice) |
| 2.4 | How AI reads feelings in text | analyze why a word-counting model misses sarcasm *(Analyze)* | SIM: a happy/sad word counter on prepared sentences |
| 2.5 | When seeing and hearing go wrong | judge who is left out when vision or speech AI works worse for some people *(Evaluate)* | SORT: "who's affected?" |

## Module 3: How Chatbots Work
**Essential question:** How can a chatbot sound smart without understanding anything?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 3.1 | Guessing the next word | explain that chatbots write by predicting likely next words *(Understand)* | SIM: build a sentence from prepared probability bars |
| 3.2 | Where chatbots learned to talk | explain training data and why a chatbot may not know recent events *(Understand)* | PREDICT: "would the chatbot know this?" |
| 3.3 | Why chatbots make things up | identify a made-up fact and choose how to check it *(Analyze)* | SPOT: find the invented sentence |
| 3.4 | Asking good questions | compare how wording changes an answer *(Analyze)* | BUILD: a prompt from tiles, each combination shows a prepared answer |
| 3.5 | Chatbots aren't people | judge what's safe to share with a chatbot *(Evaluate)* | SCENARIO: "Should you tell the chatbot?" (yes / no / talk to a trusted adult) |

## Module 4: Truth, Trust, and AI
**Essential question:** When anyone can make a fake picture or video, how do I decide what to believe?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 4.1 | AI-made pictures and videos | explain why you often can't tell by looking *(Understand)* | SORT: real or AI-made pairs (uses Lesson 3's images) 🖼️ |
| 4.2 | Check before you share | use source-checking steps: who posted it, what other sources say, where it came from *(Apply)* | SCENARIO: a prepared social feed |
| 4.3 | Why your feed looks the way it does | analyze how a recommender narrows what you see *(Analyze)* | SIM: like or skip posts and watch a "bubble" form |
| 4.4 | Fake voices, real scams | recognize a voice-clone scam and choose a safe response, like a family code word *(Apply)* | SCENARIO: "Mom" calls asking for money |
| 4.5 | Who's responsible? | map who builds, uses, and is affected by an AI system *(Analyze)* | SORT: built it / uses it / affected by it |

## Module 5: AI and Your Future
**Essential question:** How do we make AI fair and useful, and what's my part?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 5.1 | Your data trail | describe what apps collect in a day *(Understand)* | SIM: tap through an **invented** student's day |
| 5.2 | Be a fairness auditor | test an AI by changing one thing at a time *(Evaluate)* | SIM: a prepared club recommender |
| 5.3 | AI and jobs | sort job tasks into "AI helps," "human needed," or "both" *(Analyze)* | SORT: job cards |
| 5.4 | Skills that stay human | identify skills AI struggles with, like care, judgment, and teamwork *(Understand)* | MATCH: skill to situation |
| 5.5 | Mini capstone: design a responsible AI | design an AI with data, safeguards, and a human check *(Create)* | BUILD: responsibility report card |

---

# Unit 2: How Machines Learn

## Module 6: Data, the Fuel of AI
**Essential question:** What makes data good enough to learn from?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 6.1 | What counts as data? | recognize numbers, words, pictures, sounds, and clicks as data *(Remember)* | SORT: data or not data? |
| 6.2 | Labels: teaching with answers | explain how labels teach a model and what one wrong label does *(Understand)* | SIM: label fruit cards, then see a mislabel spread into mistakes |
| 6.3 | Features: what the AI pays attention to | choose useful features to predict something *(Apply)* | BUILD: pick features to predict "is this fruit ripe?" |
| 6.4 | Messy data | find duplicates, gaps, and typos in a data table *(Analyze)* | SPOT: tap the problems in a prepared table |
| 6.5 | More data or better data? | predict whether more data or more *varied* data fixes a model *(Evaluate)* | PREDICT: two training sets, prepared results |

## Module 7: Training and Testing
**Essential question:** How do we know if a model actually learned?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 7.1 | Practice vs the real test | explain why you test on examples the model has never seen *(Understand)* | SIM: split cards into training and test sets |
| 7.2 | Memorizing vs learning | spot overfitting from training and test scores *(Analyze)* | PREDICT: score pairs like 100% vs 55% (builds on 1.4) |
| 7.3 | Two kinds of mistakes | tell false alarms from misses, and why one can be worse *(Analyze)* | SIM: a spam filter's 2×2 result grid |
| 7.4 | How sure is it? | explain confidence scores and thresholds *(Apply)* | SIM: a threshold slider changes what gets flagged |
| 7.5 | Train your own tiny model | train, test, and improve a small model *(Create)* | TRAIN: waits on the Lesson 4 training-data decision |

## Module 8: Sorting Machines (Classification)
**Essential question:** How does a computer decide which group something belongs in?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 8.1 | Twenty questions | explain how a decision tree asks yes/no questions *(Understand)* | SCENARIO: play "guess the animal" with a tree |
| 8.2 | Build a decision tree | arrange questions to sort a set of animals *(Create)* | BUILD: choose questions in order, then test the tree |
| 8.3 | Good questions split well | compare which question sorts best *(Analyze)* | SIM: try different first questions and see the groups |
| 8.4 | You're like your neighbors | explain nearest-neighbor voting *(Understand)* | SIM: place a new dot on a grid, its nearest dots vote |
| 8.5 | When sorting people is risky | judge when putting people into groups causes harm *(Evaluate)* | SCENARIO: an app sorts students into "reading levels" |

## Module 9: Finding Patterns on Its Own
**Essential question:** Can a computer find patterns nobody labeled?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 9.1 | Learning without labels | explain the difference between labeled and unlabeled learning *(Understand)* | SORT: group cards however you like, then compare with prepared groupings |
| 9.2 | Clusters | describe how clustering groups similar things *(Understand)* | SIM: step through clustering dots on a grid |
| 9.3 | The odd one out | explain how AI spots unusual activity, like bank fraud *(Apply)* | PREDICT: which transaction gets flagged? |
| 9.4 | Patterns that aren't real | tell correlation from cause (ice cream sales and sunburns) *(Analyze)* | SORT: "one causes the other" or "something else explains both" |
| 9.5 | Putting people in boxes | judge when grouping shoppers or players unfairly labels people *(Evaluate)* | SCENARIO |

## Module 10: Learning by Trial and Error
**Essential question:** How can an AI learn from rewards instead of answers?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 10.1 | Rewards and penalties | explain reinforcement learning with points *(Understand)* | SIM: set reward points for a robot in a maze and watch it learn |
| 10.2 | Explore or stick with it? | explain why a learner must sometimes try new things *(Apply)* | SIM: pick between three fishing spots over many days |
| 10.3 | Loopholes | predict how an AI might "win" the wrong way (a racing-game AI that circled to collect points instead of finishing) *(Analyze)* | PREDICT |
| 10.4 | AI that learned to play games | match famous game-playing AIs to how they learned (Deep Blue 1997, AlphaGo 2016) *(Remember)* | MATCH |
| 10.5 | Learning from thumbs up | explain how people's ratings help shape chatbot answers *(Understand)* | SIM: rate prepared answers and see which style "wins" |

---

# Unit 3: Inside the Machine

## Module 11: Neural Networks Unplugged
**Essential question:** What is a neural network, really?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 11.1 | One artificial neuron | explain inputs, weights, and a decision *(Understand)* | SIM: a neuron decides "go to the park?" from sunny / homework done / friends free |
| 11.2 | Adjusting the weights | change weights to fix wrong answers *(Apply)* | SIM: nudge sliders until the neuron agrees with the examples |
| 11.3 | Layers | describe how layers build from edges to shapes to objects *(Understand)* | MATCH: layer to what it notices 🖼️ |
| 11.4 | Learning from mistakes | explain learning as "walking downhill in fog" *(Understand)* | SIM: take steps on a prepared hill to find the lowest error |
| 11.5 | The black box | judge when an AI must explain its decisions *(Evaluate)* | SORT: "explanation needed?" for loans, songs, grades, games |

## Module 12: Inside Chatbots
**Essential question:** How does a chatbot turn your words into an answer? (Builds on Module 3.)
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 12.1 | Tokens | explain that text is chopped into pieces *(Understand)* | SIM: see prepared sentences split into tokens |
| 12.2 | Words on a map | explain that similar words sit close together *(Understand)* | SIM: a 2D word map with prepared positions |
| 12.3 | Paying attention | explain how context changes meaning ("bat" the animal vs the bat for baseball) *(Apply)* | PREDICT: which meaning does the model pick? |
| 12.4 | Safe vs surprising | explain the "temperature" setting *(Apply)* | SIM: a slider shows prepared answers from predictable to wild |
| 12.5 | Why chatbots have limits | explain context limits, knowledge cutoffs, and why chatbots can't check facts on their own *(Understand)* | SORT: "a chatbot can / can't do this alone" |

## Module 13: How AI Makes Pictures, Music, and Video
**Essential question:** How does AI make something new, and whose work did it learn from?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 13.1 | From noise to picture | describe image generation as removing noise step by step *(Understand)* | SIM: scrub through prepared frames 🖼️ |
| 13.2 | Words to pictures | compare how prompt words change an image *(Analyze)* | BUILD: prompt tiles show prepared images 🖼️ |
| 13.3 | Clues that fade | explain why "look for weird hands" stops working as tools improve *(Evaluate)* | PREDICT: old vs new tool outputs 🖼️ |
| 13.4 | AI music and voices | identify how AI music and voice tools are used *(Remember)* | MATCH |
| 13.5 | Whose art did it learn from? | weigh artists' views on permission, credit, and pay. Laws are still being decided. *(Evaluate)* | SCENARIO: perspectives from an artist, a student, and a company |

## Module 14: How AI Plans and Searches
**Essential question:** How does a computer find the best path or the best move?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 14.1 | Finding a path | explain step-by-step search through a maze *(Understand)* | SIM: watch a search spread through a grid |
| 14.2 | Best depends on what you care about | compare routes by time, distance, and tolls *(Analyze)* | BUILD: set preferences, see the prepared route |
| 14.3 | Thinking ahead | explain how a game AI looks at future moves *(Apply)* | SIM: play tic-tac-toe against a bot that can't lose (logic in `core/`, fully testable) |
| 14.4 | Ranking answers | explain how search engines rank results *(Understand)* | SORT: rank prepared results for a question |
| 14.5 | AI agents that act for you | decide what an AI agent may do alone, only after asking, or never *(Evaluate)* | SORT: allow / ask first / never |

## Module 15: Robots and Self-Driving Cars
**Essential question:** What happens when AI can move around in the real world?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 15.1 | Sense, think, act | describe the robot loop *(Understand)* | MATCH: robot part to job |
| 15.2 | How a self-driving car sees | compare cameras, radar, and lidar *(Analyze)* | MATCH: sensor to what it's good and bad at |
| 15.3 | The weird stuff | predict which unusual situations confuse a robot car *(Apply)* | PREDICT: snow, a person in a costume, a hand-drawn stop sign 🖼️ |
| 15.4 | Robots at work and home | sort robot jobs by how much a human is involved *(Analyze)* | SORT |
| 15.5 | Who's to blame? | judge responsibility when a robot makes a mistake *(Evaluate)* | SCENARIO |

---

# Unit 4: AI and Society
*Advisor review recommended for this whole unit.*

## Module 16: Bias and Fairness, Deeper
**Essential question:** Where does unfairness in AI come from, and how do we fix it? (Builds on 1.3 and 5.2.)
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 16.1 | Where bias comes from | trace bias to data, labels, design, or use *(Analyze)* | SORT: cause of each prepared problem |
| 16.2 | Different kinds of fair | compare "treat everyone the same" with "equal results" *(Evaluate)* | SCENARIO: a trade-off with no perfect answer |
| 16.3 | Real cases | connect real cases to their causes: a hiring tool that learned from mostly men's résumés (reported 2018); face-analysis tools with much higher error rates for darker-skinned women (Gender Shades, 2018) *(Analyze)* | MATCH: case to cause |
| 16.4 | Fixing bias | choose a fix: better data, a human check, or not building it *(Evaluate)* | SCENARIO |
| 16.5 | Built for everyone? | judge whether a tool works for people with disabilities, accents, or older phones *(Evaluate)* | SORT |

## Module 17: Privacy and Surveillance
**Essential question:** What do AI systems know about me, and what can I control? (Builds on 5.1.)
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 17.1 | App permissions | decide which permissions an app really needs *(Apply)* | SIM: an imaginary phone's settings |
| 17.2 | Your face as data | tell face unlock from face recognition, and the risks of each *(Analyze)* | SORT (illustrations only, no real faces) |
| 17.3 | Location and tracking | explain what location data can reveal *(Understand)* | SCENARIO: an **invented** student's week on a map |
| 17.4 | Reading the fine print | find the important parts of a privacy policy *(Analyze)* | SPOT: a short prepared policy |
| 17.5 | Your rights | match privacy rights to situations (asking for deletion; COPPA's parent consent for under-13s) *(Remember)* | MATCH |

## Module 18: AI and Creativity
**Essential question:** If AI can make art, what does it mean to be creative?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 18.1 | Can AI be creative? | compare different viewpoints. There's no single right answer. *(Evaluate)* | SORT: agree / disagree / it depends, then see how others think |
| 18.2 | AI as a creative partner | tell using AI to brainstorm from letting it do the work *(Analyze)* | SCENARIO |
| 18.3 | Who owns it? | explain that in the US, the Copyright Office has said a work needs a human author to be protected, and that the rules are still changing *(Understand)* | PREDICT |
| 18.4 | Should AI-made work be labeled? | judge when disclosure matters *(Evaluate)* | SORT: label needed? |
| 18.5 | Make it together | combine your choices with AI-made pieces and give honest credit *(Create)* | BUILD: story tiles plus a credits card |

## Module 19: AI and the Planet
**Essential question:** Does AI help or hurt the environment?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 19.1 | AI runs on electricity | explain that data centers use lots of electricity, and water for cooling *(Understand)* | PREDICT: which tasks take the most computing? |
| 19.2 | AI helping the planet | identify uses like weather forecasts, wildlife monitoring, and crop care *(Remember)* | MATCH |
| 19.3 | Worth it? | weigh the benefit of an AI use against its cost *(Evaluate)* | SORT |
| 19.4 | The right tool | choose when a simpler tool (a calculator, a search) beats a chatbot *(Apply)* | SCENARIO |
| 19.5 | Design a green AI project | plan an AI project that saves more than it costs *(Create)* | BUILD |

## Module 20: Rules for AI: Who Decides?
**Essential question:** Who should make the rules for AI?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 20.1 | Why rules? | identify harms that rules try to prevent *(Understand)* | SORT |
| 20.2 | Who makes the rules | match companies, governments, schools, and users to the rules they set *(Remember)* | MATCH |
| 20.3 | Sorting by risk | sort AI uses by risk level, like the EU AI Act's levels: banned, high, limited, minimal *(Analyze)* | SORT |
| 20.4 | AI rules at school | judge situations under a sample school AI policy *(Evaluate)* | SCENARIO |
| 20.5 | Make a class rulebook | build a set of AI rules from options and defend each one *(Create)* | BUILD |

---

# Unit 5: AI All Around You

## Module 21: AI for Learning and Schoolwork
**Essential question:** When does AI help you learn, and when does it take the learning away?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 21.1 | Helper or shortcut? | sort AI uses into "helps me learn" and "skips the learning" *(Analyze)* | SORT |
| 21.2 | Ask for hints, not answers | choose requests that keep you thinking *(Apply)* | SCENARIO |
| 21.3 | Check the homework help | find the mistake in a prepared AI explanation *(Analyze)* | SPOT: math and history examples |
| 21.4 | Being honest about AI | decide when and how to say you used AI *(Evaluate)* | SCENARIO |
| 21.5 | Your brain still matters | explain why practice builds memory and skill *(Understand)* | PREDICT: two students, two study styles |

## Module 22: AI in Health
**Essential question:** How can AI help doctors without replacing them?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 22.1 | AI reading scans | describe how AI helps doctors spot problems in X-rays and scans *(Understand)* | MATCH (illustrations) |
| 22.2 | Health data is extra private | explain why fitness and health data need care *(Understand)* | SORT: share or keep private |
| 22.3 | AI and science | explain how AI predicted protein shapes (AlphaFold; the 2024 Nobel Prize in Chemistry) *(Understand)* | PREDICT |
| 22.4 | The doctor stays in the loop | judge why a human makes the final call *(Evaluate)* | SCENARIO |
| 22.5 | Health questions and chatbots | choose safe next steps: a trusted adult, a nurse, a doctor *(Apply)* | SCENARIO |

## Module 23: AI in Games and Entertainment
**Essential question:** How does AI shape the games and shows you love?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 23.1 | Game characters | tell scripted game characters from learning ones *(Analyze)* | SORT |
| 23.2 | "Because you watched…" | explain how "people like you also liked" recommendations work *(Understand)* | SIM: a small ratings table, see the prepared suggestion |
| 23.3 | Worlds from rules | explain how games build worlds from rules plus randomness *(Understand)* | SIM: change a seed, get a new map |
| 23.4 | Designed to keep you playing | spot design tricks like streaks and endless feeds *(Analyze)* | SPOT |
| 23.5 | Design a fair game opponent | design a difficulty system that stays fun *(Create)* | BUILD |

## Module 24: AI in Science and Nature
**Essential question:** How does AI help scientists discover things?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 24.1 | Counting animals | explain how AI sorts thousands of camera-trap photos *(Understand)* | PREDICT 🖼️ |
| 24.2 | Listening to nature | match AI tools to the sounds they identify (birds, whales) *(Remember)* | MATCH |
| 24.3 | Forecasting storms | explain how AI uses past weather to make forecasts *(Understand)* | SCENARIO |
| 24.4 | Finding planets | spot the dip in starlight that can mean a planet *(Apply)* | SIM: prepared light curves |
| 24.5 | Scientist in the loop | explain why AI's discoveries still need testing *(Evaluate)* | SORT |

## Module 25: AI That Helps People
**Essential question:** How can AI make the world more accessible?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 25.1 | Describing the world | explain how image descriptions help blind and low-vision people *(Understand)* | SPOT: find the mistake in prepared descriptions 🖼️ |
| 25.2 | Talk to type, type to talk | match speech tools to who they help *(Remember)* | MATCH |
| 25.3 | Translation | explain where translation struggles (idioms, slang) *(Analyze)* | SPOT |
| 25.4 | Design with people, not just for them | judge why designers include the people they're designing for *(Evaluate)* | SCENARIO |
| 25.5 | A helper for your community | design an assistive AI idea *(Create)* | BUILD |

---

# Unit 6: Smart, Safe, and Ready
*Advisor review recommended for Modules 27 and 28.*

## Module 26: Thinking With AI
**Essential question:** How do I use AI as a tool without losing my own thinking? (Builds on 3.4 and 21.)
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 26.1 | Break it into steps | split a big task into steps before asking for help *(Apply)* | BUILD: order step tiles |
| 26.2 | Show it examples | explain how examples in a request change the answer *(Apply)* | BUILD: add example tiles, see prepared answers |
| 26.3 | Check the reasoning | find the broken step in a prepared explanation *(Analyze)* | SPOT |
| 26.4 | When not to use AI | sort tasks where AI isn't the right tool *(Evaluate)* | SORT |
| 26.5 | You, AI, or both? | predict which works best for each task *(Evaluate)* | PREDICT |

## Module 27: Staying Safe Around AI
**Essential question:** How do I spot AI-powered tricks and get help? (Builds on 4.4.)
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 27.1 | Messages that sound real | spot signs of an AI-written scam message *(Analyze)* | SPOT: prepared messages |
| 27.2 | Think before you post | explain how photos you post can be copied or edited *(Understand)* | SCENARIO: tell an adult if someone edits or shares a picture of you |
| 27.3 | Fake login pages | recognize phishing tricks *(Apply)* | SPOT: prepared screenshots that are clearly marked as practice 🖼️ |
| 27.4 | If something goes wrong | choose steps: stop, don't reply, save it, tell a trusted adult, report *(Apply)* | SCENARIO |
| 27.5 | My safety plan | build a personal plan from options *(Create)* | BUILD (nothing saved but the student's picks) |

## Module 28: AI and Your Mind
**Essential question:** How does AI affect how I feel and think?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 28.1 | Apps that learn what hooks you | explain how feeds learn what keeps you scrolling *(Understand)* | SIM: a prepared "watch time" feed |
| 28.2 | Filters and comparing | explain how AI filters change faces and why comparing hurts *(Understand)* | SORT (illustrations only) |
| 28.3 | AI friends and real friends | compare chatbot "friends" with real ones *(Evaluate)* | SCENARIO: always point to trusted adults and real friends |
| 28.4 | Leaning on AI too much | predict what happens when you stop practicing a skill *(Analyze)* | PREDICT |
| 28.5 | Healthy tech habits | build a plan for balanced tech use *(Create)* | BUILD |

## Module 29: The Future of AI
**Essential question:** Where is AI going, and how do I tell hype from reality?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 29.1 | Hype or real? | judge AI headlines *(Evaluate)* | SORT: hype / real / needs checking |
| 29.2 | A short history | order key moments: the name "AI" (1956), "AI winters," the 2012 deep-learning image breakthrough, chatbots for everyone (2022) *(Remember)* | SORT: timeline order |
| 29.3 | What AI still can't do | predict which tasks are still hard for AI *(Analyze)* | PREDICT |
| 29.4 | Careers with AI | match careers to how they use AI. Not just coders: design, health, law, art. *(Remember)* | MATCH |
| 29.5 | Big questions | compare views on how far AI should go *(Evaluate)* | SCENARIO: perspectives, no single right answer |

## Module 30: Capstone: Design an AI for Good
**Essential question:** Can I design an AI that helps people and plans for what could go wrong?
| # | Lesson | Students can… | Activity |
|---|---|---|---|
| 30.1 | Pick a problem | choose a community problem where AI might help, or might not be needed *(Evaluate)* | SORT |
| 30.2 | Plan the data | choose data to use and data **not** to collect *(Create)* | BUILD |
| 30.3 | Plan for fairness and safety | add tests, a human check, and a way to report problems *(Create)* | BUILD |
| 30.4 | Test with users | respond to prepared feedback from users *(Evaluate)* | SCENARIO |
| 30.5 | Pitch it | put together a project card and get a course certificate *(Create)* | BUILD: no names or free text on the certificate unless the account greeting rules allow it |

---

## Engine use across the course

| Engine | Lessons using it (approx.) |
|---|---|
| SORT | 31 |
| SIM | 31 |
| SCENARIO | 25 |
| BUILD | 19 |
| PREDICT | 17 |
| MATCH | 15 |
| SPOT | 11 |
| TRAIN | 1 (plus Lesson 1.4's planned model training) |

Counted from the tables above. Lesson 1.2 uses two engines, so the total is 150 for 149 lessons. Lessons needing prepared images
🖼️: 2.1, 2.2, 4.1, 11.3, 13.1–13.3, 15.3, 24.1, 25.1, 27.3.

## Decisions the team needs to make

1. **Scope for the App Challenge.** Judges usually see a short demo. A polished Unit 1 (Modules 1–5)
   probably scores better than 30 thin modules. Suggestion: finish Unit 1 for the Challenge, and
   treat Units 2–6 as the roadmap you describe in the write-up.
2. **Build the engines before the lessons.** PREDICT, SPOT, and SCENARIO first.
3. **Content review.** Every lesson needs a fact check and a reading-level check for ages 11–14
   before it goes live. Units 4 and 6 also need advisor review.
4. **Images.** Who makes the 🖼️ images, with notes on source, license, and AI tool, and no real faces?
5. **Facts that need re-checking before writing:** 10.3 (racing-game loophole), 16.3 (both cases),
   18.3 (copyright rules change often), 20.3 (EU AI Act levels), 22.3, 29.2 dates.
6. **The `/modules` page** will need units, or at least grouping, once there are more than ~5 modules.
