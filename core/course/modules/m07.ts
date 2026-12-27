// Module 7: Training and Testing. Content only; see core/course/types.ts for the shapes.
// Lesson 7.5 shows prepared training rounds for now. A real in-browser TensorFlow.js model
// can replace it once the team decides what students train Module 1 Lesson 4's model on.

import { check, round, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_7: CourseModuleDef = {
  number: 7,
  title: "Training and Testing",
  icon: "🏋️",
  question: "How do we know if a model actually learned?",
  summary: "Test sets, memorizing vs learning, two kinds of mistakes, confidence, and watching a model train.",
  lessons: [
    {
      id: "7.1",
      number: 1,
      title: "Practice vs the Real Test",
      icon: "📝",
      summary: "Find out why you test an AI on examples it has never seen.",
      goals: ["explain why a model must be tested on examples it has never seen"],
      steps: [
        step(
          "split",
          "✂️",
          "Split your data",
          [
            "Before training, builders split their data into two piles. The training set is what the AI learns from. The test set is kept hidden until the end.",
            "It's like a teacher who gives practice problems, then a test with new problems. If the test used the same problems, you'd learn nothing about what students really understand.",
          ],
          check(
            "Why keep the test set hidden during training?",
            "What would happen if the AI had already seen the test answers?",
            ["To see how it does on new examples", "Right. That's the only way to know if it learned instead of memorized."],
            ["To save memory on the computer", "It's not about memory. It's about a fair test."],
            ["It's just a habit: test sets aren't needed", "Without one, you can't tell if the AI really works."],
          ),
        ),
        step(
          "real",
          "🌍",
          "The real world is the final test",
          [
            "A good test set looks like the real world the AI will face. If the test is too easy or too different, the score can fool you.",
          ],
          check(
            "A dog-detector scored 99% on a test set of perfect studio photos. Will it be 99% on kids' phone photos?",
            "Do studio photos look like phone photos?",
            ["Probably not: the test didn't look like real use", "Right. A score only means something if the test matches real life."],
            ["Yes, because 99% on a test is 99% everywhere else", "The score only applies to photos like the test photos."],
          ),
        ),
      ],
      activityTitle: "Is this a fair test?",
      activity: {
        kind: "predict",
        prompt: "For each case, predict whether the test score can be trusted.",
        rounds: [
          round(
            "same",
            "🔁",
            "A team tests their AI using the same 500 photos it trained on. It scores 100%.",
            check(
              "Can you trust the 100%?",
              "Has it seen these photos before?",
              ["No. It may have just memorized them", "Right. Testing on training data tells you almost nothing."],
              ["Yes, 100% means it's perfect at this", "It already saw these exact photos."],
            ),
          ),
          round(
            "hidden",
            "🙈",
            "A team kept 500 different photos hidden, and tested at the end. It scores 88%.",
            check(
              "Can you trust the 88%?",
              "Were these photos new to the AI?",
              ["Yes, more than the 100%: these photos were new", "Right. A lower score on a fair test is more honest."],
              ["No, a good AI should always be scoring 100%", "No real AI is perfect. 88% on new data is a real result."],
            ),
          ),
          round(
            "peek",
            "👀",
            "A team kept changing their AI until it scored high on the test set, testing it 200 times.",
            check(
              "What's the problem?",
              "Did the test set stay a surprise?",
              ["They tuned it to that test, so the score is too high", "Right. If you peek too often, the test stops being new. Teams keep a final test set for the very end."],
              ["There's no problem, because more testing is always better", "Tuning to one test set makes it less trustworthy."],
            ),
          ),
          round(
            "match",
            "🎯",
            "A homework-help AI for middle schoolers is tested on real middle school questions it never saw.",
            check(
              "Is this a good test?",
              "Does the test match real use?",
              ["Yes, it matches how it will really be used", "Right. That's what a good test set looks like."],
              ["No, it should be tested on college questions", "It's for middle schoolers, so that's what to test."],
            ),
          ),
        ],
      },
      takeaways: [
        "Split data into a training set and a hidden test set.",
        "Testing on training data can hide memorizing.",
        "A test only counts if it looks like real-world use.",
      ],
    },
    {
      id: "7.2",
      number: 2,
      title: "Memorizing vs Learning",
      icon: "🧠",
      summary: "Spot an AI that memorized instead of learned.",
      goals: ["tell when a model memorized its examples instead of learning (overfitting)"],
      steps: [
        step(
          "overfit",
          "🧩",
          "Overfitting",
          [
            "Sometimes an AI memorizes its training examples, including tiny details that don't matter, instead of learning the general pattern. This is called overfitting.",
            "Clue: it scores great on training data but badly on new data. Like a student who memorized the practice test answers but can't solve new problems.",
          ],
          check(
            "Training score 100%, test score 55%. What happened?",
            "Great on old examples, bad on new ones.",
            ["It memorized instead of learning (overfitting)", "Right. The big gap is the giveaway."],
            ["It learned perfectly, and the 100% proves that", "If it had learned the pattern, it would do well on new examples too."],
            ["The test set was broken, so the 55% is wrong", "A gap like this usually means overfitting."],
          ),
        ),
        step(
          "fix",
          "🛠️",
          "How to fix it",
          [
            "More varied training data helps, so there's less to memorize and more pattern to learn. Simpler models also memorize less.",
          ],
          check(
            "Which helps stop overfitting?",
            "What makes memorizing harder?",
            ["More varied training examples", "Right. Variety pushes the AI to learn the general pattern."],
            ["Training on the exact same examples again and again", "That makes memorizing even easier."],
          ),
        ),
      ],
      activityTitle: "Learned or memorized?",
      activity: {
        kind: "predict",
        prompt: "Look at each model's scores. Did it learn, memorize, or neither?",
        rounds: [
          round(
            "a",
            "1️⃣",
            "Model A: training 95%, test 93%.",
            check(
              "What happened?",
              "Compare the two scores.",
              ["It learned the pattern", "Right. Similar scores on old and new examples mean real learning."],
              ["It memorized", "If it memorized, the test score would be much lower."],
              ["It learned nothing", "93% on new data is very good."],
            ),
          ),
          round(
            "b",
            "2️⃣",
            "Model B: training 100%, test 52%.",
            check(
              "What happened?",
              "Big gap.",
              ["It memorized (overfit)", "Right. Perfect on practice, poor on new examples."],
              ["It learned the pattern", "It does badly on new examples, so it didn't learn the pattern."],
              ["It learned nothing", "It knows its training examples perfectly. It just memorized them."],
            ),
          ),
          round(
            "c",
            "3️⃣",
            "Model C: training 51%, test 50%. It sorts cats and dogs (two choices).",
            check(
              "What happened?",
              "With two choices, what score would random guessing get?",
              ["It learned nothing, it's guessing", "Right. 50% with two choices is coin-flip guessing."],
              ["It memorized every example", "It didn't even do well on training data."],
              ["It learned the pattern well", "Random guessing would get about the same."],
            ),
          ),
          round(
            "student",
            "🎒",
            "A student gets 100% on homework they copied, then 50% on the test.",
            check(
              "Which model is the student most like?",
              "Great on practice, poor on new problems.",
              ["Model B, the memorizer", "Exactly. Copying (or memorizing) isn't learning."],
              ["Model A, the learner", "A learner would do well on the test too."],
            ),
          ),
        ],
      },
      takeaways: [
        "Overfitting means memorizing examples instead of learning the pattern.",
        "Big gap between training and test scores = warning sign.",
        "Varied data and simpler models help AI learn instead of memorize.",
      ],
    },
    {
      id: "7.3",
      number: 3,
      title: "Two Kinds of Mistakes",
      icon: "🚨",
      summary: "Sort mistakes into false alarms and misses, and decide which is worse.",
      goals: ["tell false alarms from misses", "explain why one kind can be worse than the other"],
      steps: [
        step(
          "kinds",
          "✌️",
          "False alarms and misses",
          [
            "A spam filter can make two kinds of mistakes. A false alarm: a real email from your friend goes to spam. A miss: a spam email gets into your inbox.",
            "Every detector, from smoke alarms to medical tests, has both kinds.",
          ],
          check(
            "A smoke alarm goes off when you make toast, but there's no fire. What kind of mistake?",
            "It said \"fire\" when there wasn't one.",
            ["A false alarm", "Right. It warned about something that wasn't there."],
            ["A miss", "A miss would be staying quiet during a real fire."],
          ),
        ),
        step(
          "worse",
          "⚖️",
          "Which is worse depends",
          [
            "For a smoke alarm, a miss is far worse than a false alarm. Burnt toast is annoying; missing a real fire is dangerous.",
            "For a spam filter, a false alarm can be worse: missing an important email from school is a bigger deal than seeing one spam message.",
            "Builders tune AI to make fewer of the worse kind of mistake.",
          ],
          check(
            "For a medical test that checks for a serious illness, which mistake is usually worse?",
            "What happens if a sick person is told they're fine?",
            ["A miss: telling a sick person they're healthy", "Right. That's why doctors often run more tests after a positive result instead of risking misses."],
            ["A false alarm: telling a healthy person to get more tests", "That's stressful, but a follow-up test can sort it out. A miss can mean no treatment."],
          ),
        ),
      ],
      activityTitle: "False alarm or miss?",
      activity: {
        kind: "sort",
        prompt: "Sort each AI mistake.",
        bins: [
          { id: "alarm", label: "False alarm", emoji: "📢" },
          { id: "miss", label: "Miss", emoji: "🙈" },
        ],
        items: [
          { id: "spam1", emoji: "📧", text: "Your teacher's email goes to the spam folder.", bin: "alarm", why: "It flagged a real email as spam." },
          { id: "spam2", emoji: "🎰", text: "A scam email lands in your inbox.", bin: "miss", why: "It failed to catch the spam." },
          { id: "smoke", emoji: "🍞", text: "The smoke alarm beeps at steam from the shower.", bin: "alarm", why: "No fire, but it went off." },
          { id: "door", emoji: "🚪", text: "A doorbell camera doesn't notice a delivery person.", bin: "miss", why: "Someone was there, and it didn't detect them." },
          { id: "cheat", emoji: "📝", text: "An AI checker says a student copied their essay, but they wrote it themselves.", bin: "alarm", why: "A false accusation, which can really hurt a student. That's why a human must review these." },
          { id: "fraud", emoji: "💳", text: "A bank AI doesn't flag a stolen card being used.", bin: "miss", why: "Real fraud got through." },
        ],
      },
      takeaways: [
        "Detectors make two kinds of mistakes: false alarms and misses.",
        "Which one is worse depends on the situation.",
        "False accusations, like wrongly flagging cheating, are serious, so humans should check.",
      ],
    },
    {
      id: "7.4",
      number: 4,
      title: "How Sure Is It?",
      icon: "🎚️",
      summary: "Slide a threshold and watch the trade-off between false alarms and misses.",
      goals: ["explain confidence scores and thresholds", "describe the trade-off a threshold creates"],
      steps: [
        step(
          "score",
          "📊",
          "Scores and thresholds",
          [
            "Many AIs give a confidence score, like \"spam: 70%\". Then a rule called a threshold decides: if the score is above 80%, send it to spam.",
            "People choose the threshold, and that choice changes how many false alarms and misses happen.",
          ],
          check(
            "The spam threshold is 80%. An email scores 70%. Where does it go?",
            "Is 70 above 80?",
            ["The inbox", "Right. It didn't reach the threshold."],
            ["The spam folder", "It needed 80% or more."],
          ),
        ),
        step(
          "tradeoff",
          "↔️",
          "You can't have zero of both",
          [
            "A low threshold catches more spam but also flags more real emails (more false alarms). A high threshold lets more real email through but misses more spam.",
            "There's almost always a trade-off. Picking the threshold is a human decision about which mistakes matter more.",
          ],
          check(
            "If you lower the threshold, what happens?",
            "A lower bar flags more things.",
            ["More gets flagged: fewer misses, more false alarms", "Right. That's the trade-off."],
            ["Less gets flagged, so real spam slips through more often", "A lower threshold flags more."],
            ["Nothing changes, because the AI itself stays the same", "The threshold controls what gets flagged."],
          ),
        ),
      ],
      activityTitle: "The threshold slider",
      activity: {
        kind: "sim",
        prompt: "Here's a made-up spam filter that checks 100 emails: 20 spam and 80 real. Slide the threshold and watch what happens.",
        sim: {
          type: "slider",
          label: "Spam threshold",
          ends: ["Low (flag a lot)", "High (flag only very sure)"],
          states: [
            { value: "Threshold 30%", emoji: "🚧", title: "Catches all 20 spam, but flags 15 real emails", text: "No misses, but lots of false alarms. Important emails end up in spam.", bars: [{ label: "Spam caught", percent: 100 }, { label: "Real emails wrongly flagged", percent: 19 }] },
            { value: "Threshold 50%", emoji: "⚖️", title: "Catches 19 spam, flags 5 real emails", text: "Fewer false alarms, and one spam slips through.", bars: [{ label: "Spam caught", percent: 95 }, { label: "Real emails wrongly flagged", percent: 6 }] },
            { value: "Threshold 70%", emoji: "🎯", title: "Catches 17 spam, flags 1 real email", text: "A balance many email apps aim for.", bars: [{ label: "Spam caught", percent: 85 }, { label: "Real emails wrongly flagged", percent: 1 }] },
            { value: "Threshold 90%", emoji: "🕳️", title: "Catches 10 spam, flags 0 real emails", text: "No false alarms, but half the spam gets into the inbox.", bars: [{ label: "Spam caught", percent: 50 }, { label: "Real emails wrongly flagged", percent: 0 }] },
          ],
        },
        questions: [
          round(
            "low",
            "⬇️",
            "At 30%, the filter caught every spam email.",
            check(
              "What was the cost?",
              "Look at the real emails.",
              ["15 real emails went to spam", "Right. A low threshold means more false alarms."],
              ["There wasn't any cost at all", "Check the real emails flagged."],
            ),
          ),
          round(
            "high",
            "⬆️",
            "At 90%, no real emails were flagged.",
            check(
              "What was the cost?",
              "Look at the spam caught.",
              ["Half the spam got through", "Right. A high threshold means more misses."],
              ["There wasn't any cost at all", "Only 10 of 20 spam emails were caught."],
            ),
          ),
          round(
            "school",
            "🏫",
            "Your school's email must never lose messages from teachers.",
            check(
              "Which threshold fits best?",
              "Which mistake is worse here?",
              ["A higher one, like 70–90%", "Right. Missing a teacher's email is worse than seeing some spam."],
              ["A low one, like 30%, to catch every spam", "That would send 15 real emails to spam."],
            ),
          ),
        ],
      },
      takeaways: [
        "A threshold turns a confidence score into a yes-or-no decision.",
        "Lower thresholds: fewer misses, more false alarms. Higher: the opposite.",
        "Choosing the threshold is a human decision about which mistakes matter more.",
      ],
    },
    {
      id: "7.5",
      number: 5,
      title: "Watch a Model Train",
      icon: "📈",
      summary: "Step through a model's training rounds and spot when to stop.",
      goals: ["describe how a model improves over training rounds", "spot when more training starts to hurt"],
      steps: [
        step(
          "rounds",
          "🔁",
          "Training happens in rounds",
          [
            "A model goes through its training data many times. Each pass is called an epoch (EP-ik). After each one, it adjusts itself to make fewer mistakes.",
            "At first, scores jump up quickly. Later, they improve slowly.",
          ],
          check(
            "What usually happens in the first few training rounds?",
            "Think about learning something new.",
            ["Scores improve quickly", "Right. Early rounds fix the biggest mistakes."],
            ["Scores stay at zero", "The model improves from the very first rounds."],
          ),
        ),
        step(
          "stop",
          "🛑",
          "Knowing when to stop",
          [
            "If you train too long, the model starts memorizing: training score keeps rising, but test score starts to drop. That's overfitting again.",
            "Builders watch the test score and stop when it stops improving.",
          ],
          check(
            "Training score keeps going up, but test score starts going down. What should you do?",
            "Which score shows real learning?",
            ["Stop training: it's starting to memorize", "Right. The test score is the one that matters."],
            ["Keep going, because the training score is up", "Rising training score with falling test score means memorizing."],
          ),
        ),
      ],
      activityTitle: "Training rounds",
      activity: {
        kind: "sim",
        prompt: "A model is learning to sort pictures of recycling into paper, plastic, and metal. Step through its training.",
        sim: {
          type: "stepper",
          frames: [
            { title: "Round 0: before training", text: "It's just guessing. With 3 choices, guessing gets about 33%.", bars: [{ label: "Training score", percent: 33 }, { label: "Test score", percent: 33 }] },
            { title: "Round 1", text: "Big improvement. It noticed shiny things are often metal.", bars: [{ label: "Training score", percent: 65 }, { label: "Test score", percent: 62 }] },
            { title: "Round 5", text: "Still improving on both. It's learning real patterns.", bars: [{ label: "Training score", percent: 86 }, { label: "Test score", percent: 83 }] },
            { title: "Round 10", text: "The test score has leveled off. This is about the best it gets.", bars: [{ label: "Training score", percent: 91 }, { label: "Test score", percent: 86 }] },
            { title: "Round 30", text: "Training score is nearly perfect, but test score dropped. It's memorizing its training pictures.", bars: [{ label: "Training score", percent: 99 }, { label: "Test score", percent: 79 }] },
          ],
        },
        questions: [
          round(
            "best",
            "🏆",
            "Look back at all the rounds.",
            check(
              "Which round's model would you actually use?",
              "Which round had the best test score?",
              ["Round 10", "Right. Best test score before memorizing started."],
              ["Round 30", "Its test score dropped. It memorized."],
              ["Round 0", "That's just guessing."],
            ),
          ),
          round(
            "33",
            "🎲",
            "Before training, the score was 33%.",
            check(
              "Why 33%?",
              "How many choices are there?",
              ["Random guessing between 3 choices", "Right. 1 out of 3 is about 33%."],
              ["It already knew a third of the answers", "It knew nothing yet. That's guessing."],
            ),
          ),
          round(
            "gap",
            "↕️",
            "At round 30, training was 99% and test was 79%.",
            check(
              "What does that gap mean?",
              "Remember Lesson 7.2.",
              ["Overfitting: it memorized its examples", "Right. Big gap = memorizing."],
              ["It's the best model yet, because 100% is perfect", "The test score went down."],
            ),
          ),
        ],
      },
      takeaways: [
        "Models train in rounds, improving fast at first, then slowly.",
        "Training too long leads to memorizing (overfitting).",
        "Use the round with the best test score, not the best training score.",
      ],
    },
  ],
};
