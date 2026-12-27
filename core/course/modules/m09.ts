// Module 9: Finding Patterns on Its Own (unsupervised learning). Content only.

import { check, round, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_9: CourseModuleDef = {
  number: 9,
  title: "Finding Patterns on Its Own",
  icon: "🧲",
  question: "Can a computer find patterns nobody labeled?",
  summary: "Learning without labels, clusters, spotting the odd one out, fake patterns, and grouping people.",
  lessons: [
    {
      id: "9.1",
      number: 1,
      title: "Learning Without Labels",
      icon: "🧺",
      summary: "Tell apart learning with answers and learning that finds its own groups.",
      goals: ["explain the difference between learning with labels and finding patterns without them"],
      steps: [
        step(
          "two",
          "✌️",
          "Two ways to learn from data",
          [
            "With labels (called supervised learning), every example comes with the right answer: \"this is a cat\". The AI learns to predict those answers.",
            "Without labels (called unsupervised learning), the AI gets examples with no answers. It looks for its own patterns, like groups of things that are similar.",
          ],
          check(
            "An AI gets 10,000 songs with no genre labels and groups similar-sounding songs together. Which kind of learning is that?",
            "Were there any answers attached?",
            ["Learning without labels", "Right. It found groups on its own."],
            ["Learning with labels", "There were no genre labels."],
          ),
        ),
        step(
          "name",
          "🤔",
          "The groups don't come with names",
          [
            "When an AI finds groups by itself, it doesn't know what they mean. People have to look at each group and decide what it is, like \"these all seem to be calm piano songs\".",
          ],
          check(
            "An AI finds 3 groups in a pile of photos. Who decides what the groups mean?",
            "Does the AI know what its groups are?",
            ["People, by looking at what's in each group", "Right. The AI finds groups; people interpret them."],
            ["The AI, which names each group perfectly", "It only knows the photos are similar, not what they are."],
          ),
        ),
      ],
      activityTitle: "With labels or without?",
      activity: {
        kind: "sort",
        prompt: "Is each AI learning with labels (answers given) or without labels (finding its own patterns)?",
        bins: [
          { id: "with", label: "With labels", emoji: "🏷️" },
          { id: "without", label: "Without labels", emoji: "🧲" },
        ],
        items: [
          { id: "spam", emoji: "📧", text: "Learns from emails that people marked \"spam\" or \"not spam\"", bin: "with", why: "People gave the answer for each email." },
          { id: "shop", emoji: "🛒", text: "Groups shoppers by what they buy, with no categories given", bin: "without", why: "It finds the groups itself." },
          { id: "digits", emoji: "🔢", text: "Learns handwritten numbers from images each tagged with the right digit", bin: "with", why: "Each image comes with its answer." },
          { id: "stars", emoji: "✨", text: "Finds groups of stars that move together in telescope data", bin: "without", why: "Nobody labeled the groups first." },
          { id: "photos", emoji: "🖼️", text: "Your photo app groups pictures of the same face without being told who anyone is", bin: "without", why: "It groups similar faces; you can add names later." },
          { id: "price", emoji: "🏠", text: "Learns house prices from past sales with the selling price listed", bin: "with", why: "The price is the answer it learns to predict." },
        ],
      },
      takeaways: [
        "With labels: the AI learns to predict given answers.",
        "Without labels: the AI finds its own groups and patterns.",
        "People decide what the groups an AI finds actually mean.",
      ],
    },
    {
      id: "9.2",
      number: 2,
      title: "Clusters",
      icon: "🫧",
      summary: "Step through how an AI forms groups of similar things.",
      goals: ["describe how clustering groups similar things together"],
      steps: [
        step(
          "cluster",
          "🫧",
          "Clusters are groups of similar things",
          [
            "A cluster is a group of examples that are close together on a map of their features. Clustering finds these groups automatically.",
            "A common method picks a few center points, puts each example with its nearest center, moves each center to the middle of its group, and repeats until nothing changes.",
          ],
          check(
            "What's a cluster?",
            "Think about dots on a map.",
            ["A group of examples that are similar", "Right. Close on the map means similar."],
            ["A label that someone typed for a photo", "Clusters are found by the AI, not typed by people."],
          ),
        ),
        step(
          "k",
          "🔢",
          "How many groups?",
          [
            "Often a person has to choose how many clusters to look for. Pick too few and different things get lumped together. Pick too many and real groups get split apart.",
          ],
          check(
            "You ask for 2 clusters, but the data really has 3 groups. What happens?",
            "Something has to be squeezed together.",
            ["Two different groups get lumped together", "Right. The number of clusters is an important choice."],
            ["The AI adds a third cluster all by itself", "With this method, it uses the number you chose."],
          ),
        ),
      ],
      activityTitle: "Watch clusters form",
      activity: {
        kind: "sim",
        prompt: "Each dot is a student's favorite activity time: ⚪ unsorted. Step through clustering into 2 groups.",
        sim: {
          type: "stepper",
          frames: [
            { title: "The data", text: "Dots with no labels. Can you already see groups?", grid: ["⚪ ⚪ ⬜ ⬜ ⬜", "⚪ ⚪ ⬜ ⬜ ⬜", "⬜ ⬜ ⬜ ⬜ ⬜", "⬜ ⬜ ⬜ ⚪ ⚪", "⬜ ⬜ ⬜ ⚪ ⚪"] },
            { title: "Step 1: drop 2 centers at random", text: "⭐ and 🌟 are the starting centers. They're in bad spots for now.", grid: ["⚪ ⚪ ⬜ ⬜ ⬜", "⚪ ⚪ ⭐ ⬜ ⬜", "⬜ ⬜ ⬜ 🌟 ⬜", "⬜ ⬜ ⬜ ⚪ ⚪", "⬜ ⬜ ⬜ ⚪ ⚪"] },
            { title: "Step 2: join the nearest center", text: "Each dot joins its closest center: 🔵 for ⭐, 🟣 for 🌟.", grid: ["🔵 🔵 ⬜ ⬜ ⬜", "🔵 🔵 ⭐ ⬜ ⬜", "⬜ ⬜ ⬜ 🌟 ⬜", "⬜ ⬜ ⬜ 🟣 🟣", "⬜ ⬜ ⬜ 🟣 🟣"] },
            { title: "Step 3: move each center to the middle", text: "Each center moves to the middle of its group. Then the dots check again; none switch, so we're done.", grid: ["🔵 🔵 ⬜ ⬜ ⬜", "🔵 ⭐ ⬜ ⬜ ⬜", "⬜ ⬜ ⬜ ⬜ ⬜", "⬜ ⬜ ⬜ 🌟 🟣", "⬜ ⬜ ⬜ 🟣 🟣"] },
            { title: "Done: 2 clusters", text: "The AI found two groups. A person looks and says: \"The blue group likes mornings, the purple group likes evenings.\"", grid: ["🔵 🔵 ⬜ ⬜ ⬜", "🔵 🔵 ⬜ ⬜ ⬜", "⬜ ⬜ ⬜ ⬜ ⬜", "⬜ ⬜ ⬜ 🟣 🟣", "⬜ ⬜ ⬜ 🟣 🟣"] },
          ],
        },
        questions: [
          round("join", "🧲", "In step 2, each dot picked a group.", check("How did each dot choose?", "Remember the rule.", ["It joined the nearest center", "Each dot measures its distance to every center and picks the closest."], ["It picked one of the centers randomly", "It joined whichever center was closest."])),
          round("meaning", "🏷️", "At the end, someone called the groups \"morning\" and \"evening\".", check("Who gave those names?", "Does the AI know what the groups mean?", ["A person, after looking at the groups", "Right. The AI only knows the dots are close together."], ["The AI, after it finished the grouping", "The AI doesn't know what its groups mean."])),
          round("three", "3️⃣", "If you asked for 3 clusters instead of 2 here.", check("What might happen?", "There are only 2 clear groups.", ["One real group might get split in two", "Right. Asking for the wrong number can make strange groups."], ["Nothing would change about the groups", "The number of clusters changes the result."])),
        ],
      },
      takeaways: [
        "Clustering finds groups of similar examples without labels.",
        "A common method: pick centers, join the nearest, move centers, repeat.",
        "People choose how many groups and decide what they mean.",
      ],
    },
    {
      id: "9.3",
      number: 3,
      title: "The Odd One Out",
      icon: "🦓",
      summary: "Predict which activity an AI would flag as unusual.",
      goals: ["explain how AI spots unusual activity, like bank fraud"],
      steps: [
        step(
          "anomaly",
          "🔦",
          "Spotting what's unusual",
          [
            "Some AI learns what \"normal\" looks like, then flags anything very different. This is called anomaly detection.",
            "Banks use it to spot stolen cards. Factories use it to notice when a machine starts to sound or shake differently before it breaks.",
          ],
          check(
            "How does anomaly detection decide something is suspicious?",
            "What does it learn first?",
            ["It's very different from the normal pattern", "Right. It learns normal, then flags the unusual."],
            ["It's the most common thing in all of the data", "Common things are normal, not suspicious."],
          ),
        ),
        step(
          "notbad",
          "🤷",
          "Unusual isn't always bad",
          [
            "Unusual doesn't mean wrong. Buying a big gift once a year is unusual, but fine. That's why flagged activity is usually checked, not automatically punished.",
          ],
          check(
            "A bank AI flags your parent's card when they buy something on vacation. What's the best system design?",
            "Should a flag mean \"blocked forever\"?",
            ["Ask \"Was this you?\" before blocking it", "Right. A flag starts a check; it isn't proof of fraud."],
            ["Close the whole account immediately, to be safe", "Unusual isn't the same as fraud. Check first."],
          ),
        ),
      ],
      activityTitle: "Flag or fine?",
      activity: {
        kind: "predict",
        prompt: "A bank AI learned what normal looks like for one made-up customer: small purchases in their hometown, mostly on weekends. Predict what it does.",
        rounds: [
          round("coffee", "☕", "A $4 coffee in their hometown on Saturday.", check("Flag it?", "Is this normal for them?", ["No, it fits the normal pattern", "Right. Small, local, weekend. Totally normal."], ["Yes, buying coffee is suspicious", "It fits their usual pattern perfectly."])),
          round("tv", "📺", "Five $900 TVs bought in 10 minutes, in a city across the world.", check("Flag it?", "Big, fast, far away.", ["Yes, it's very different from normal", "Right. That's what stolen-card activity often looks like."], ["No, people can buy whatever they like", "Way outside their normal pattern."])),
          round("trip", "🧳", "A hotel booking in another state, the week of a holiday.", check("What happens?", "Unusual, but is it bad?", ["It's flagged, then the customer confirms it", "Right. Unusual, but fine once checked."], ["The account is shut down forever right away", "A good system checks before punishing."])),
          round("change", "📈", "The customer starts a new job and now buys lunch every weekday.", check("What should the AI do over time?", "Normal can change.", ["Learn the new normal", "Right. Good systems update as people's lives change."], ["Flag every lunch forever", "That would be lots of false alarms. Normal changes."])),
        ],
      },
      takeaways: [
        "Anomaly detection learns normal, then flags what's very different.",
        "It's used for things like stolen cards and failing machines.",
        "Unusual isn't always bad, so flags should lead to checks, not punishments.",
      ],
    },
    {
      id: "9.4",
      number: 4,
      title: "Patterns That Aren't Real",
      icon: "🍦",
      summary: "Tell real causes from patterns with a hidden explanation.",
      goals: ["tell when two things happening together don't mean one causes the other"],
      steps: [
        step(
          "corr",
          "🍦",
          "Together isn't the same as cause",
          [
            "When ice cream sales go up, sunburns go up too. Does ice cream cause sunburns? No! Hot, sunny weather causes both.",
            "Two things that rise and fall together are correlated. That doesn't prove one causes the other. AI finds correlations very easily, including silly ones.",
          ],
          check(
            "Why do ice cream sales and sunburns rise together?",
            "What happens in summer?",
            ["Sunny weather causes both", "Right. A hidden third thing explains the pattern."],
            ["Ice cream causes sunburns", "Ice cream doesn't affect your skin. The sun does."],
            ["Sunburns make people buy ice cream", "That's not the real reason. Weather drives both."],
          ),
        ),
        step(
          "ai",
          "🤖",
          "AI can't tell the difference by itself",
          [
            "An AI that finds patterns doesn't know which ones are causes. It might notice that students who carry bigger backpacks get better grades, but backpacks don't make you smarter (maybe older grades have more books and also more practice).",
            "People need to ask: is there a real reason, or a hidden third thing?",
          ],
          check(
            "An AI finds that people with more books at home score higher on reading tests. Does buying books guarantee higher scores?",
            "Could something else explain it?",
            ["No. Something else, like reading time, may explain it", "Right. Patterns are clues, not proof."],
            ["Yes, the pattern proves that owning books raises scores", "The pattern alone doesn't prove that."],
          ),
        ),
      ],
      activityTitle: "Cause or hidden reason?",
      activity: {
        kind: "sort",
        prompt: "For each pattern, decide: does one thing really cause the other, or is there a hidden reason or coincidence?",
        bins: [
          { id: "cause", label: "Real cause", emoji: "➡️" },
          { id: "hidden", label: "Hidden reason or coincidence", emoji: "🕵️" },
        ],
        items: [
          { id: "rain", emoji: "☔", text: "When it rains, more people carry umbrellas.", bin: "cause", why: "Rain really does cause people to bring umbrellas." },
          { id: "drown", emoji: "🏊", text: "More ice cream is sold in months when more people swim.", bin: "hidden", why: "Hot weather drives both." },
          { id: "study", emoji: "📚", text: "Students who practice spelling words get better spelling scores.", bin: "cause", why: "Practice really does improve skills." },
          { id: "shoes", emoji: "👟", text: "Kids with bigger shoe sizes know more words.", bin: "hidden", why: "Older kids have bigger feet AND know more words. Age is the hidden reason." },
          { id: "movies", emoji: "🎬", text: "Over 10 years, a town's number of rainy days went up and down along with the number of movies one actor made.", bin: "hidden", why: "A coincidence. With enough data, silly patterns show up by chance." },
          { id: "plant", emoji: "🌱", text: "Plants given water grow more than plants given none.", bin: "cause", why: "Plants need water to grow. You can test it with an experiment." },
        ],
      },
      takeaways: [
        "Things that happen together (correlation) don't always cause each other.",
        "Look for a hidden third thing, or plain coincidence.",
        "AI finds patterns easily; people must ask if they're real causes.",
      ],
    },
    {
      id: "9.5",
      number: 5,
      title: "Putting People in Boxes",
      icon: "📦",
      summary: "Decide when grouping people with AI goes too far.",
      goals: ["judge when grouping people with AI can unfairly label them"],
      steps: [
        step(
          "segments",
          "🛍️",
          "Companies group people",
          [
            "Companies use clustering to group customers, like \"bargain hunters\" or \"new parents\", to choose ads and offers.",
            "Sometimes that's helpful. Sometimes it guesses private things people never shared, or treats groups unfairly, like showing different prices to different groups.",
          ],
          check(
            "Which use of grouping people is most concerning?",
            "Which one could be unfair or invade privacy?",
            ["Charging some groups more for the same thing", "Right. Treating groups unfairly is a real risk."],
            ["Showing people who play games more ads for games", "That's mostly harmless."],
          ),
        ),
        step(
          "guess",
          "🔮",
          "Guessing private things",
          [
            "From shopping or watching patterns, AI can sometimes guess private things, like health conditions or family changes, that a person never chose to share. That raises big privacy questions.",
          ],
          check(
            "Why is it a problem when AI guesses private things from patterns?",
            "Did the person agree to share it?",
            ["People never chose to share that information", "Right. Guessing private things can invade privacy even without asking."],
            ["It isn't one: guessing from patterns is just math", "Math can still reveal private information."],
          ),
        ),
      ],
      activityTitle: "Okay or too far?",
      activity: {
        kind: "scenario",
        prompt: "Each made-up app groups people. Choose the best judgment.",
        scenes: [
          scene("music", "🎵", "A music app groups listeners who like similar songs and suggests playlists.", "Okay or too far?", ["Okay. It's low-stakes, and you can ignore it", "Right. Helpful suggestions you control are reasonable."], ["Too far. Grouping people is wrong every time", "Not always. It depends on the stakes and fairness."]),
          scene("price", "💸", "A store app shows higher prices to people in some neighborhoods for the same shoes.", "Okay or too far?", ["Too far. It's unfair based on where people live", "Right. Same product, different prices by neighborhood can be unfair."], ["Okay. Stores are allowed to set any price they want", "This can hurt some communities unfairly."]),
          scene("health", "🩺", "A shopping app guesses a customer has a health condition from what they buy, and shows ads about it.", "Okay or too far?", ["Too far. It guesses private health information", "Right. Health information is very private."], ["Okay. It's only ads, and ads can't hurt anybody", "Guessing private health info crosses a line."]),
          scene("games", "🎮", "A game groups players by skill level so matches are fair.", "Okay or too far?", ["Okay. It helps make games fair and fun", "Right. That grouping helps players."], ["Too far. How good you are at a game is private", "Skill in a game is fine to use for fair matches."]),
        ],
      },
      takeaways: [
        "AI can group people for ads, offers, and recommendations.",
        "It goes too far when it's unfair or guesses private things.",
        "Ask: is it low-stakes, fair, and something people would agree to?",
      ],
    },
  ],
};
