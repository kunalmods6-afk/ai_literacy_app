// Module 6: Data, the Fuel of AI. Content only; see core/course/types.ts for the shapes.

import { check, round, step } from "../author";
import type { BuildActivity, CourseModuleDef } from "../types";

/** "Use it or skip it" slot for the feature-picking activity in Lesson 6.3. */
function feature(id: string, emoji: string, label: string, useful: boolean, note: string): BuildActivity["slots"][number] {
  return {
    id,
    label: `${emoji} ${label}`,
    options: [
      { id: "use", emoji: "✅", text: "Use it", points: useful ? 2 : 0, note },
      { id: "skip", emoji: "⏭️", text: "Skip it", points: useful ? 0 : 2, note },
    ],
  };
}

export const MODULE_6: CourseModuleDef = {
  number: 6,
  title: "Data, the Fuel of AI",
  icon: "⛽",
  question: "What makes data good enough to learn from?",
  summary: "Kinds of data, labels, features, messy data, and why better data beats more data.",
  lessons: [
    {
      id: "6.1",
      number: 1,
      title: "What Counts as Data?",
      icon: "🗃️",
      summary: "Sort everyday things into the kinds of data AI learns from.",
      goals: ["recognize numbers, words, pictures, sounds, and actions as data"],
      steps: [
        step(
          "data",
          "📦",
          "Data is recorded information",
          [
            "Data is any information that's been recorded so a computer can use it. Not just numbers: words, pictures, sounds, and even your taps and clicks.",
            "AI learns by finding patterns in data. No data, no learning.",
          ],
          check(
            "Which of these is data?",
            "Data is any recorded information.",
            ["All of them: a photo, a voice message, and high scores", "Right. Pictures, sounds, and numbers are all data."],
            ["Only the high scores, because data has to be numbers", "Numbers are data, but so are photos and recordings."],
            ["None of them, because data only comes from scientists", "Anything recorded for a computer to use is data."],
          ),
        ),
        step(
          "actions",
          "👆",
          "Your actions are data too",
          [
            "When you like a video, skip a song, or pause on a picture, apps record it. These actions are some of the most valuable data for AI, because they show what people want.",
          ],
          check(
            "You watch a video twice. Why might an app record that?",
            "What does watching twice say about you?",
            ["It shows you liked it, so it can suggest similar ones", "Right. Actions are data about your interests."],
            ["It doesn't: apps never record anything you do in them", "Apps record lots of what you do."],
          ),
        ),
      ],
      activityTitle: "Sort the data",
      activity: {
        kind: "sort",
        prompt: "What kind of data is each one?",
        bins: [
          { id: "text", label: "Words", emoji: "🔤" },
          { id: "media", label: "Pictures or sounds", emoji: "🖼️" },
          { id: "actions", label: "Numbers or actions", emoji: "🔢" },
        ],
        items: [
          { id: "review", emoji: "⭐", text: "A written review of a movie", bin: "text", why: "It's written words." },
          { id: "selfie", emoji: "📷", text: "A photo of a sunset", bin: "media", why: "Photos are pictures, stored as pixel numbers." },
          { id: "steps", emoji: "👟", text: "Steps counted by a fitness watch", bin: "actions", why: "It's a number recorded each day." },
          { id: "song", emoji: "🎵", text: "A recording of a bird singing", bin: "media", why: "It's a sound." },
          { id: "skip", emoji: "⏭️", text: "Which songs you skipped", bin: "actions", why: "Skips are actions an app records." },
          { id: "text", emoji: "💬", text: "A text message", bin: "text", why: "It's words." },
          { id: "temp", emoji: "🌡️", text: "Temperatures recorded every hour", bin: "actions", why: "They're measurements, recorded as numbers." },
        ],
      },
      takeaways: [
        "Data is recorded information: words, pictures, sounds, numbers, and actions.",
        "AI learns by finding patterns in data.",
        "What you tap, skip, and watch is data too.",
      ],
    },
    {
      id: "6.2",
      number: 2,
      title: "Labels: Teaching With Answers",
      icon: "🏷️",
      summary: "See how labels teach a model, and what wrong labels do.",
      goals: ["explain how labels teach a model", "predict what wrong labels do to a model"],
      steps: [
        step(
          "labels",
          "🏷️",
          "Examples with answers",
          [
            "To teach an AI to tell apples from oranges, you give it lots of pictures with the right answer attached: \"apple\", \"orange\". These answers are called labels.",
            "Often, people do the labeling by hand. It's a lot of work, and it really matters.",
          ],
          check(
            "What is a label?",
            "Think: the example plus…",
            ["The right answer attached to an example", "Right. Labels are how the AI knows what each example is."],
            ["A sticker on the side of a computer", "In AI, a label is the answer attached to an example."],
            ["The name that people give to the AI", "Labels describe the training examples."],
          ),
        ),
        step(
          "wrong",
          "❌",
          "Garbage in, garbage out",
          [
            "If some labels are wrong, the AI learns the wrong thing. If lots of green apples were labeled \"lime\", the AI will call green apples limes.",
            "People say: garbage in, garbage out. An AI can only be as good as its data.",
          ],
          check(
            "Many pictures of wolves were mislabeled as \"dog\". What will the AI do?",
            "It learns whatever the labels say.",
            ["Call some wolves dogs", "Right. It learned from wrong answers."],
            ["Fix the labels itself", "It can't know the labels are wrong. It trusts them."],
            ["Nothing changes", "Wrong labels teach wrong lessons."],
          ),
        ),
      ],
      activityTitle: "Label detective",
      activity: {
        kind: "predict",
        prompt: "A fruit-sorting AI is trained on labeled pictures. Predict what happens.",
        rounds: [
          round(
            "good",
            "🍎",
            "1,000 apple pictures and 1,000 orange pictures, all labeled correctly.",
            check(
              "How will it do on new apples and oranges?",
              "Good labels, lots of examples.",
              ["Very well, like it was trained", "Right. Lots of correct examples is the recipe for a good model."],
              ["Badly, because they're new", "With good labels and plenty of examples, it should do well."],
            ),
          ),
          round(
            "swap",
            "🔄",
            "A labeler got tired and labeled 300 apples as \"orange\".",
            check(
              "What happens?",
              "The model trusts every label.",
              ["It gets confused and mixes some up", "Right. Bad labels teach bad lessons."],
              ["It figures out which labels were wrong", "It has no way to know. It trusts the labels."],
            ),
          ),
          round(
            "missing",
            "🍐",
            "There are no pear pictures at all. Then someone shows it a pear.",
            check(
              "What does it say?",
              "It only knows two answers.",
              ["\"Apple\" or \"orange\", its only two answers", "Right. A model can only choose from what it was taught."],
              ["\"Pear\", because that's what is in the photo", "It never learned the word pear."],
              ["\"I don't know\", because it never saw a pear", "Many simple models always pick one of their answers, even when none fit."],
            ),
          ),
          round(
            "fix",
            "🛠️",
            "You find the 300 wrong labels.",
            check(
              "What's the best fix?",
              "Where did the problem start?",
              ["Correct the labels and train it again", "Yes. Fixing the data fixes the lesson."],
              ["Tell the AI to try harder next time", "The AI isn't lazy; it learned from bad data."],
            ),
          ),
        ],
      },
      takeaways: [
        "Labels are the right answers attached to training examples.",
        "Wrong labels teach the AI wrong lessons: garbage in, garbage out.",
        "A model can only pick from the answers it was taught.",
      ],
    },
    {
      id: "6.3",
      number: 3,
      title: "Features: What the AI Pays Attention To",
      icon: "🔬",
      summary: "Pick the features that really help predict if fruit is ripe.",
      goals: ["choose useful features to help a model predict something"],
      steps: [
        step(
          "features",
          "📏",
          "Features are clues",
          [
            "A feature is one piece of information about an example, like a fruit's color, weight, or softness. The AI uses features as clues.",
            "Good features are connected to the answer. Bad features are random or unrelated, and can confuse the model.",
          ],
          check(
            "You want to predict if a banana is ripe. Which feature is most useful?",
            "What changes when a banana ripens?",
            ["Its color", "Right. Bananas go from green to yellow to spotty as they ripen."],
            ["The store's name", "The store doesn't tell you about ripeness."],
            ["What day of the week it was bought", "The day doesn't relate to ripeness."],
          ),
        ),
        step(
          "unfair",
          "⚠️",
          "Some features shouldn't be used",
          [
            "When an AI makes decisions about people, some features can be unfair to use even if they seem to help, like someone's gender or neighborhood for deciding who gets a job.",
            "Choosing features is a choice people make, and they're responsible for it.",
          ],
          check(
            "An AI picks students for a math contest. Which feature would be unfair?",
            "Which one has nothing to do with math skill?",
            ["The neighborhood the student lives in", "Right. Where you live has nothing to do with math skill."],
            ["Scores on last month's math practice", "That's directly related to the contest."],
          ),
        ),
      ],
      activityTitle: "Pick the features",
      activity: {
        kind: "build",
        prompt: "You're building an AI to predict if an avocado is ripe. For each feature, decide: use it or skip it?",
        title: "Avocado ripeness predictor",
        slots: [
          feature("soft", "🤏", "How soft it feels when gently pressed", true, "Softness is one of the best signs of ripeness."),
          feature("color", "🟢", "Skin color (green to dark)", true, "Many avocados darken as they ripen. A good clue."),
          feature("sticker", "🏷️", "The brand on the sticker", false, "The brand doesn't tell you if this avocado is ripe."),
          feature("price", "💲", "The price", false, "Price doesn't change as an avocado ripens."),
          feature("days", "📅", "Days since it was picked", true, "Avocados ripen over days after picking. Useful!"),
          feature("shopper", "🧑", "The shopper's name", false, "Totally unrelated, and it's personal data you don't need."),
        ],
      },
      takeaways: [
        "Features are the clues an AI uses to make a prediction.",
        "Good features are connected to the answer; random ones confuse the model.",
        "Some features are unfair to use for decisions about people.",
      ],
    },
    {
      id: "6.4",
      number: 4,
      title: "Messy Data",
      icon: "🧹",
      summary: "Find the problems hiding in data tables.",
      goals: ["find duplicates, gaps, and typos in data"],
      steps: [
        step(
          "messy",
          "🧹",
          "Real data is messy",
          [
            "Real-world data has mistakes: typos, missing values, copies of the same thing, and numbers that make no sense (like a person who's 250 years old).",
            "Data scientists spend a lot of their time cleaning data before training any AI.",
          ],
          check(
            "A table says a student is 250 years old. What kind of problem is that?",
            "Is that possible?",
            ["An impossible value, probably a typo", "Right. Values that can't be real should be checked and fixed."],
            ["A very old student who came back to school", "Nobody is 250 years old. It's a data error."],
            ["Nothing is wrong, since it's a number", "Impossible values will confuse a model."],
          ),
        ),
        step(
          "dupes",
          "👯",
          "Duplicates and gaps",
          [
            "If the same example appears many times, the AI thinks it's more common than it is. If values are missing, the AI might learn from blanks.",
          ],
          check(
            "One cat photo was accidentally copied 500 times in the training data. What might happen?",
            "How often does the AI \"see\" that cat?",
            ["The AI focuses too much on that one cat", "Right. Duplicates make one example count way too much."],
            ["Nothing, because extra copies never matter", "Copies make one example seem more important than it is."],
          ),
        ),
      ],
      activityTitle: "Clean the data",
      activity: {
        kind: "spot",
        prompt: "Each set of data rows has one problem. Tap it.",
        rounds: [
          {
            id: "age",
            emoji: "🎂",
            title: "Students' ages",
            parts: [{ text: "Maya, 12" }, { text: "Leo, 13" }, { text: "Sam, 113", wrong: true }, { text: "Ava, 11" }],
            explain: "A middle schooler can't be 113. Probably a typo for 13. Impossible values need fixing.",
          },
          {
            id: "dupe",
            emoji: "👯",
            title: "Pet survey answers",
            parts: [{ text: "Answer 1: dog" }, { text: "Answer 2: cat" }, { text: "Answer 3: cat (same person as Answer 2, sent twice)", wrong: true }, { text: "Answer 4: fish" }],
            explain: "The same answer counted twice makes cats look more popular than they are.",
          },
          {
            id: "blank",
            emoji: "🕳️",
            title: "Daily temperatures (°F)",
            parts: [{ text: "Monday: 68" }, { text: "Tuesday: 71" }, { text: "Wednesday: (blank)", wrong: true }, { text: "Thursday: 70" }],
            explain: "A missing value. You could find the real reading or leave that day out, but don't let a blank sneak in as 0.",
          },
          {
            id: "units",
            emoji: "📏",
            title: "Heights of 7th graders",
            parts: [{ text: "60 inches" }, { text: "62 inches" }, { text: "155 centimeters", wrong: true }, { text: "58 inches" }],
            explain: "Mixed units! 155 cm is about 61 inches, but a model would read \"155\" as a giant. Use the same units for everything.",
          },
        ],
      },
      takeaways: [
        "Real data has typos, gaps, duplicates, and mixed units.",
        "Messy data teaches AI wrong patterns.",
        "Cleaning data is a big part of building any AI.",
      ],
    },
    {
      id: "6.5",
      number: 5,
      title: "More Data or Better Data?",
      icon: "⚖️",
      summary: "Predict whether more data or more varied data fixes a model.",
      goals: ["predict whether more data or more varied data will fix a model's mistakes"],
      steps: [
        step(
          "variety",
          "🌈",
          "Variety matters",
          [
            "More data usually helps, but only if it's the right data. A million photos of dogs on grass won't teach an AI to find dogs on a beach.",
            "Good training data covers the situations the AI will really face: different places, lighting, people, and angles.",
          ],
          check(
            "A face-unlock AI works badly in dim light. What data would help most?",
            "What's missing from its training?",
            ["More training photos taken in dim light", "Right. Add examples of the situation it's failing on."],
            ["More training photos taken in bright light", "It already has plenty of those."],
            ["Fewer training photos of any kind overall", "It needs more of the right kind, not fewer."],
          ),
        ),
        step(
          "represent",
          "👥",
          "Representing everyone",
          [
            "If an AI will be used by everyone, its data should include everyone. When some groups are missing, the AI usually works worse for them.",
          ],
          check(
            "A speech AI was trained only on adults from one city. Who will it work worst for?",
            "Who's missing from the data?",
            ["Kids, and people with other accents", "Right. Missing groups get more mistakes."],
            ["Adults who live in that same city", "It should work best for them."],
          ),
        ),
      ],
      activityTitle: "Which data fixes it?",
      activity: {
        kind: "predict",
        prompt: "Each AI has a problem. Predict which new data would help more.",
        rounds: [
          round(
            "snow",
            "❄️",
            "A self-driving car's camera AI works great in sunny places but badly in snow.",
            check(
              "Which data helps more?",
              "What's it failing on?",
              ["10,000 driving videos in snow", "Right. It needs examples of the situation it's struggling with."],
              ["1,000,000 more sunny driving videos", "More of what it already knows won't teach it about snow."],
            ),
          ),
          round(
            "plants",
            "🌿",
            "A plant-identifier app was trained only on plants from one country. Kids in other countries say it's often wrong.",
            check(
              "Which data helps more?",
              "Which plants is it missing?",
              ["Photos of plants from many countries", "Yes. Variety is what's missing."],
              ["Twice as many photos from the same country", "Those plants are already covered."],
            ),
          ),
          round(
            "handwriting",
            "✍️",
            "A handwriting reader was trained on adults' neat handwriting. It struggles with kids' writing.",
            check(
              "Which data helps more?",
              "Whose handwriting is missing?",
              ["Samples of kids' handwriting", "Right. Add the examples that are missing."],
              ["More neat adult handwriting", "That doesn't teach it what kids' writing looks like."],
            ),
          ),
          round(
            "enough",
            "📈",
            "A model was trained on only 20 examples, all different and well labeled. It makes lots of mistakes.",
            check(
              "Which helps more?",
              "Is 20 a lot?",
              ["More examples of all kinds", "Right. Here the problem is just too little data."],
              ["Removing some of the 20", "Fewer examples would make it worse."],
            ),
          ),
        ],
      },
      takeaways: [
        "More data helps only if it's the right data.",
        "Training data should cover the situations and people the AI will face.",
        "When an AI fails on a group or situation, add data for that group or situation.",
      ],
    },
  ],
};
