// Module 24: AI in Science and Nature. Content only; see core/course/types.ts for the shapes.
// Kepler-90i: found in 2017 by Shallue and Vanderburg using a neural network on NASA Kepler data.

import { check, round, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_24: CourseModuleDef = {
  number: 24,
  title: "AI in Science and Nature",
  icon: "🔭",
  question: "How does AI help scientists discover things?",
  summary: "Counting animals, listening to nature, forecasting storms, finding planets, and keeping scientists in the loop.",
  lessons: [
    {
      id: "24.1",
      number: 1,
      title: "Counting Animals",
      icon: "🦁",
      summary: "Predict how AI handles thousands of wildlife camera photos.",
      goals: ["explain how AI helps sort huge numbers of wildlife camera photos"],
      steps: [
        step(
          "traps",
          "📸",
          "Millions of photos",
          [
            "Scientists put motion-triggered cameras, called camera traps, in forests and savannas. They take millions of photos, and many are empty (just wind moving grass).",
            "AI trained on labeled photos can sort them: empty or animal, and which animal. That saves scientists huge amounts of time.",
          ],
          check(
            "Why use AI for camera trap photos?",
            "How many photos?",
            ["There are too many for people to sort quickly", "A few cameras can take millions of photos, and many show only moving grass."],
            ["Animals behave better when an AI is watching", "It's about the huge number of photos."],
          ),
        ),
        step(
          "volunteers",
          "🙋",
          "People still help",
          [
            "Volunteers around the world have helped label wildlife photos online, which gave AI its training data. Scientists still check unusual or uncertain photos.",
          ],
          check(
            "Where did the camera-trap AI's training labels come from?",
            "Someone had to label them.",
            ["Scientists and volunteers who labeled photos", "The AI needed people who already knew the animals to give it the right answers."],
            ["The animals, which labeled themselves by moving", "Ha! People did the labeling."],
          ),
        ),
      ],
      activityTitle: "Camera trap sorter",
      activity: {
        kind: "predict",
        prompt: "An AI trained on 1 million labeled savanna photos is sorting new ones. Predict what happens.",
        rounds: [
          round("zebra", "🦓", "A clear daytime photo of a zebra.", check("How does it do?", "Common and clear.", ["Very well", "It's a clear photo of an animal it has seen many times."], ["Badly", "Zebras are common in its training data."])),
          round("empty", "🌾", "A photo of just grass blowing in the wind.", check("What should it say?", "No animal.", ["Empty", "Right. Filtering out empty photos saves lots of time."], ["Lion", "There's no animal."])),
          round("rare", "🐆", "A very rare animal that appeared in only 3 training photos.", check("What might happen?", "Few examples.", ["It may be wrong, so a scientist should check", "Right. Rare species need extra checking."], ["It'll be perfect, since rare animals stand out", "Few examples means more mistakes."])),
          round("night", "🌙", "A blurry night photo of something's back half.", check("Best system design?", "Low confidence.", ["Send uncertain photos to people to check", "Right. A human checks what the AI isn't sure about."], ["Always trust the AI's guess, to save time", "Uncertain guesses need human eyes."])),
        ],
      },
      takeaways: [
        "Camera traps take millions of photos; AI helps sort them.",
        "Volunteers and scientists labeled the training data.",
        "Rare or unclear photos still need people to check.",
      ],
    },
    {
      id: "24.2",
      number: 2,
      title: "Listening to Nature",
      icon: "🐦",
      summary: "Match AI listening tools to the sounds they identify.",
      goals: ["describe how AI identifies animals from their sounds"],
      steps: [
        step(
          "sound",
          "🎧",
          "Sounds are data",
          [
            "Remember that sound is numbers (Module 2). AI can learn the patterns of bird songs, frog calls, and whale sounds from labeled recordings.",
            "Bird-ID apps can suggest which birds are singing near you. Scientists leave recorders in forests and oceans for months and use AI to find calls in the hours of audio.",
          ],
          check(
            "How can AI identify a bird from its song?",
            "Patterns in sound.",
            ["By learning each species' sounds from recordings", "People labeled the recordings, so the AI could connect each sound to a species."],
            ["By seeing the bird through a camera as it sings", "Here it only uses sound."],
          ),
        ),
        step(
          "why",
          "🌍",
          "Why it helps",
          [
            "Listening helps count animals that are hard to see, like birds in thick forest or whales deep underwater, and can warn about illegal logging or poaching by detecting chainsaws or gunshots.",
          ],
          check(
            "Why is sound helpful for studying animals?",
            "Hard to see.",
            ["Many animals are easier to hear than to see", "A bird can hide in the leaves, but its song still gives it away."],
            ["It isn't, since most animals are always silent", "Many animals are noisy."],
          ),
        ),
      ],
      activityTitle: "Match the listener",
      activity: {
        kind: "match",
        prompt: "Match each listening project to what the AI listens for.",
        pairs: [
          { id: "bird", emoji: "🐦", left: "A bird-ID app on a phone", right: "Bird songs, to suggest which species are nearby", why: "It compares the song to patterns it learned." },
          { id: "whale", emoji: "🐋", left: "Underwater microphones near shipping lanes", right: "Whale calls, so ships can slow down", why: "Protects whales from collisions." },
          { id: "chainsaw", emoji: "🪚", left: "Recorders hidden in a rainforest", right: "Chainsaw sounds that may mean illegal logging", why: "Rangers get alerts." },
          { id: "bat", emoji: "🦇", left: "Ultrasonic recorders at night", right: "Bat calls too high-pitched for humans to hear", why: "Helps count bats people can't hear." },
          { id: "frog", emoji: "🐸", left: "Recorders near wetlands in spring", right: "Frog calls, to track which species are breeding", why: "Shows how frog populations are doing." },
        ],
      },
      takeaways: [
        "AI can identify animals from their sounds.",
        "Listening helps study animals that are hard to see.",
        "It can also detect threats like illegal logging.",
      ],
    },
    {
      id: "24.3",
      number: 3,
      title: "Forecasting Storms",
      icon: "🌀",
      summary: "See how AI helps predict the weather.",
      goals: ["explain how AI uses past weather data to help make forecasts"],
      steps: [
        step(
          "forecast",
          "🌦️",
          "Learning from decades of weather",
          [
            "Traditional forecasts use physics equations run on supercomputers. Newer AI weather models learn patterns from decades of past weather data and can make some forecasts much faster.",
            "Weather services often use both together, and compare them.",
          ],
          check(
            "What do AI weather models learn from?",
            "History.",
            ["Decades of past weather data", "It looks for past days like today and learns what usually came next."],
            ["Guesses from lots of people", "They learn from recorded weather data."],
          ),
        ),
        step(
          "trust",
          "🛡️",
          "Forecasts are chances",
          [
            "A forecast is a prediction with uncertainty: \"70% chance of rain\". Rare, extreme events are hardest to predict because there are fewer past examples. Forecasters stay in charge of warnings.",
          ],
          check(
            "Why are rare extreme storms hard for AI to forecast?",
            "Training examples.",
            ["There are few past examples to learn from", "AI learns from what happened before, and extreme storms don't happen often."],
            ["Storms move too fast to leave any data", "They do, but rare ones have fewer examples."],
          ),
        ),
      ],
      activityTitle: "Storm warning",
      activity: {
        kind: "scenario",
        prompt: "Choose the best response in each made-up weather situation.",
        scenes: [
          scene("rain", "☔", "The forecast says 70% chance of rain tomorrow.", "What does that mean?", ["Rain is likely but not certain", "On 10 days like this, you'd expect rain on about 7 of them."], ["It will rain for 70% of the day", "It's the chance of rain, not how long."]),
          scene("disagree", "🔀", "An AI model and a physics model disagree about where a hurricane will go.", "What do forecasters do?", ["Look at both, and explain the uncertainty", "When two forecasts disagree, people should know that nobody is sure yet."], ["Pick the AI, because it's the newer one", "Newer isn't always right; experts compare."]),
          scene("warning", "📢", "Officials issue an evacuation order for your area.", "What should your family do?", ["Follow the official order", "Right. Official warnings come from experts looking at all the forecasts."], ["Ask a chatbot if it's really necessary", "Follow official instructions in emergencies."]),
          scene("rare", "⚡", "A forecaster sees an unusual storm pattern that looks unlike anything in recent records.", "What should they do?", ["Be extra careful: AI has seen few storms like it", "AI is weakest when something is new, so human experience matters more here."], ["Trust the AI completely, since it's usually right", "Unusual events are where AI is weakest."]),
        ],
      },
      takeaways: [
        "AI weather models learn from decades of past weather.",
        "Forecasts are chances, not promises.",
        "Rare extreme events are hardest to predict; follow official warnings.",
      ],
    },
    {
      id: "24.4",
      number: 4,
      title: "Finding Planets",
      icon: "🪐",
      summary: "Spot the dip in starlight that can mean a planet.",
      goals: ["spot the dip in a star's brightness that can mean a planet is passing in front of it"],
      steps: [
        step(
          "transit",
          "⭐",
          "A tiny dip in starlight",
          [
            "When a planet passes in front of its star, the star looks a tiny bit dimmer for a while. This is called a transit. NASA's Kepler telescope measured the brightness of about 150,000 stars, looking for these dips.",
            "The dips are tiny and easy to miss in all that data.",
          ],
          check(
            "What does a transit look like in the data?",
            "The planet blocks some light.",
            ["A small, short dip in brightness", "A planet passing in front blocks a tiny bit of the star's light for a short time."],
            ["The star gets much brighter for a bit", "The planet blocks light, so it gets dimmer."],
          ),
        ),
        step(
          "ai",
          "🤖",
          "AI finds a planet",
          [
            "In 2017, researchers trained a neural network on Kepler data to spot transits. It found a planet others had missed: Kepler-90i, making Kepler-90 the first star known to have eight planets, like our Sun.",
            "Astronomers then checked the finding carefully before announcing it.",
          ],
          check(
            "After the AI spotted Kepler-90i, what happened?",
            "Scientists check.",
            ["Astronomers checked it before announcing it", "Being careful first means people can trust the discovery later."],
            ["They announced it instantly, without checking", "Science checks first."],
          ),
        ),
      ],
      activityTitle: "Watch for the dip",
      activity: {
        kind: "sim",
        prompt: "Each frame shows a star's brightness over time. ⭐ = normal brightness, 🔅 = dimmer. Step through.",
        sim: {
          type: "stepper",
          frames: [
            { title: "Star A: steady", text: "Brightness stays the same. No sign of a planet.", grid: ["⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐"] },
            { title: "Star B: a dip", text: "Brightness drops briefly, then returns. Something may have passed in front!", grid: ["⭐ ⭐ ⭐ 🔅 🔅 ⭐ ⭐ ⭐"] },
            { title: "Star B again: it repeats", text: "The same dip happens again later, after the same amount of time. A repeating dip is a strong sign of an orbiting planet.", grid: ["⭐ 🔅 🔅 ⭐ ⭐ ⭐ 🔅 🔅"] },
            { title: "Star C: random flicker", text: "Brightness jumps around without a pattern. Could be the star itself or noise in the telescope, not a planet.", grid: ["⭐ 🔅 ⭐ ⭐ 🔅 🔅 🔅 ⭐"] },
          ],
        },
        questions: [
          round("which", "🪐", "Look at stars A, B, and C.", check("Which star most likely has a planet?", "Repeating dips.", ["Star B", "Right. Its dip repeated on a regular schedule."], ["Star A", "Star A never dimmed."], ["Star C", "Random flicker isn't a regular pattern."])),
          round("repeat", "🔁", "Star B's dip repeated.", check("Why does repeating matter?", "Orbits repeat.", ["Planets orbit, so their dips repeat", "A planet comes back around on a regular schedule. A random flicker doesn't."], ["It doesn't: one dip is as good as ten", "Repeating is key evidence."])),
          round("ai", "🤖", "Kepler measured about 150,000 stars for years.", check("Why use AI?", "So much data.", ["There's too much data to check by hand", "There are far too many stars, so AI picks out the few worth a closer look."], ["AI can see the planets directly", "It finds dips in brightness data."])),
        ],
      },
      takeaways: [
        "A planet passing its star causes a small, repeating dip in brightness.",
        "AI helped find Kepler-90i in 2017 by searching huge amounts of data.",
        "Scientists check AI findings before announcing them.",
      ],
    },
    {
      id: "24.5",
      number: 5,
      title: "Scientist in the Loop",
      icon: "🧑‍🔬",
      summary: "Decide when AI findings are ready and when they need testing.",
      goals: ["explain why AI's scientific discoveries still need testing"],
      steps: [
        step(
          "test",
          "🧪",
          "AI suggests, science tests",
          [
            "AI is great at suggesting: possible planets, possible protein shapes, possible new materials. But a suggestion isn't a discovery until it's tested and checked by other scientists.",
            "This is how science works for everyone, not just AI: claims need evidence and checking.",
          ],
          check(
            "An AI suggests a new material might conduct electricity really well. What's next?",
            "Suggestion → ?",
            ["Scientists make it and test it", "The AI only suggests. A real test shows whether the material works."],
            ["Announce a breakthrough right away", "It needs testing first."],
          ),
        ),
        step(
          "peer",
          "👥",
          "Checking each other",
          [
            "Scientists share their methods so others can check and repeat their work. That's called peer review and replication. It catches mistakes, including AI mistakes.",
          ],
          check(
            "Why do scientists share how they used AI in their research?",
            "So others can…",
            ["So others can check and repeat the work", "If others get the same result, everyone can trust it more."],
            ["To show off that they know how to use AI", "It's about letting others check."],
          ),
        ),
      ],
      activityTitle: "Ready or needs testing?",
      activity: {
        kind: "sort",
        prompt: "Is each made-up AI finding ready to treat as fact, or does it still need testing?",
        bins: [
          { id: "test", label: "Needs testing", emoji: "🧪" },
          { id: "ready", label: "Tested and confirmed", emoji: "✅" },
        ],
        items: [
          { id: "drug", emoji: "💊", text: "AI suggests a new medicine that might work", bin: "test", why: "Medicines need years of safety testing." },
          { id: "confirmed", emoji: "🪐", text: "A planet AI spotted that astronomers then confirmed with more observations", bin: "ready", why: "It was checked with more evidence." },
          { id: "material", emoji: "🔋", text: "AI predicts 1,000 possible new battery materials", bin: "test", why: "Each one has to be made and tested." },
          { id: "species", emoji: "🐞", text: "AI thinks a photo shows a never-before-seen insect", bin: "test", why: "Experts need to examine it." },
          { id: "lab", emoji: "🧬", text: "An AI-predicted protein shape that labs confirmed with experiments", bin: "ready", why: "Lab experiments confirmed it." },
        ],
      },
      takeaways: [
        "AI suggests; scientists test.",
        "A suggestion becomes a discovery only after evidence and checking.",
        "Sharing methods lets others catch mistakes, including AI mistakes.",
      ],
    },
  ],
};
