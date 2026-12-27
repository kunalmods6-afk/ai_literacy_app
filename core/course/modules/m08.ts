// Module 8: Sorting Machines (Classification). Content only; see core/course/types.ts for the shapes.

import { check, round, scene, step } from "../author";
import type { CourseModuleDef, LessonVisual } from "../types";

const ANIMAL_TREE: LessonVisual = {
  kind: "chips",
  items: [
    { emoji: "1️⃣", label: "Does it have feathers?", detail: "Yes → go to 2. No → go to 3." },
    { emoji: "2️⃣", label: "Can it fly?", detail: "Yes → Bird that flies (like a robin). No → Bird that can't fly (like a penguin)." },
    { emoji: "3️⃣", label: "Does it live in water?", detail: "Yes → Fish. No → go to 4." },
    { emoji: "4️⃣", label: "Does it have fur?", detail: "Yes → Mammal (like a dog). No → Reptile (like a lizard)." },
  ],
};

export const MODULE_8: CourseModuleDef = {
  number: 8,
  title: "Sorting Machines",
  icon: "🗂️",
  question: "How does a computer decide which group something belongs in?",
  summary: "Decision trees, good questions, nearest neighbors, and when sorting people is risky.",
  lessons: [
    {
      id: "8.1",
      number: 1,
      title: "Twenty Questions",
      icon: "🌳",
      summary: "Follow a decision tree to sort animals, one yes-or-no question at a time.",
      goals: ["explain how a decision tree sorts things with yes/no questions"],
      steps: [
        step(
          "tree",
          "🌳",
          "A tree of questions",
          [
            "Sorting things into groups is called classification. One simple way: a decision tree. It asks a yes-or-no question, then picks the next question based on the answer, until it reaches an answer.",
            "It's like the game Twenty Questions. Some AI systems learn their own decision trees from data.",
          ],
          check(
            "How does a decision tree reach an answer?",
            "Think of Twenty Questions.",
            ["By asking yes/no questions in order", "Right. Each answer leads to the next question."],
            ["By guessing randomly until it's right", "Each step depends on the last answer, not luck."],
            ["By asking all of its questions at once", "It asks them in order, branching each time."],
          ),
          { visual: ANIMAL_TREE },
        ),
        step(
          "learned",
          "📚",
          "Trees can be learned",
          [
            "A person can write a tree by hand. But an AI can also learn one: it looks at lots of labeled examples and figures out which questions sort them best.",
            "A nice thing about trees: you can read them and see why the AI decided something.",
          ],
          check(
            "What's one advantage of a decision tree?",
            "Can you follow its steps?",
            ["You can see the questions behind its answer", "Right. That makes it easier to check and explain."],
            ["It never makes mistakes on new examples", "Trees make mistakes too, especially with unusual examples."],
          ),
        ),
      ],
      activityTitle: "Follow the tree",
      activity: {
        kind: "predict",
        prompt: "Use this animal tree. Predict where each animal ends up.",
        rounds: [
          round("owl", "🦉", "An owl: feathers, can fly.", check("Where does the tree put it?", "Start at question 1.", ["Bird that flies", "Feathers → yes, can fly → yes."], ["Mammal with fur", "Owls have feathers, so question 1 sends it to birds."]), ANIMAL_TREE),
          round("penguin", "🐧", "A penguin: feathers, can't fly, swims a lot.", check("Where does the tree put it?", "Question 1 comes first, before any question about water.", ["Bird that can't fly", "Feathers → yes, fly → no. The water question never comes up."], ["Fish, since it swims", "The tree asks about feathers first, so penguins never reach the water question."]), ANIMAL_TREE),
          round("dolphin", "🐬", "A dolphin: no feathers, lives in water, is actually a mammal.", check("Where does the tree put it?", "Follow the questions exactly.", ["Fish", "Right: no feathers → lives in water → Fish. This tree makes a mistake on dolphins."], ["Mammal", "The tree never asks about fur for water animals, so it says fish."]), ANIMAL_TREE),
          round("snake", "🐍", "A snake: no feathers, lives on land, no fur.", check("Where does the tree put it?", "Follow questions 1, 3, then 4.", ["Reptile", "No feathers → not water → no fur → reptile."], ["Fish", "It doesn't live in water."]), ANIMAL_TREE),
          round("fix", "🛠️", "The tree called a dolphin a fish.", check("What would fix it?", "Dolphins breathe air.", ["Add a question like \"Does it breathe air?\"", "Yes. Unusual examples show where a tree needs better questions."], ["Take all of the dolphins out of the data", "Ha! Fix the tree instead."]), ANIMAL_TREE),
        ],
      },
      takeaways: [
        "A decision tree sorts things with a series of yes/no questions.",
        "AI can learn trees from labeled examples.",
        "Unusual examples, like dolphins, reveal where a tree needs better questions.",
      ],
    },
    {
      id: "8.2",
      number: 2,
      title: "Build a Decision Tree",
      icon: "🪵",
      summary: "Choose the questions for a tree that sorts recycling.",
      goals: ["arrange questions to build a decision tree that sorts examples correctly"],
      steps: [
        step(
          "good",
          "❓",
          "What makes a good question?",
          [
            "A good question in a tree is one whose answer really tells the groups apart. \"Is it made of glass?\" helps sort recycling. \"Is it my favorite?\" doesn't.",
            "Questions should be about things you can check, not opinions.",
          ],
          check(
            "Which question best helps sort recycling?",
            "Which answer depends on the material?",
            ["\"Is it made of metal?\"", "Right. Material is exactly what recycling bins sort by."],
            ["\"Is it pretty?\"", "That's an opinion, and it doesn't tell materials apart."],
            ["\"Did I buy it on Tuesday?\"", "The day doesn't relate to the material."],
          ),
        ),
        step(
          "order",
          "🔢",
          "Order matters",
          [
            "Questions that split things into big, clear groups usually go first. Then smaller questions handle the details.",
          ],
          check(
            "Why put the biggest, clearest question first?",
            "What does a big split do?",
            ["It sorts most things fast, so fewer are needed", "Right. Good first questions make trees short and accurate."],
            ["The order of the questions doesn't matter at all", "A good order makes the tree simpler."],
          ),
        ),
      ],
      activityTitle: "Recycling tree builder",
      activity: {
        kind: "build",
        prompt: "Build a tree that sorts trash into paper, plastic, metal, or glass. Choose each question.",
        title: "Your recycling decision tree",
        slots: [
          {
            id: "q1",
            label: "First question",
            options: [
              { id: "see", emoji: "🔍", text: "Can you see through it?", points: 2, note: "Great split: clear things are usually glass or plastic." },
              { id: "color", emoji: "🎨", text: "What's its favorite color?", points: 0, note: "Trash doesn't have favorites! Questions must be checkable facts." },
              { id: "heavy", emoji: "⚖️", text: "Is it heavier than a car?", points: 0, note: "Almost nothing is, so this doesn't split anything." },
            ],
          },
          {
            id: "q2",
            label: "If you can see through it: next question",
            options: [
              { id: "shatter", emoji: "💥", text: "Is it hard and breakable, not bendy?", points: 2, note: "Glass is hard and breakable; plastic usually bends." },
              { id: "brand", emoji: "🏷️", text: "What brand is it?", points: 0, note: "Brands make both glass and plastic." },
            ],
          },
          {
            id: "q3",
            label: "If you can't see through it: next question",
            options: [
              { id: "magnet", emoji: "🧲", text: "Is it shiny and cold, like a can?", points: 2, note: "Good clue for metal." },
              { id: "smell", emoji: "👃", text: "Does it smell nice?", points: 0, note: "Smell doesn't tell you the material." },
            ],
          },
          {
            id: "q4",
            label: "Not metal: last question",
            options: [
              { id: "tear", emoji: "📄", text: "Can you tear it easily?", points: 2, note: "Paper tears easily; most plastic doesn't." },
              { id: "old", emoji: "🕰️", text: "Is it old?", points: 0, note: "Age doesn't tell paper from plastic." },
            ],
          },
          {
            id: "test",
            label: "How will you check your tree works?",
            options: [
              { id: "new", emoji: "🧪", text: "Try it on new trash it hasn't seen", points: 2, note: "Testing on new examples shows if it really works." },
              { id: "trust", emoji: "😎", text: "No need, it looks right", points: 0, note: "Every tree needs testing. Odd items, like a paper cup with a plastic lining, will surprise you." },
            ],
          },
        ],
      },
      takeaways: [
        "Good tree questions are checkable facts that split groups apart.",
        "Big, clear questions go first.",
        "Test the tree on new examples to find where it breaks.",
      ],
    },
    {
      id: "8.3",
      number: 3,
      title: "Good Questions Split Well",
      icon: "✂️",
      summary: "Compare questions and pick the one that sorts best.",
      goals: ["compare which question sorts a group best"],
      steps: [
        step(
          "split",
          "🪓",
          "A good split makes pure groups",
          [
            "Imagine 10 fruits: 5 apples and 5 bananas. The question \"Is it yellow?\" puts all bananas on one side and all apples on the other. That's a perfect split.",
            "\"Is it bigger than a grape?\" puts every fruit on the same side. That question is useless.",
            "When an AI learns a tree, it tests many questions and keeps the one that makes the purest groups.",
          ],
          check(
            "What does a useless question do?",
            "Where does everything end up?",
            ["Puts everything on the same side", "Right. If nothing is separated, you learned nothing."],
            ["Puts apples and bananas on different sides", "That's a perfect split."],
          ),
        ),
        step(
          "mixed",
          "🔀",
          "Most splits are in between",
          [
            "Real questions are rarely perfect. \"Is it red?\" might catch 4 of 5 apples (one is green) and 0 bananas. Pretty good.",
          ],
          check(
            "Which split is better: Question A makes groups of [5 apples] and [5 bananas], or Question B makes [3 apples, 2 bananas] and [2 apples, 3 bananas]?",
            "Which groups are purer?",
            ["Question A", "Right. Each group is all one fruit."],
            ["Question B", "B's groups are still mixed."],
          ),
        ),
      ],
      activityTitle: "Pick the best split",
      activity: {
        kind: "predict",
        prompt: "For each group, choose the question that splits it best.",
        rounds: [
          round(
            "pets",
            "🐶",
            "6 animals: 3 dogs and 3 goldfish.",
            check(
              "Best question?",
              "Which question puts all dogs on one side?",
              ["\"Does it live in water?\"", "Perfect split: fish yes, dogs no."],
              ["\"Is it kept as a pet?\"", "All six are pets, so nothing is separated."],
              ["\"Is it cute or scary?\"", "That's an opinion, and doesn't separate them."],
            ),
          ),
          round(
            "sports",
            "⚽",
            "8 balls: 4 basketballs and 4 tennis balls.",
            check(
              "Best question?",
              "Which feature is very different?",
              ["\"Is it bigger than your hand?\"", "Basketballs are; tennis balls aren't. Clean split."],
              ["\"Is it round like a ball?\"", "They're all round."],
              ["\"Does it bounce at all?\"", "They all bounce."],
            ),
          ),
          round(
            "weather",
            "🌦️",
            "10 days: 5 rainy and 5 sunny.",
            check(
              "Best question?",
              "Which one connects to rain?",
              ["\"Were there dark clouds that morning?\"", "Strongly linked to rain, so it gives a good (if not perfect) split."],
              ["\"Was it a weekday or the weekend?\"", "Weather doesn't care what day it is."],
            ),
          ),
          round(
            "people",
            "🧑",
            "An AI is sorting job applications. One question it found: \"Does the name sound like a man's name?\" It splits the old hiring data well.",
            check(
              "Should the tree use it?",
              "Splitting well isn't the only thing that matters.",
              ["No. It only works because past hiring was unfair", "Right. A question can match old data and still be wrong to use."],
              ["Yes. It splits the data well, so it's a good question", "It copies past unfairness. Some questions should never be used about people."],
            ),
          ),
        ],
      },
      takeaways: [
        "The best question makes the purest groups.",
        "A question everyone answers the same way is useless.",
        "A question can split old data well and still be unfair to use.",
      ],
    },
    {
      id: "8.4",
      number: 4,
      title: "You're Like Your Neighbors",
      icon: "🏘️",
      summary: "Watch a new dot get sorted by its nearest neighbors.",
      goals: ["explain how nearest-neighbor voting sorts a new example"],
      steps: [
        step(
          "knn",
          "📍",
          "Look at the closest examples",
          [
            "Another way to sort: put all the examples on a map based on their features. When a new example arrives, look at the few examples closest to it. Whatever most of them are, guess that.",
            "This is called nearest neighbors. It's simple and often works surprisingly well.",
          ],
          check(
            "A new fruit is closest to 3 lemons and 2 limes. What does nearest neighbors guess?",
            "Majority vote.",
            ["Lemon", "Right. 3 votes beat 2."],
            ["Lime", "Limes only got 2 of 5 votes."],
          ),
        ),
        step(
          "features",
          "🗺️",
          "The map depends on the features",
          [
            "Where things sit on the map depends on which features you use. Size and color might put lemons and limes in different spots. Price might mix them up.",
          ],
          check(
            "Why does the choice of features matter for nearest neighbors?",
            "Features decide who's \"close\".",
            ["Features decide which examples count as close", "Right. Different features make different neighbors."],
            ["It doesn't, the neighbors are always the same", "Change the features and the map changes."],
          ),
        ),
      ],
      activityTitle: "Neighbor vote",
      activity: {
        kind: "sim",
        prompt: "This map places fruit by size (left to right) and sweetness (bottom to top). Step through how a new fruit, ❓, gets sorted.",
        sim: {
          type: "stepper",
          frames: [
            { title: "The map", text: "🍋 lemons are small and sour (bottom left). 🍊 oranges are bigger and sweeter (top right).", grid: ["⬜ ⬜ ⬜ 🍊 🍊", "⬜ ⬜ 🍊 🍊 ⬜", "⬜ ⬜ ⬜ ⬜ ⬜", "🍋 🍋 ⬜ ⬜ ⬜", "🍋 🍋 🍋 ⬜ ⬜"] },
            { title: "A new fruit arrives", text: "The ❓ fruit is medium-small and a bit sour.", grid: ["⬜ ⬜ ⬜ 🍊 🍊", "⬜ ⬜ 🍊 🍊 ⬜", "⬜ ❓ ⬜ ⬜ ⬜", "🍋 🍋 ⬜ ⬜ ⬜", "🍋 🍋 🍋 ⬜ ⬜"] },
            { title: "Find the 3 nearest", text: "The three closest fruits are marked: 🟡 2 lemons and 🟠 1 orange.", grid: ["⬜ ⬜ ⬜ 🍊 🍊", "⬜ ⬜ 🟠 🍊 ⬜", "⬜ ❓ ⬜ ⬜ ⬜", "🟡 🟡 ⬜ ⬜ ⬜", "🍋 🍋 🍋 ⬜ ⬜"] },
            { title: "Vote!", text: "2 lemons vs 1 orange. The guess: lemon.", grid: ["⬜ ⬜ ⬜ 🍊 🍊", "⬜ ⬜ 🍊 🍊 ⬜", "⬜ 🍋 ⬜ ⬜ ⬜", "🍋 🍋 ⬜ ⬜ ⬜", "🍋 🍋 🍋 ⬜ ⬜"] },
          ],
        },
        questions: [
          round("vote", "🗳️", "The 3 nearest were 2 lemons and 1 orange.", check("Why did it guess lemon?", "How do neighbors decide?", ["Lemons won the majority vote", "Right. Most of the nearest neighbors were lemons."], ["Lemons are a better fruit to guess", "It's just a vote among the nearest examples."])),
          round("far", "↗️", "A new fruit lands in the top right corner, next to the oranges.", check("What will it guess?", "Who are its neighbors?", ["Orange", "Its nearest neighbors are all oranges."], ["Lemon", "The lemons are far away in the bottom left."])),
          round("people", "👥", "A shopping app uses nearest neighbors: \"Shoppers like you bought this.\"", check("What does \"like you\" mean here?", "Think about the map.", ["Shoppers whose data is close to yours", "Right. Recommendations often come from your nearest neighbors in the data."], ["People who live next door to your family", "\"Near\" means similar data, not your street."])),
        ],
      },
      takeaways: [
        "Nearest neighbors guesses by a vote among the closest examples.",
        "Which features you use decides who counts as close.",
        "\"People like you\" recommendations often work this way.",
      ],
    },
    {
      id: "8.5",
      number: 5,
      title: "When Sorting People Is Risky",
      icon: "⚠️",
      summary: "Decide when an AI should and shouldn't put people into groups.",
      goals: ["judge when putting people into groups with AI can cause harm"],
      steps: [
        step(
          "labels",
          "🏷️",
          "Labels can stick",
          [
            "Sorting fruit is harmless. Sorting people is different: a label like \"low reader\" or \"troublemaker\" can change how people are treated, sometimes for years.",
            "People change and grow. A model built from old data might keep someone stuck in a group they've moved past.",
          ],
          check(
            "Why is sorting people riskier than sorting fruit?",
            "What happens after the label?",
            ["Labels can change how people are treated", "Right. Mistakes about people can follow them."],
            ["It isn't: people are easier to sort than fruit", "People are complicated, and mistakes hurt."],
          ),
        ),
        step(
          "safeguards",
          "🛡️",
          "Safeguards",
          [
            "If AI must help sort people, good safeguards include: a human makes the final decision, people can see why and appeal, and labels get updated often.",
          ],
          check(
            "Which is a good safeguard?",
            "How can a wrong label get fixed?",
            ["Letting people see why and ask for a review", "Right. People deserve a way to challenge decisions about them."],
            ["Keeping the AI's labels secret from the people", "Secret labels can't be fixed."],
          ),
        ),
      ],
      activityTitle: "Sorting students?",
      activity: {
        kind: "scenario",
        prompt: "A made-up school is thinking about using AI to sort students. Choose the most responsible option.",
        scenes: [
          scene("reading", "📖", "The AI suggests reading groups based on a quiz from the start of the year.", "What should the school do?", ["Use it as a start, and let teachers move students", "Right. Groups should change as students grow."], ["Keep every student in the AI's groups for the whole year", "Students improve. Fixed labels can hold them back."]),
          scene("trouble", "🚩", "A company offers an AI that predicts which students will \"cause trouble\" next year.", "What should the school do?", ["Not use it. That label can be harmful and unfair", "Right. Some predictions shouldn't be made about people at all."], ["Use it, and watch those students much more closely", "Treating kids as suspects based on a prediction can harm them and create unfairness."], ["Use it, but keep it secret from students and parents", "Secret labels are even harder to challenge."]),
          scene("clubs", "🎭", "An AI suggests clubs students might like, based on what they say they enjoy.", "Is this okay?", ["Yes, if students can still pick any club", "Right. Suggestions are fine when students stay in control."], ["No, an AI should never suggest anything to students", "Low-stakes suggestions that students control can be helpful."]),
          scene("appeal", "📝", "The AI placed a student in a math group that's too easy. The student thinks it's wrong.", "What should happen?", ["A teacher reviews it and can move the student", "Right. People need a way to appeal AI decisions."], ["The student stays, because the AI has more data", "AI makes mistakes. A human review fixes them."]),
        ],
      },
      takeaways: [
        "Sorting people is riskier than sorting things, because labels change how people are treated.",
        "Some predictions about people shouldn't be made at all.",
        "Keep humans in charge, update labels, and let people appeal.",
      ],
    },
  ],
};
