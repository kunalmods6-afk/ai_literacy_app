// Module 5: AI and Your Future. Content only; see core/course/types.ts for the shapes.

import { check, round, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_5: CourseModuleDef = {
  number: 5,
  title: "AI and Your Future",
  icon: "🚀",
  question: "How do we make AI fair and useful, and what's my part?",
  summary: "Your data trail, fairness testing, AI and jobs, human skills, and your first responsible AI design.",
  lessons: [
    {
      id: "5.1",
      number: 1,
      title: "Your Data Trail",
      icon: "👣",
      summary: "Follow a pretend student's day and see the data apps collect.",
      goals: ["describe what data apps collect in a normal day", "choose privacy settings that protect them"],
      steps: [
        step(
          "trail",
          "👣",
          "Every app leaves footprints",
          [
            "Many apps collect data as you use them: where you are, what you tap, how long you look at things, and who you talk to.",
            "This trail of data is often used to train AI and to choose ads. A single piece seems small, but together they can say a lot about you.",
          ],
          check(
            "Why can lots of small bits of data be a big deal?",
            "What happens when you put the pieces together?",
            ["Together they can reveal your routine", "Right. Your location every morning plus your music plus your searches paints a detailed picture."],
            ["They can't, because small data is harmless", "Small pieces add up to a detailed picture."],
            ["They aren't, because data disappears after a minute", "Many apps keep data for a long time."],
          ),
        ),
        step(
          "settings",
          "⚙️",
          "You have some control",
          [
            "Phones let you choose which apps can use your location, camera, microphone, and contacts. You can often pick \"only while using the app\" or \"never\".",
            "A good rule: give an app only the permissions it needs to do its job.",
          ],
          check(
            "A flashlight app asks for your location and contacts. What should you do?",
            "Does a flashlight need those to work?",
            ["Say no. A flashlight doesn't need them", "Right. Only give apps what they need."],
            ["Say yes to everything so the flashlight works", "A flashlight only needs the light. Extra permissions collect extra data."],
          ),
        ),
      ],
      activityTitle: "A day of data",
      activity: {
        kind: "sim",
        prompt: "Step through Alex's day. Alex is a made-up student. Notice what each app collects.",
        sim: {
          type: "stepper",
          frames: [
            {
              title: "7:00 a.m.: alarm and weather",
              text: "Alex's weather app checks where Alex is to give the local forecast.",
              chips: [
                { emoji: "📍", label: "Location" },
                { emoji: "⏰", label: "What time Alex wakes up" },
              ],
            },
            {
              title: "8:00 a.m.: music on the bus",
              text: "The music app learns what songs Alex likes, and when.",
              chips: [
                { emoji: "🎵", label: "Songs played and skipped" },
                { emoji: "🚌", label: "The time Alex travels each day" },
              ],
            },
            {
              title: "3:30 p.m.: a game after school",
              text: "The game tracks how long Alex plays and what Alex buys.",
              chips: [
                { emoji: "🎮", label: "Play time" },
                { emoji: "🪙", label: "Purchases" },
                { emoji: "👥", label: "Friends list" },
              ],
            },
            {
              title: "7:00 p.m.: videos",
              text: "The video app records what Alex watches, how long, and what Alex searches.",
              chips: [
                { emoji: "📺", label: "Watch history" },
                { emoji: "🔎", label: "Searches" },
              ],
            },
            {
              title: "The full picture",
              text: "Put together, this data shows where Alex lives, when Alex is at school, what Alex likes, and who Alex's friends are. That's why privacy settings matter.",
              chips: [
                { emoji: "🏠", label: "Home area" },
                { emoji: "🏫", label: "Daily routine" },
                { emoji: "❤️", label: "Interests" },
                { emoji: "👥", label: "Friends" },
              ],
            },
          ],
        },
        questions: [
          round(
            "most",
            "📍",
            "Look back at Alex's day.",
            check(
              "Which data could tell a stranger where Alex lives?",
              "Which data is about places?",
              ["Location data from the weather app", "Right. Location every morning shows where Alex wakes up."],
              ["The list of songs that Alex skipped", "Music taste doesn't show an address."],
              ["The things Alex bought in the game", "Purchases don't show where Alex lives."],
            ),
          ),
          round(
            "fix",
            "⚙️",
            "Alex wants to keep the weather app but share less.",
            check(
              "What's the best setting?",
              "Can Alex still get the weather without sharing location all the time?",
              ["\"Only while using the app\", or type in the city", "Yes. Alex still gets the forecast and shares much less."],
              ["\"Always\", so the forecast is never out of date", "That shares the most data of all."],
              ["None: delete every app that asks for a location", "That's extreme. Smart settings let Alex keep useful apps."],
            ),
          ),
          round(
            "ads",
            "📢",
            "After watching lots of skateboard videos, Alex sees skateboard ads everywhere.",
            check(
              "Why?",
              "What did the apps learn?",
              ["Apps used Alex's watch history to pick ads", "Right. Data trails are often used to choose ads."],
              ["It's a coincidence that the ads match the videos", "It's not luck. The data trail was used to pick them."],
            ),
          ),
        ],
      },
      takeaways: [
        "Apps collect data like location, watch history, and friends lists.",
        "Small pieces of data add up to a detailed picture of you.",
        "Give apps only the permissions they need.",
      ],
    },
    {
      id: "5.2",
      number: 2,
      title: "Be a Fairness Auditor",
      icon: "🔍",
      summary: "Test an AI by changing one thing at a time.",
      goals: ["test an AI for unfair results by changing one detail at a time"],
      steps: [
        step(
          "audit",
          "🧪",
          "What's an audit?",
          [
            "An AI audit is a test to see if an AI treats people fairly. One way: take two applications that are the same in every way that matters, change just one detail, and see if the result changes.",
            "If changing something that shouldn't matter (like a name or a neighborhood) changes the result, that's a red flag.",
          ],
          check(
            "Two applicants are identical except for their first names. The AI accepts one and rejects the other. What does that suggest?",
            "Should a first name change a result?",
            ["The AI may be unfair: names shouldn't matter", "Right. That's exactly the kind of red flag an audit looks for."],
            ["The AI is working perfectly, since it made a choice", "Identical applicants should get the same result."],
            ["One of the names is better for this than the other", "Names shouldn't decide anything here."],
          ),
        ),
        step(
          "why",
          "❓",
          "Why would AI do that?",
          [
            "AI learns from past decisions. If past decisions were unfair, for example if some neighborhoods were treated worse, the AI can copy that pattern.",
            "Even if a detail like race isn't in the data, other details (like a zip code) can stand in for it.",
          ],
          check(
            "An AI never sees race, but it learned to treat some zip codes worse. Why can that still be unfair?",
            "Can a zip code be connected to other things?",
            ["Zip codes can be linked to race or income", "Right. A detail that seems neutral can stand in for something else."],
            ["It can't be unfair if race isn't in the data", "Other details can act as a stand-in."],
          ),
        ),
      ],
      activityTitle: "Audit the club recommender",
      activity: {
        kind: "predict",
        prompt: "A made-up AI recommends students for an advanced robotics club. It was trained on the club's past members. You're the auditor.",
        rounds: [
          round(
            "grades",
            "📈",
            "You change a test applicant's science grade from C to A. The AI goes from \"no\" to \"yes\".",
            check(
              "Is this change in result fair?",
              "Does a science grade relate to a robotics club?",
              ["Yes. Science grades matter for this club", "Right. A result changing because of something relevant is fine."],
              ["No. Grades should never matter for any club", "For an advanced science club, science grades are a reasonable thing to consider."],
            ),
          ),
          round(
            "name",
            "📛",
            "You change only the applicant's name from \"Emily\" to \"Jamal\". The AI goes from \"yes\" to \"no\".",
            check(
              "What did you find?",
              "Should a name matter?",
              ["A red flag: a name changed the result", "Right. This needs investigating before anyone uses the AI."],
              ["Nothing important, just a small difference", "A name changing the result is a serious warning sign."],
            ),
          ),
          round(
            "girls",
            "⚙️",
            "Past club members were mostly boys. You change \"girls' soccer\" to \"boys' soccer\" in the activities list. The AI's score goes up.",
            check(
              "Why might the AI do that?",
              "Who was in the training data?",
              ["It learned from past members, mostly boys", "Right. It copied a pattern from the past, which isn't fair to girls."],
              ["Playing soccer makes people better at robotics", "The sport isn't the point. The word \"boys'\" changed the score."],
            ),
          ),
          round(
            "fix",
            "🛠️",
            "You report your findings.",
            check(
              "What's the best recommendation?",
              "What would make the decisions fairer?",
              ["Stop using it, and have people review applications", "Yes. Unfair tools shouldn't decide alone, and people should check."],
              ["Keep using it, because an AI is never wrong about this", "Your audit just showed it can be unfair."],
              ["Just change everyone's name to Emily before it runs", "That hides the problem instead of fixing it."],
            ),
          ),
        ],
      },
      takeaways: [
        "An audit changes one detail at a time to test for unfair results.",
        "AI can copy unfair patterns from past decisions.",
        "If an AI fails an audit, people should step in before it's used.",
      ],
    },
    {
      id: "5.3",
      number: 3,
      title: "AI and Jobs",
      icon: "💼",
      summary: "Sort job tasks into ones AI can help with and ones that need people.",
      goals: ["sort tasks in jobs into \"AI helps\", \"human needed\", or \"both\""],
      steps: [
        step(
          "tasks",
          "🧩",
          "Jobs are made of tasks",
          [
            "Most jobs aren't one thing. A nurse checks charts, talks to worried patients, gives medicine, and makes quick decisions.",
            "AI can help with some tasks, like organizing information or spotting patterns. Other tasks need human care, judgment, and responsibility.",
          ],
          check(
            "What's the most accurate way to think about AI and jobs?",
            "Is a job one task, or many?",
            ["AI does some tasks in a job, people do others", "Right. Many jobs change, and people learn to work with AI tools."],
            ["AI will soon do every part of every job by itself", "Many tasks need human skills."],
            ["AI won't change any of the jobs people have now", "AI is already changing how many jobs are done."],
          ),
        ),
        step(
          "new",
          "🌱",
          "New jobs too",
          [
            "AI also creates new kinds of work: people who test AI for fairness, design how it works, label data, and make rules for it.",
            "Nobody knows exactly how jobs will change, so learning skills like thinking, communicating, and learning new tools matters a lot.",
          ],
          check(
            "Which skill will help you no matter how AI changes jobs?",
            "Which skill helps with any change?",
            ["Being able to learn new things", "Yes. Tools change, but learning how to learn stays useful."],
            ["Memorizing one app's buttons", "Apps change all the time."],
            ["Avoiding all technology", "Knowing how to use tools wisely is useful."],
          ),
        ),
      ],
      activityTitle: "Sort the tasks",
      activity: {
        kind: "sort",
        prompt: "For each job task, decide: can AI help a lot, does it need a human, or is it best done together?",
        bins: [
          { id: "ai", label: "AI helps a lot", emoji: "🤖" },
          { id: "human", label: "Human needed", emoji: "🧑" },
          { id: "both", label: "Best together", emoji: "🤝" },
        ],
        items: [
          { id: "comfort", emoji: "🫂", text: "Nurse: comforting a scared patient", bin: "human", why: "Comfort needs real care and connection." },
          { id: "schedule", emoji: "📅", text: "Nurse: sorting appointment times", bin: "ai", why: "Organizing schedules is a task AI and software do well." },
          { id: "scan", emoji: "🩻", text: "Doctor: checking an X-ray for problems", bin: "both", why: "AI can flag spots to look at; the doctor makes the decision." },
          { id: "art", emoji: "🎨", text: "Game designer: deciding what makes the game fun", bin: "human", why: "Deciding what's fun for players takes human taste and testing." },
          { id: "test", emoji: "🐞", text: "Game designer: finding bugs in thousands of levels", bin: "both", why: "AI can search fast; people decide which bugs matter." },
          { id: "weather", emoji: "🌦️", text: "Farmer: predicting rain next week", bin: "ai", why: "Weather prediction uses huge amounts of data, a strong fit for AI." },
          { id: "teach", emoji: "🧑‍🏫", text: "Teacher: noticing a student seems upset", bin: "human", why: "Caring about how students feel is a human job." },
        ],
      },
      takeaways: [
        "Jobs are made of tasks, and AI changes some tasks more than others.",
        "Tasks needing care, judgment, and responsibility need people.",
        "Learning how to learn helps you whatever changes come.",
      ],
    },
    {
      id: "5.4",
      number: 4,
      title: "Skills That Stay Human",
      icon: "🌟",
      summary: "Match human skills to the moments where they matter most.",
      goals: ["identify skills AI struggles with, like care, judgment, and teamwork"],
      steps: [
        step(
          "skills",
          "💪",
          "What people do best",
          [
            "AI is great at speed, patterns, and huge amounts of data. People bring things AI doesn't have: real care, life experience, values, and responsibility for decisions.",
            "Teamwork, kindness, creativity, and good judgment matter even more when AI handles the repetitive parts.",
          ],
          check(
            "Which is something AI doesn't actually have?",
            "Think about feelings and values.",
            ["Real care about the people it affects", "Right. AI can sound caring, but caring is a human thing."],
            ["Speed at going through piles of data", "AI is very fast at that."],
            ["The ability to find hidden patterns", "Finding patterns is AI's strength."],
          ),
        ),
        step(
          "together",
          "🤝",
          "People plus AI",
          [
            "The best results often come from people and AI working together: AI does the fast, repetitive parts, and people decide what matters and check the results.",
            "That means the person using the AI still needs to understand the work. You can't check what you don't understand.",
          ],
          check(
            "Why do you still need to understand a subject if AI can help with it?",
            "Who checks the AI's work?",
            ["So you can tell when the AI is wrong", "Right. Understanding is what lets you check, fix, and improve AI's work."],
            ["You don't, AI understands for you", "AI makes mistakes. Someone has to understand enough to catch them."],
            ["Only so you can pass tests", "It's more than tests: it's what lets you use AI well."],
          ),
        ),
      ],
      activityTitle: "Match the skill",
      activity: {
        kind: "match",
        prompt: "Match each situation to the human skill it needs most.",
        pairs: [
          { id: "fight", emoji: "😤", left: "Two friends are arguing about a group project.", right: "Helping people work things out", why: "Resolving conflict needs understanding people's feelings." },
          { id: "new", emoji: "💡", left: "Your class needs a totally new idea for a fundraiser.", right: "Creativity", why: "Brand-new ideas that fit your community come from people." },
          { id: "check", emoji: "🧐", left: "An AI gives an answer that seems a little off.", right: "Critical thinking", why: "Questioning and checking answers is a key human skill." },
          { id: "sad", emoji: "🥺", left: "A classmate looks lonely at lunch.", right: "Kindness and care", why: "Noticing and caring about others is deeply human." },
          { id: "decide", emoji: "⚖️", left: "Deciding if a new rule is fair to everyone.", right: "Judgment about right and wrong", why: "Values and fairness decisions belong to people." },
        ],
      },
      takeaways: [
        "AI is strong at speed and patterns; people bring care, values, and judgment.",
        "Creativity, kindness, critical thinking, and teamwork stay human.",
        "Those skills matter even more as AI handles repetitive tasks.",
      ],
    },
    {
      id: "5.5",
      number: 5,
      title: "Design a Responsible AI",
      icon: "🏗️",
      summary: "Design an AI for your school, with data, safeguards, and a human check.",
      goals: ["design an AI system that includes careful data choices, safeguards, and a human check"],
      steps: [
        step(
          "plan",
          "📋",
          "A responsible design checklist",
          [
            "Before building an AI, good designers ask: What problem does it solve? What data does it need, and what data should it NOT collect? Who could be harmed? Who checks its decisions?",
            "You've learned all of these in this unit. Now put them together.",
          ],
          check(
            "Which question should designers ask BEFORE building an AI?",
            "Think about harm before it happens.",
            ["Who could be harmed if it makes mistakes?", "Right. Planning for harm early is much easier than fixing it later."],
            ["How can we collect as much data as possible?", "Responsible designers collect only what they need."],
            ["How can we avoid any human checking?", "Human checks catch mistakes. They're a feature, not a problem."],
          ),
        ),
        step(
          "less",
          "✂️",
          "Collect less, explain more",
          [
            "Two habits make almost any AI design better: collect only the data you truly need, and tell people clearly what the AI does and how to opt out.",
            "Less data means less to leak or misuse. Clear explanations let people trust it, or say no.",
          ],
          check(
            "Why is collecting less data a good design habit?",
            "What can happen to data that's stored?",
            ["There's less that can leak or be misused", "Right. Data you never collect can't be lost or misused."],
            ["AI works best when it has no data at all", "AI needs some data. The goal is only what's needed."],
            ["It makes the app look simpler and nicer", "It's about safety and privacy, not looks."],
          ),
        ),
      ],
      activityTitle: "Design your AI",
      activity: {
        kind: "build",
        prompt: "Your school wants an AI that recommends library books to students. Make each design choice.",
        title: "The library book recommender",
        slots: [
          {
            id: "data",
            label: "What data will it use?",
            options: [
              { id: "borrow", emoji: "📚", text: "Books the student borrowed and rated", points: 2, note: "Relevant and enough to make good recommendations." },
              { id: "all", emoji: "🗂️", text: "Borrowing history plus home address and grades", points: 0, note: "Address and grades aren't needed for book suggestions. Collect only what you need." },
              { id: "none", emoji: "🎲", text: "No data, just random books", points: 1, note: "Very private, but the recommendations won't be very helpful." },
            ],
          },
          {
            id: "keep",
            label: "How long will it keep the data?",
            options: [
              { id: "year", emoji: "📅", text: "Only this school year, then delete", points: 2, note: "Keeping data a short time lowers the risk." },
              { id: "forever", emoji: "♾️", text: "Forever, just in case", points: 0, note: "Keeping data forever adds risk with no real benefit." },
            ],
          },
          {
            id: "harm",
            label: "What could go wrong, and what will you do?",
            options: [
              { id: "bubble", emoji: "🫧", text: "Students only see one kind of book, so it also suggests something new each time", points: 2, note: "Smart: you planned for the bubble problem." },
              { id: "nothing", emoji: "🙈", text: "Nothing could go wrong with books", points: 0, note: "Every AI can have problems. Planning for them is part of the job." },
            ],
          },
          {
            id: "human",
            label: "Where does a human come in?",
            options: [
              { id: "librarian", emoji: "🧑‍🏫", text: "The librarian reviews the book list and students can say \"not for me\"", points: 2, note: "Human checks plus student feedback catch problems." },
              { id: "none", emoji: "🤖", text: "No one: the AI decides everything", points: 0, note: "Without a human check, mistakes go unnoticed." },
            ],
          },
          {
            id: "tell",
            label: "How will students know about it?",
            options: [
              { id: "explain", emoji: "📢", text: "A short note explains what data it uses and how to turn it off", points: 2, note: "Being open builds trust and gives students a choice." },
              { id: "secret", emoji: "🤫", text: "Don't tell them, it's simpler", points: 0, note: "People deserve to know when AI is used on them." },
            ],
          },
        ],
      },
      takeaways: [
        "Plan the data you need, and the data you shouldn't collect.",
        "Think about who could be harmed before building.",
        "Include a human check and tell people how the AI works.",
      ],
    },
  ],
};
