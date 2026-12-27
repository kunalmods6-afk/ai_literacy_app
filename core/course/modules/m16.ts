// Module 16: Bias and Fairness, Deeper. Content only; see core/course/types.ts for the shapes.
// Real cases in 16.3 are described from published reporting and studies (2018-2021);
// re-check wording with the team's advisor before launch.

import { check, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_16: CourseModuleDef = {
  number: 16,
  title: "Bias and Fairness, Deeper",
  icon: "⚖️",
  question: "Where does unfairness in AI come from, and how do we fix it?",
  summary: "Sources of bias, kinds of fairness, real cases, fixes, and designing for everyone.",
  lessons: [
    {
      id: "16.1",
      number: 1,
      title: "Where Bias Comes From",
      icon: "🔍",
      summary: "Trace each AI problem back to its cause.",
      goals: ["trace AI bias to its source: data, labels, design, or use"],
      steps: [
        step(
          "sources",
          "🌊",
          "Four places bias sneaks in",
          [
            "Data: the examples don't represent everyone, or they reflect unfair history. Labels: the people labeling bring their own assumptions. Design: builders choose a goal or feature that's unfair. Use: a tool built for one job gets used for a different one.",
            "Bias isn't usually on purpose. That's why it has to be looked for on purpose.",
          ],
          check(
            "A face-detection AI was trained mostly on light-skinned faces. Where did the bias come from?",
            "What was missing from the examples?",
            ["The data", "Right. The training examples didn't represent everyone."],
            ["The use", "The problem started earlier, in what it learned from."],
          ),
        ),
        step(
          "history",
          "📜",
          "Learning unfair history",
          [
            "Even accurate data can carry unfairness. If past decisions were unfair, an AI trained on them learns to repeat them, and can make them seem objective because \"the computer decided\".",
          ],
          check(
            "Why is \"the computer decided, so it's fair\" a mistake?",
            "Where did the computer learn?",
            ["Computers can learn unfair patterns from people", "If past decisions were unfair, the computer learns to repeat them."],
            ["It isn't one: a computer has no way to be unfair", "They can repeat unfairness in their data."],
          ),
        ),
      ],
      activityTitle: "Trace the cause",
      activity: {
        kind: "sort",
        prompt: "These problems are made up. Where did the bias mainly come from?",
        bins: [
          { id: "data", label: "Data", emoji: "🗃️" },
          { id: "labels", label: "Labels", emoji: "🏷️" },
          { id: "design", label: "Design", emoji: "📐" },
          { id: "use", label: "Use", emoji: "🔧" },
        ],
        items: [
          { id: "voices", emoji: "🎙️", text: "A voice assistant trained mostly on adult men's voices misunderstands kids and women more.", bin: "data", why: "The training recordings didn't represent everyone." },
          { id: "toxic", emoji: "💬", text: "Labelers marked messages written in some dialects as \"rude\" more often, even when they weren't.", bin: "labels", why: "The labelers' assumptions became the AI's lessons." },
          { id: "zip", emoji: "📮", text: "A loan AI's builders chose to use zip code, which ended up standing in for race.", bin: "design", why: "A design choice brought in unfairness." },
          { id: "essay", emoji: "📝", text: "A tool made to suggest spelling fixes is used to decide students' grades.", bin: "use", why: "It's being used for a job it wasn't built or tested for." },
          { id: "hiring", emoji: "💼", text: "A hiring AI learned from 10 years of past hires, who were mostly men.", bin: "data", why: "The data carried unfair history." },
          { id: "goal", emoji: "🎯", text: "A video app's AI was told to maximize watch time, so it pushes extreme videos.", bin: "design", why: "The goal the builders chose caused the problem." },
        ],
      },
      takeaways: [
        "Bias can come from data, labels, design, or use.",
        "AI can learn unfairness from past human decisions.",
        "Bias is usually not on purpose, so it must be looked for on purpose.",
      ],
    },
    {
      id: "16.2",
      number: 2,
      title: "Different Kinds of Fair",
      icon: "🤝",
      summary: "Wrestle with trade-offs where there's no perfect answer.",
      goals: ["compare different ideas of fairness and the trade-offs between them"],
      steps: [
        step(
          "kinds",
          "🧮",
          "Fair can mean different things",
          [
            "Same rules for everyone: everyone takes the same test. Equal results: each group gets picked at similar rates. Equal mistakes: the AI is equally accurate for every group.",
            "Researchers have shown that, in many real situations, you can't fully meet all of these at once. People have to choose, and explain why.",
          ],
          check(
            "Why is \"just make the AI fair\" harder than it sounds?",
            "Is there one definition?",
            ["Different kinds of fairness can conflict", "Right. People must decide which matters most."],
            ["Fairness is easy to measure in one number", "There are several measures, and they can disagree."],
          ),
        ),
        step(
          "equity",
          "📦",
          "Same vs what each person needs",
          [
            "Giving everyone the exact same thing isn't always fair. A ramp helps a wheelchair user reach a building that stairs block. Fairness sometimes means giving people what they need to have the same chance.",
          ],
          check(
            "A test is given only as written text. A blind student can't take it. What's fairer?",
            "Same chance to show what they know.",
            ["Offer an audio or braille version", "Right. Same test content, a way everyone can access it."],
            ["Same test for everyone, no changes", "Same format here means no chance for the blind student."],
          ),
        ),
      ],
      activityTitle: "Fairness trade-offs",
      activity: {
        kind: "scenario",
        prompt: "These situations are made up. There's rarely a perfect answer. Choose the most thoughtful one.",
        scenes: [
          scene("club", "🧪", "A science club has 20 spots. An AI picks by test score only. Students from one school, which has no science lab, rarely get in.", "What's the most thoughtful response?", ["Ask why scores differ, and add other ways to show skill", "Right. The test may measure lab access as much as talent."], ["Do nothing. Everyone took the same test, so it's fair", "Same rules can still give unequal chances."], ["Ignore the scores and pick the students randomly", "Random ignores skill and interest completely."]),
          scene("accuracy", "🎯", "An AI is 95% accurate overall, but only 70% accurate for one group.", "Is it fair?", ["Not yet. It should work well for every group", "Right. A good average can hide a big gap."], ["Yes. 95% overall is a great score for any AI", "The overall number hides unequal mistakes."]),
          scene("explain", "📢", "A team chose \"equal accuracy for all groups\" as their fairness goal.", "What should they also do?", ["Explain publicly what they chose and why", "Right. Fairness choices should be open, so people can question them."], ["Keep the choice secret so nobody complains", "Hidden fairness choices can't be checked."]),
        ],
      },
      takeaways: [
        "Fair can mean same rules, equal results, or equal accuracy.",
        "These can conflict, so people must choose and explain why.",
        "Sometimes fairness means giving people what they need for an equal chance.",
      ],
    },
    {
      id: "16.3",
      number: 3,
      title: "Real Cases",
      icon: "📰",
      summary: "Connect real AI bias cases to their causes.",
      goals: ["connect real cases of AI bias to their causes"],
      steps: [
        step(
          "real",
          "📰",
          "This really happens",
          [
            "AI bias isn't just a what-if. Researchers and reporters have found it in hiring tools, face analysis, health care, and speech recognition.",
            "In several of these cases, the companies changed or stopped using the tools after the problems were found. That's why testing and speaking up matter.",
          ],
          check(
            "What often happened after these biases were publicly found?",
            "Did finding them help?",
            ["Companies fixed or stopped using the tools", "Right. Finding bias is the first step to fixing it."],
            ["Nothing ever changed after people found out", "In many cases, tools were fixed or dropped."],
          ),
        ),
        step(
          "proxy",
          "🎭",
          "Stand-ins",
          [
            "A common cause: the AI measures something that stands in for what we care about, called a proxy. Measuring \"how much money was spent on someone's health care\" isn't the same as \"how sick they are\", if some groups had less access to care.",
          ],
          check(
            "Why can using past health spending to predict who's sick be unfair?",
            "Does everyone get the same access to care?",
            ["Groups with less care spent less, even when sick", "Right. The proxy hid their real needs."],
            ["It isn't: spending is a perfect measure of sickness", "Spending also depends on access to care."],
          ),
        ),
      ],
      activityTitle: "Match case to cause",
      activity: {
        kind: "match",
        prompt: "Match each real case to the main cause of its bias.",
        pairs: [
          { id: "amazon", emoji: "💼", left: "A hiring tool (reported in 2018) learned to rate résumés that mentioned \"women's\" lower. The company stopped using it.", right: "Trained on years of résumés from a mostly male workforce", why: "The data carried past hiring patterns." },
          { id: "shades", emoji: "👤", left: "The Gender Shades study (2018) found face-analysis tools made far more mistakes on darker-skinned women than lighter-skinned men.", right: "Test and training images didn't represent everyone well", why: "Underrepresented groups got worse results." },
          { id: "health", emoji: "🏥", left: "A 2019 study found a hospital algorithm referred Black patients for extra care less often than equally sick white patients.", right: "Used past health-care spending as a stand-in for how sick people were", why: "Less access to care meant lower spending, which hid real needs." },
          { id: "speech", emoji: "🎙️", left: "A 2020 study found five major speech-recognition systems made about twice as many errors for Black speakers as for white speakers.", right: "Not enough training speech from Black speakers and their ways of speaking", why: "Voices missing from the data got more mistakes." },
          { id: "crop", emoji: "🖼️", left: "A social media photo-cropping tool sometimes favored white faces when choosing what to show. The company removed it in 2021.", right: "A design that let the AI decide what part of a photo mattered", why: "The company decided people should choose their own crops." },
        ],
      },
      takeaways: [
        "AI bias has been found in hiring, face analysis, health care, and speech tools.",
        "Causes include unrepresentative data and proxies that stand in for what matters.",
        "Testing and speaking up led to tools being fixed or dropped.",
      ],
    },
    {
      id: "16.4",
      number: 4,
      title: "Fixing Bias",
      icon: "🛠️",
      summary: "Choose the best fix for each biased AI.",
      goals: ["choose a fix for biased AI: better data, a human check, a design change, or not building it"],
      steps: [
        step(
          "fixes",
          "🧰",
          "A toolbox of fixes",
          [
            "Better data: add examples from groups that were missing. Better design: remove unfair features and proxies. Human checks: people review important decisions. Ongoing testing: keep auditing after launch.",
            "And sometimes the best fix is not to build or use the AI at all.",
          ],
          check(
            "A voice assistant works worse for kids because there were few kids' voices in training. Best fix?",
            "What was missing?",
            ["Add more kids' voices, with permission", "Right. Fill in the missing data."],
            ["Tell kids to talk more like adults do", "The tool should adapt to people, not the other way around."],
          ),
        ),
        step(
          "never",
          "🛑",
          "When not to build",
          [
            "Some uses are so risky or unfair that no fix makes them okay, like using AI to guess if someone is a criminal from their face. Saying no is a valid choice.",
          ],
          check(
            "A company wants AI to guess people's personality from photos of their faces. What's the best response?",
            "Does a face show personality?",
            ["Don't build it. It could harm people", "There's no good evidence that a face shows personality, so people would be judged on a guess."],
            ["Build it now, then fix the bias later", "Some ideas are flawed from the start."],
          ),
        ),
      ],
      activityTitle: "Pick the fix",
      activity: {
        kind: "scenario",
        prompt: "Each made-up AI has a bias problem. Choose the best fix.",
        scenes: [
          scene("skin", "🩹", "A skin-condition app was trained mostly on photos of light skin and misses problems on darker skin.", "Best fix?", ["Add many more examples of darker skin", "Right. Fix the missing data, with experts."], ["Add a note: \"works best on light skin\"", "That warns people but doesn't fix it."]),
          scene("zip", "📮", "A loan AI uses zip code, which stands in for race.", "Best fix?", ["Remove it, and test for other stand-ins", "Right. Remove the proxy and keep auditing."], ["Keep it, since it improves the accuracy", "Accuracy built on unfairness isn't acceptable."]),
          scene("discipline", "🏫", "A school AI flags students for discipline, and flags some groups much more for the same behavior.", "Best fix?", ["Let humans handle it, with clear, fair rules", "Right. The stakes are too high for a biased tool."], ["Use it more often so that it learns faster", "More use spreads the harm."]),
          scene("after", "📈", "A fixed AI passed a fairness test at launch.", "What now?", ["Keep testing it, because things change", "Right. Fairness needs ongoing checks."], ["Never test it again, because it passed", "New data and new users can bring new problems."]),
        ],
      },
      takeaways: [
        "Fixes include better data, better design, human checks, and ongoing tests.",
        "Some AI ideas shouldn't be built at all.",
        "Fairness needs checking after launch, not just before.",
      ],
    },
    {
      id: "16.5",
      number: 5,
      title: "Built for Everyone?",
      icon: "♿",
      summary: "Judge whether tools work for people with different needs.",
      goals: ["judge whether a technology works for people with disabilities, different accents, or older devices"],
      steps: [
        step(
          "access",
          "♿",
          "Accessibility",
          [
            "Accessibility means people with disabilities can use a tool fully. AI can help a lot, with captions, screen readers, and image descriptions. But AI can also leave people out, like voice-only controls for someone who can't speak, or face unlock that fails for some faces.",
          ],
          check(
            "A new app can ONLY be controlled by voice. Who is left out?",
            "Who can't use voice easily?",
            ["People who can't speak", "Right. Always offer more than one way."],
            ["Nobody, since it's simple", "Voice-only design leaves some people out."],
          ),
        ),
        step(
          "devices",
          "📱",
          "Not everyone has the newest phone",
          [
            "Tools that only work on the newest phones or fast internet leave out people with older devices or slow connections, often families with less money or in rural areas.",
          ],
          check(
            "An educational AI app needs the newest phone and very fast internet. What's the problem?",
            "Who can't use it?",
            ["Students with older phones are left out", "Right. Design for the devices people really have."],
            ["There isn't one: everyone has a new phone", "Many people don't."],
          ),
        ),
      ],
      activityTitle: "Works for everyone?",
      activity: {
        kind: "sort",
        prompt: "Does each made-up design work for everyone, or leave some people out?",
        bins: [
          { id: "everyone", label: "Works for everyone", emoji: "🌍" },
          { id: "leaves", label: "Leaves people out", emoji: "🚪" },
        ],
        items: [
          { id: "captions", emoji: "💬", text: "Videos with captions AND audio", bin: "everyone", why: "People can read or listen." },
          { id: "voiceonly", emoji: "🗣️", text: "A smart speaker with no buttons or app, voice only", bin: "leaves", why: "People who can't speak, or have speech differences, can't use it." },
          { id: "options", emoji: "🔓", text: "Face unlock with a PIN code as a backup", bin: "everyone", why: "If face unlock fails, there's another way in." },
          { id: "colorOnly", emoji: "🟥", text: "A game where red means danger and green means safe, with no other clues", bin: "leaves", why: "Many people are color-blind. Add shapes or symbols too." },
          { id: "offline", emoji: "📶", text: "A learning app that also works offline on older phones", bin: "everyone", why: "Works for people with older devices and slow internet." },
          { id: "tiny", emoji: "🔍", text: "An app with tiny text that can't be enlarged", bin: "leaves", why: "People with low vision can't read it." },
        ],
      },
      takeaways: [
        "AI can greatly help accessibility, or leave people out.",
        "Offer more than one way to use a tool.",
        "Design for the devices and connections people really have.",
      ],
    },
  ],
};
