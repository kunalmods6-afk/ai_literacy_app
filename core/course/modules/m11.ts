// Module 11: Neural Networks Unplugged. Content only; see core/course/types.ts for the shapes.

import { check, round, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_11: CourseModuleDef = {
  number: 11,
  title: "Neural Networks Unplugged",
  icon: "🕸️",
  question: "What is a neural network, really?",
  summary: "Tune your own artificial neuron, then see how layers, learning, and black boxes work.",
  lessons: [
    {
      id: "11.1",
      number: 1,
      title: "One Artificial Neuron",
      icon: "🔘",
      summary: "Tune a neuron that decides whether to go to the park.",
      goals: ["explain how an artificial neuron combines inputs and weights to make a decision"],
      steps: [
        step(
          "neuron",
          "🔘",
          "A tiny decision maker",
          [
            "An artificial neuron is a tiny math rule loosely inspired by brain cells. It takes some inputs (yes/no facts or numbers), multiplies each by a weight that says how important it is, and adds them up.",
            "If the total reaches a set amount, called the threshold, the neuron says \"yes\". Otherwise, \"no\".",
          ],
          check(
            "What does a weight do in an artificial neuron?",
            "Think \"how much does this count?\"",
            ["It says how important each input is", "Right. Bigger weights count more toward the total."],
            ["It measures how heavy the computer is", "Here, weight means importance, not heaviness."],
            ["It decides the final answer by itself", "The total of all weighted inputs decides, compared to the threshold."],
          ),
          {
            visual: {
              kind: "chips",
              items: [
                { emoji: "☀️", label: "Sunny? yes", detail: "× weight 1 = 1" },
                { emoji: "📚", label: "Homework done? yes", detail: "× weight 2 = 2" },
                { emoji: "➕", label: "Total = 3", detail: "Threshold is 3, so: YES, go to the park!" },
              ],
            },
          },
        ),
        step(
          "brain",
          "🧠",
          "Not a real brain",
          [
            "Real brain cells are far more complicated. Artificial neurons are just simple math. Their power comes from connecting thousands or billions of them together.",
          ],
          check(
            "Is an artificial neuron the same as a brain cell?",
            "One is biology, one is math.",
            ["No. It's simple math, loosely inspired by one", "It multiplies and adds numbers. A brain cell is alive and far more complex."],
            ["Yes, it's exactly the same, just inside a computer", "Real neurons are much more complex."],
          ),
        ),
      ],
      activityTitle: "Tune the neuron",
      activity: {
        kind: "sim",
        prompt: "Rule to teach: go to the park only if homework is done AND (it's sunny OR friends are free). Adjust the weights until the neuron agrees with every example.",
        sim: {
          type: "neuron",
          question: "Should I go to the park?",
          inputs: [
            { id: "hw", label: "Homework done", emoji: "📚" },
            { id: "sun", label: "It's sunny", emoji: "☀️" },
            { id: "friends", label: "Friends are free", emoji: "👫" },
          ],
          weights: { hw: 0, sun: 0, friends: 0 },
          threshold: 3,
          examples: [
            { id: "a", on: ["hw", "sun"], want: true, label: "📚 ☀️ Homework done, sunny" },
            { id: "b", on: ["hw", "friends"], want: true, label: "📚 👫 Homework done, friends free" },
            { id: "c", on: ["sun", "friends"], want: false, label: "☀️ 👫 Sunny and friends free, but homework NOT done" },
            { id: "d", on: ["hw"], want: false, label: "📚 Homework done, but cloudy and no friends" },
            { id: "e", on: ["hw", "sun", "friends"], want: true, label: "📚 ☀️ 👫 Everything!" },
          ],
        },
        questions: [
          round("weights", "⚖️", "One setting that works: homework +2, sunny +1, friends +1, threshold 3.", check("Why does homework need the biggest weight?", "Which input is required every time?", ["Without it, the total can never reach 3", "Right. Sunny + friends is only 2, so homework is required."], ["Homework is the most fun of the three inputs", "It's about the math: it has to be big enough to be required."])),
          round("total", "➕", "With those weights, it's sunny and homework is done, but friends aren't free.", check("What's the total, and the answer?", "2 + 1 = ?", ["3, so yes", "Right. 3 reaches the threshold."], ["2, so no", "Homework (2) + sunny (1) = 3."])),
          round("learn", "🤖", "You set the weights by hand.", check("How does a real neural network get its weights?", "Hint: training.", ["It adjusts them during training, from examples", "Right. You just did by hand what training does automatically."], ["A person sets every one of its weights by hand", "Big networks have billions of weights; training sets them."])),
        ],
      },
      takeaways: [
        "A neuron multiplies inputs by weights, adds them up, and compares to a threshold.",
        "Weights say how important each input is.",
        "Training sets weights automatically, so you don't have to tune them by hand.",
      ],
    },
    {
      id: "11.2",
      number: 2,
      title: "Adjusting the Weights",
      icon: "🎛️",
      summary: "Use positive and negative weights to fix a neuron's mistakes.",
      goals: ["change weights, including negative ones, to fix a neuron's wrong answers"],
      steps: [
        step(
          "negative",
          "➖",
          "Negative weights say \"no\"",
          [
            "A weight can be negative. A negative weight pulls the total down, so that input pushes toward \"no\".",
            "For deciding if a banana is good to eat, \"yellow\" might get a positive weight, and \"mushy\" a negative one.",
          ],
          check(
            "Which input should get a negative weight for \"Is this snack healthy?\"",
            "Which one pushes toward no?",
            ["Lots of added sugar", "Right. Added sugar should pull the score toward \"not healthy\"."],
            ["Has some vegetables", "Vegetables should push toward yes."],
            ["Has plenty of fiber", "Fiber is a plus."],
          ),
        ),
        step(
          "fix",
          "🔧",
          "Fixing mistakes",
          [
            "When a neuron gets an example wrong, you nudge the weights: up for inputs that should count more, down for inputs that should count less. Then check all the examples again.",
            "Training does this automatically, thousands of times.",
          ],
          check(
            "A neuron says \"yes\" to a mushy banana, but it should say \"no\". What do you change?",
            "Which input should pull it toward no?",
            ["Make the \"mushy\" weight more negative", "Right. That pulls the total down for mushy bananas."],
            ["Make the \"mushy\" weight more positive", "That would push even harder toward yes."],
          ),
        ),
      ],
      activityTitle: "Banana judge",
      activity: {
        kind: "sim",
        prompt: "Teach the neuron: a banana is good to eat if it's yellow and NOT mushy. Brown spots don't matter. Use a negative weight!",
        sim: {
          type: "neuron",
          question: "Is this banana good to eat?",
          inputs: [
            { id: "yellow", label: "Yellow", emoji: "🍌" },
            { id: "spots", label: "Has brown spots", emoji: "🟤" },
            { id: "mushy", label: "Mushy", emoji: "🫠" },
          ],
          weights: { yellow: 1, spots: 1, mushy: 1 },
          threshold: 2,
          examples: [
            { id: "a", on: ["yellow"], want: true, label: "🍌 Yellow, firm" },
            { id: "b", on: ["yellow", "spots"], want: true, label: "🍌 🟤 Yellow with spots, firm" },
            { id: "c", on: ["yellow", "mushy"], want: false, label: "🍌 🫠 Yellow but mushy" },
            { id: "d", on: ["spots", "mushy"], want: false, label: "🟤 🫠 Spotty and mushy" },
            { id: "e", on: [], want: false, label: "Green and firm (not ripe yet)" },
          ],
        },
        questions: [
          round("mushy", "🫠", "A setting that works: yellow +2, spots 0, mushy −2.", check("Why does mushy need −2?", "Yellow (+2) + mushy (?) must stay under 2.", ["So yellow + mushy = 0, below the threshold", "Right. The negative weight cancels out yellow."], ["Because mushy bananas are always yellow, too", "It's about pulling the total below the threshold."])),
          round("spots", "🟤", "Spots got a weight of 0.", check("What does a weight of 0 mean?", "Does it change the total?", ["That input doesn't matter to the decision", "Right. Zero weight means ignored."], ["That input is the most important one of all", "Zero means it adds nothing."])),
          round("start", "🔁", "The neuron started with every weight at +1.", check("What was wrong at the start?", "Try yellow + mushy with all weights +1.", ["It said yes to yellow mushy bananas", "Right: 1 + 1 = 2, reaching the threshold."], ["Nothing, it was perfect from the start", "Check the mushy examples with +1 weights."])),
        ],
      },
      takeaways: [
        "Positive weights push toward yes; negative weights push toward no.",
        "A weight of zero means that input is ignored.",
        "Training nudges weights to fix mistakes, over and over.",
      ],
    },
    {
      id: "11.3",
      number: 3,
      title: "Layers",
      icon: "🥞",
      summary: "Match each layer of an image network to what it notices.",
      goals: ["describe how layers of neurons build from simple features to whole objects"],
      steps: [
        step(
          "layers",
          "🥞",
          "Neurons in layers",
          [
            "A neural network connects many neurons in layers. The first layer gets the raw data, like pixel numbers. Each layer passes its results to the next.",
            "\"Deep learning\" just means a network with many layers.",
          ],
          check(
            "What does \"deep\" mean in deep learning?",
            "Deep = many…",
            ["The network has many layers", "Each layer builds on the one before it, from simple edges up to whole objects."],
            ["The AI thinks deep thoughts", "It just means many layers of neurons."],
            ["It works underwater", "Ha! No, it's about layers."],
          ),
        ),
        step(
          "build",
          "🧱",
          "Simple to complex",
          [
            "In an image network, early layers often respond to simple things like edges and colors. Middle layers combine those into shapes and textures, like circles or fur. Later layers combine shapes into whole objects, like faces or wheels.",
            "Nobody programs this. It emerges during training.",
          ],
          check(
            "Which layer would most likely notice \"a whole bicycle\"?",
            "Whole objects come last.",
            ["A late layer", "Right. It builds on edges and shapes from earlier layers."],
            ["The very first layer", "The first layer sees simple edges and colors."],
          ),
        ),
      ],
      activityTitle: "Match the layer",
      activity: {
        kind: "match",
        prompt: "An image network is looking at a photo of a cat. Match each layer to what it most likely responds to.",
        pairs: [
          { id: "input", emoji: "🔢", left: "Input layer", right: "Raw pixel numbers", why: "The input is just the numbers for each pixel." },
          { id: "early", emoji: "📏", left: "Early layer", right: "Edges and color changes", why: "Early layers find simple lines and edges." },
          { id: "middle", emoji: "🔺", left: "Middle layer", right: "Shapes and textures, like pointy ears and fur", why: "Middle layers combine edges into parts." },
          { id: "late", emoji: "🐱", left: "Late layer", right: "Whole objects, like a cat's face", why: "Late layers combine parts into objects." },
          { id: "output", emoji: "📊", left: "Output layer", right: "Final guesses with confidence scores", why: "The output gives answers like \"cat: 94%\"." },
        ],
      },
      takeaways: [
        "Neural networks stack neurons in layers; deep learning means many layers.",
        "Image networks build from edges, to shapes, to whole objects.",
        "These features emerge during training instead of being programmed.",
      ],
    },
    {
      id: "11.4",
      number: 4,
      title: "Learning From Mistakes",
      icon: "⛰️",
      summary: "Walk downhill in the fog to find the lowest error.",
      goals: ["explain how a network learns by making small adjustments that reduce its error"],
      steps: [
        step(
          "error",
          "📉",
          "Measuring mistakes",
          [
            "During training, the network makes a guess, compares it to the right answer, and measures how wrong it was. That measure is called the error (or loss).",
            "The goal of training: make the error as small as possible.",
          ],
          check(
            "What is the goal of training a network?",
            "Error = how wrong it is.",
            ["Make the error as small as possible", "Every small change to the weights is meant to make the next guess a bit less wrong."],
            ["Make the error as big as possible", "Big error means lots of mistakes."],
          ),
        ),
        step(
          "downhill",
          "🌫️",
          "Walking downhill in fog",
          [
            "Imagine standing on a foggy hill, trying to reach the bottom. You can't see far, but you can feel which way the ground slopes. So you take a small step downhill, feel again, and repeat.",
            "Training works like that: it figures out which small change to the weights lowers the error, makes it, and repeats, millions of times. This is called gradient descent.",
          ],
          check(
            "Why take small steps instead of giant leaps?",
            "What if you jump too far?",
            ["Giant leaps can jump over the lowest point", "Right. Small steps get you down safely."],
            ["Small steps always get to the bottom sooner", "Too-big steps can overshoot the bottom."],
          ),
        ),
      ],
      activityTitle: "Down the error hill",
      activity: {
        kind: "sim",
        prompt: "The ball 🔴 is the network's current weights. Lower is less error. Step through training.",
        sim: {
          type: "stepper",
          frames: [
            { title: "Start: high error", text: "Random starting weights. The network gets most answers wrong.", grid: ["🔴 ⬜ ⬜ ⬜ ⬜ ⬜ ⬜", "🟫 ⬜ ⬜ ⬜ ⬜ ⬜ 🟫", "🟫 🟫 ⬜ ⬜ ⬜ 🟫 🟫", "🟫 🟫 🟫 ⬜ 🟫 🟫 🟫"], bars: [{ label: "Error", percent: 90 }] },
            { title: "Feel the slope, take a step", text: "The ground slopes down to the right, so it nudges the weights that way.", grid: ["⬜ ⬜ ⬜ ⬜ ⬜ ⬜ ⬜", "🟫 🔴 ⬜ ⬜ ⬜ ⬜ 🟫", "🟫 🟫 ⬜ ⬜ ⬜ 🟫 🟫", "🟫 🟫 🟫 ⬜ 🟫 🟫 🟫"], bars: [{ label: "Error", percent: 60 }] },
            { title: "Keep stepping", text: "Each small step lowers the error a bit more.", grid: ["⬜ ⬜ ⬜ ⬜ ⬜ ⬜ ⬜", "🟫 ⬜ ⬜ ⬜ ⬜ ⬜ 🟫", "🟫 🟫 🔴 ⬜ ⬜ 🟫 🟫", "🟫 🟫 🟫 ⬜ 🟫 🟫 🟫"], bars: [{ label: "Error", percent: 30 }] },
            { title: "The bottom", text: "No direction goes lower. Training has found good weights.", grid: ["⬜ ⬜ ⬜ ⬜ ⬜ ⬜ ⬜", "🟫 ⬜ ⬜ ⬜ ⬜ ⬜ 🟫", "🟫 🟫 ⬜ ⬜ ⬜ 🟫 🟫", "🟫 🟫 🟫 🔴 🟫 🟫 🟫"], bars: [{ label: "Error", percent: 8 }] },
            { title: "Too-big steps", text: "If the steps are too big, the ball jumps from one side to the other and never settles at the bottom.", grid: ["⬜ ⬜ ⬜ ⬜ ⬜ ⬜ ⬜", "🔴 ⬜ ⬜ ↔️ ⬜ ⬜ 🔴", "🟫 🟫 ⬜ ⬜ ⬜ 🟫 🟫", "🟫 🟫 🟫 ⬜ 🟫 🟫 🟫"], bars: [{ label: "Error", percent: 70 }] },
          ],
        },
        questions: [
          round("direction", "🧭", "At each step, the network moved downhill.", check("What does downhill mean here?", "What's on the up-down axis?", ["The direction that lowers the error", "Right. Lower on the hill = fewer mistakes."], ["The direction of the biggest weights", "Downhill means less error, not bigger weights."])),
          round("big", "↔️", "In the last frame, the steps were too big.", check("What went wrong?", "Where did the ball end up?", ["It bounced over the bottom, never settling", "Right. Step size matters."], ["It reached the bottom faster than before", "It overshot instead."])),
          round("repeat", "🔁", "Real networks have billions of weights.", check("How does training handle that?", "One step at a time.", ["Small downhill steps for all of them, many times", "Right. Lots of tiny adjustments add up."], ["A person looks at each weight and adjusts it", "That would be impossible by hand."])),
        ],
      },
      takeaways: [
        "Training measures error and tries to make it smaller.",
        "Gradient descent: take small steps in the direction that lowers error.",
        "Steps that are too big can overshoot the best weights.",
      ],
    },
    {
      id: "11.5",
      number: 5,
      title: "The Black Box",
      icon: "⬛",
      summary: "Decide when an AI must be able to explain its decisions.",
      goals: ["judge when an AI's decisions need to be explainable"],
      steps: [
        step(
          "box",
          "⬛",
          "Hard to explain",
          [
            "A big neural network has millions or billions of weights. Even its builders often can't say exactly why it made a particular decision. People call this a \"black box\".",
            "Researchers are working on ways to peek inside, but it's still hard.",
          ],
          check(
            "Why are big neural networks called black boxes?",
            "Can you read billions of weights?",
            ["It's hard to tell why they decide something", "The answer comes from billions of numbers, and no single one explains it."],
            ["The computers they run on are painted black", "It's about being hard to see inside, not color."],
          ),
        ),
        step(
          "matters",
          "⚖️",
          "When explanations matter",
          [
            "For a song recommendation, you probably don't need an explanation. For decisions about people, like loans, jobs, or school placements, people deserve to know why, so they can spot mistakes and challenge unfair ones.",
            "Sometimes a simpler, explainable model (like a decision tree) is the better choice, even if it's a little less accurate.",
          ],
          check(
            "When is an explanation most important?",
            "Who could be harmed by an unexplained decision?",
            ["When it affects someone's life, like a loan", "Right. People need to be able to question those."],
            ["When an app is suggesting your next song", "Low stakes. An explanation is nice but not essential."],
          ),
        ),
      ],
      activityTitle: "Explanation needed?",
      activity: {
        kind: "sort",
        prompt: "For each AI decision, is an explanation essential, or nice-to-have?",
        bins: [
          { id: "must", label: "Explanation essential", emoji: "📜" },
          { id: "nice", label: "Nice to have", emoji: "🤷" },
        ],
        items: [
          { id: "loan", emoji: "🏦", text: "Rejecting someone's loan application", bin: "must", why: "It affects their life, and they deserve to know why and appeal." },
          { id: "song", emoji: "🎵", text: "Suggesting a song you might like", bin: "nice", why: "Low stakes: just skip it if you don't like it." },
          { id: "job", emoji: "💼", text: "Screening out a job applicant", bin: "must", why: "People need to know they weren't rejected unfairly." },
          { id: "filter", emoji: "🐶", text: "Choosing which photo filter to suggest", bin: "nice", why: "Harmless either way." },
          { id: "medical", emoji: "🩺", text: "Flagging a patient's scan as possibly serious", bin: "must", why: "Doctors need to understand why to make the right decision." },
          { id: "school", emoji: "🏫", text: "Placing a student in a lower class level", bin: "must", why: "It affects their education, so families should know why." },
          { id: "game", emoji: "🎮", text: "Picking a level layout in a game", bin: "nice", why: "Fun, not life-changing." },
        ],
      },
      takeaways: [
        "Big neural networks are often black boxes: hard to explain.",
        "Decisions about people's lives need explanations they can question.",
        "Sometimes a simpler, explainable model is the better choice.",
      ],
    },
  ],
};
