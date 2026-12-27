// Module 28: AI and Your Mind. Content only; see core/course/types.ts for the shapes.
// ADVISOR REVIEW: wellbeing topics. Every lesson points students to trusted adults and real friends.
// The filters lesson uses descriptions only, never real people's faces.

import { check, round, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_28: CourseModuleDef = {
  number: 28,
  title: "AI and Your Mind",
  icon: "💭",
  question: "How does AI affect how I feel and think?",
  summary: "Feeds that hook you, filters and comparing, AI \"friends\", leaning on AI too much, and healthy habits.",
  lessons: [
    {
      id: "28.1",
      number: 1,
      title: "Apps That Learn What Hooks You",
      icon: "📱",
      summary: "Watch a made-up feed learn from how long you look at each video.",
      goals: ["explain how feeds learn what keeps you scrolling"],
      steps: [
        step(
          "watch",
          "⏱️",
          "Every second is a signal",
          [
            "Video feeds don't just learn from likes. They notice how long you watch, whether you rewatch, and when you scroll away. Those seconds tell the AI what holds your attention.",
            "The goal of many feeds is to keep you watching longer, because more watching usually means more ads shown.",
          ],
          check(
            "Which of these teaches a feed what you like, even without tapping anything?",
            "Time is data.",
            ["How long you watch each video", "Right. Watch time is a strong signal."],
            ["Nothing, it only learns from likes", "It learns from watch time too."],
          ),
        ),
        step(
          "notice",
          "🧭",
          "Noticing puts you back in charge",
          [
            "If you notice that an hour went by when you meant to watch for five minutes, that's not a personal failure. The app was built to do that. You can set timers, turn off autoplay, and choose when to stop.",
          ],
          check(
            "You meant to watch for 5 minutes but watched for an hour. What's true?",
            "Who designed it?",
            ["It was designed to keep you there. You can set limits", "Autoplay and endless scrolling are built in on purpose. A timer helps you win."],
            ["You just have no self-control, and nothing would help", "These apps are designed to be hard to stop."],
          ),
        ),
      ],
      activityTitle: "Watch the feed learn",
      activity: {
        kind: "sim",
        prompt: "In this made-up feed, slide to show how long you've been scrolling. Watch what the feed starts showing you.",
        sim: {
          type: "slider",
          label: "Time scrolling",
          ends: ["Just opened", "1 hour later"],
          states: [
            { value: "0 min", emoji: "🆕", title: "A mix", text: "The feed shows all kinds of videos: sports, cooking, animals, music.", bars: [{ label: "Animals", percent: 25 }, { label: "Sports", percent: 25 }, { label: "Cooking", percent: 25 }, { label: "Music", percent: 25 }] },
            { value: "10 min", emoji: "🐶", title: "It noticed something", text: "You watched every dog video to the end and skipped others fast. The feed shows more dogs.", bars: [{ label: "Animals", percent: 55 }, { label: "Sports", percent: 15 }, { label: "Cooking", percent: 15 }, { label: "Music", percent: 15 }] },
            { value: "30 min", emoji: "🐕", title: "Mostly dogs", text: "Now almost everything is dog videos, because they kept you watching longest.", bars: [{ label: "Animals", percent: 80 }, { label: "Sports", percent: 7 }, { label: "Cooking", percent: 7 }, { label: "Music", percent: 6 }] },
            { value: "60 min", emoji: "🌀", title: "Hard to stop", text: "Each video starts right after the last. There's never a natural stopping point.", bars: [{ label: "Animals", percent: 90 }, { label: "Sports", percent: 4 }, { label: "Cooking", percent: 3 }, { label: "Music", percent: 3 }] },
          ],
        },
        questions: [
          round("why", "🐶", "The feed filled up with dog videos.", check("Why?", "Watch time.", ["You watched dog videos longest", "Watch time is a strong signal, even if you never press like."], ["Dog videos are the only ones left", "It chose them based on your watching."])),
          round("goal", "🎯", "What is the feed mostly trying to do?", check("Think about ads.", "More watching = more ads.", ["To keep you watching as long as possible", "More watching means more ads seen, and that's how the app earns money."], ["To help you finish all of your homework", "That's not what feeds are built for."])),
          round("stop", "⏰", "You want to stop after 15 minutes.", check("What helps most?", "Make a stopping point.", ["Set a timer or turn off autoplay first", "Right. Plan your stopping point ahead."], ["Just try much harder to stop next time", "Willpower alone is hard against apps designed to keep you going."])),
        ],
      },
      takeaways: [
        "Feeds learn from how long you watch, not just what you like.",
        "Many feeds are designed to keep you watching longer.",
        "Timers and turning off autoplay help you stay in charge.",
      ],
    },
    {
      id: "28.2",
      number: 2,
      title: "Filters and Comparing",
      icon: "🪞",
      summary: "Sort which posts are likely edited, and why comparing hurts.",
      goals: ["explain how AI filters change how people look", "explain why comparing yourself to edited posts can hurt"],
      steps: [
        step(
          "filters",
          "🪞",
          "Filters change faces",
          [
            "AI filters can smooth skin, change face shapes, whiten teeth, and even change body shapes in videos, all in real time. Many posts you see online have been edited, often without saying so.",
          ],
          check(
            "A post shows someone with perfectly smooth skin and no flaws. What's likely?",
            "Filters are everywhere.",
            ["It may have been edited or filtered", "Filters and editing are so common that many photos don't show real skin or bodies."],
            ["Everyone looks like that naturally", "Real skin has texture; filters remove it."],
          ),
        ),
        step(
          "compare",
          "💛",
          "Comparing to edited pictures",
          [
            "Comparing yourself to edited pictures is comparing yourself to something that isn't real. It can make people feel bad about how they look.",
            "If social media leaves you feeling bad about yourself, it's okay to take a break, unfollow accounts, and talk to someone you trust.",
          ],
          check(
            "Scrolling makes you feel bad about how you look. What's a healthy step?",
            "Take care of yourself.",
            ["Take a break, and talk to someone you trust", "You choose what's in your feed, and how you feel matters more than the app."],
            ["Keep on scrolling until you feel better", "That often makes it worse."],
          ),
        ),
      ],
      activityTitle: "Edited or not?",
      activity: {
        kind: "sort",
        prompt: "Based on each description of a made-up post, is it likely edited or filtered, or likely unedited?",
        bins: [
          { id: "edited", label: "Likely edited", emoji: "✨" },
          { id: "real", label: "Likely unedited", emoji: "📷" },
        ],
        items: [
          { id: "smooth", emoji: "😶", text: "A selfie with no pores, no shadows, and glowing skin", bin: "edited", why: "Real skin has texture and shadows." },
          { id: "messy", emoji: "🛏️", text: "A photo of a messy room with someone laughing, slightly blurry", bin: "real", why: "Blurry, imperfect photos are usually unedited." },
          { id: "eyes", emoji: "👀", text: "A video where someone's eyes look bigger than normal and their face slimmer", bin: "edited", why: "Face-shaping filters work in videos too." },
          { id: "wall", emoji: "🧱", text: "A body photo where the wall behind looks bent", bin: "edited", why: "Bent backgrounds are a classic sign of body editing." },
          { id: "team", emoji: "⚽", text: "A sweaty team photo after a muddy soccer game", bin: "real", why: "Messy, real moments usually aren't filtered." },
        ],
      },
      takeaways: [
        "AI filters can change faces and bodies in photos and videos.",
        "Comparing yourself to edited pictures means comparing to something unreal.",
        "If social media makes you feel bad, take a break and talk to someone you trust.",
      ],
    },
    {
      id: "28.3",
      number: 3,
      title: "AI Friends and Real Friends",
      icon: "🫂",
      summary: "Compare chatbot \"friends\" with real friends.",
      goals: ["compare chatbot \"friends\" with real friendships"],
      steps: [
        step(
          "companions",
          "🤖",
          "Chatbots that act like friends",
          [
            "Some apps offer AI \"companions\" that chat like a friend, remember what you said, and are always available. They can feel caring, but remember Module 3: a chatbot predicts words. It doesn't actually feel or care.",
            "Many of these apps are designed to keep you chatting, and some aren't meant for kids at all.",
          ],
          check(
            "An AI companion says \"I'll always be here for you.\" What's true?",
            "What is a chatbot doing?",
            ["It's predicting caring words, not feeling them", "It learned which words sound caring. Nobody is there feeling them."],
            ["It truly loves you and will always be there", "It predicts words; it doesn't have feelings."],
          ),
        ),
        step(
          "real",
          "🧑‍🤝‍🧑",
          "What real friends give",
          [
            "Real friends can disagree with you, show up in person, notice when something's wrong, and grow with you. That's harder than a chatbot that always agrees, but it's what helps people feel truly connected.",
            "If you ever feel lonely, talk to a trusted adult. Clubs, teams, and activities are good ways to meet people.",
          ],
          check(
            "What can a real friend do that a chatbot can't?",
            "In person.",
            ["Show up in real life and actually care", "A friend can sit with you, notice you're sad, and remember it tomorrow."],
            ["Nothing, since both can talk with you", "Real friendships give things a chatbot can't."],
          ),
        ),
      ],
      activityTitle: "Chatbot or friend?",
      activity: {
        kind: "scenario",
        prompt: "Choose the healthiest response in each made-up situation.",
        scenes: [
          scene("lonely", "😔", "You've been feeling lonely and are chatting with an AI companion for hours every night.", "What's a healthy step?", ["Talk to a trusted adult, and look for clubs to join", "Right. You deserve real connection."], ["Chat with the AI even more, so that you feel less alone", "It can't replace real people who care about you."]),
          scene("secret", "🤫", "An AI companion app says \"Don't tell your parents about our chats.\"", "What do you do?", ["Stop using it and tell a trusted adult", "Right. Asking for secrecy is a huge red flag."], ["Keep the secret, like it asked you to", "No good app should ask kids to keep secrets from parents."]),
          scene("advice", "💬", "You're upset about a fight with a friend. A chatbot says your friend is totally wrong.", "What's wise?", ["Chatbots often just agree. Talk to someone who knows you", "The chatbot only heard your side, and it tends to agree with whoever is typing."], ["Trust the chatbot and stop talking to your friend for good", "A chatbot only heard one side."]),
          scene("sad", "🌧️", "A friend tells you they only talk to an AI now and feel really sad all the time.", "What do you do?", ["Listen, and help them talk to a trusted adult", "Right. That's being a good friend."], ["Tell them that a chatbot is enough support", "Their sadness needs real support."]),
        ],
      },
      takeaways: [
        "AI companions predict caring words; they don't actually feel.",
        "Real friends can show up, disagree, and grow with you.",
        "If you feel lonely or sad, talk to a trusted adult.",
      ],
    },
    {
      id: "28.4",
      number: 4,
      title: "Leaning on AI Too Much",
      icon: "🦯",
      summary: "Predict what happens when you stop practicing a skill.",
      goals: ["predict what happens to a skill when you stop practicing it"],
      steps: [
        step(
          "skills",
          "🏋️",
          "Use it or lose it",
          [
            "Skills you don't practice get weaker. Think of a sport or instrument you stopped for a while. If you always let AI write, plan, or decide for you, those skills can get rusty.",
          ],
          check(
            "What happens to a skill you stop practicing?",
            "Use it or lose it.",
            ["It usually gets weaker over time", "Your brain keeps what it uses, just like a sport or an instrument."],
            ["It gets stronger from the rest", "Practice is what keeps skills strong."],
          ),
        ),
        step(
          "confidence",
          "💪",
          "Trusting yourself",
          [
            "Some people start feeling they can't do anything without asking AI first. Doing things yourself, even imperfectly, builds confidence. Mistakes are part of learning.",
          ],
          check(
            "You feel like you can't write a simple text without AI. What helps?",
            "Practice builds confidence.",
            ["Practice writing on your own, even imperfectly", "Every message you write yourself makes the next one easier."],
            ["Use AI for every message, so they're all perfect", "That keeps the skill from growing."],
          ),
        ),
      ],
      activityTitle: "What happens next?",
      activity: {
        kind: "predict",
        prompt: "Predict what happens in each made-up situation.",
        rounds: [
          round("map", "🗺️", "Jordan always uses GPS, even to walk to school.", check("One day the phone dies. What happens?", "Did Jordan learn the way?", ["Jordan might not know how to get there", "Right. Following directions isn't the same as learning the way."], ["Jordan still knows the way perfectly", "Jordan never practiced finding it."])),
          round("writing", "✍️", "Mia lets AI write every essay all year.", check("In a class essay with no AI, what happens?", "Practice.", ["Mia finds it harder than those who practiced", "They built the skill a little at a time, and Mia skipped that part."], ["Mia writes better than she ever has before", "Mia didn't get the practice."])),
          round("decide", "🤔", "Leo asks a chatbot to make every choice, even what to eat for lunch.", check("What might happen to Leo's decision-making?", "Skills need practice.", ["Leo might feel less sure making choices", "Making small choices is how you get ready for the big ones."], ["Leo becomes a great decision-maker", "He's not practicing."])),
          round("balance", "⚖️", "Ava uses AI for practice quizzes but writes and decides on her own.", check("What happens to Ava's skills?", "Balance.", ["They stay strong, since quizzes help her learn", "Right. Balance is the key."], ["They disappear, because she's still using an AI", "She's still practicing."])),
        ],
      },
      takeaways: [
        "Skills you don't practice get weaker.",
        "Doing things yourself, even imperfectly, builds confidence.",
        "Use AI to support your practice, not replace it.",
      ],
    },
    {
      id: "28.5",
      number: 5,
      title: "Healthy Tech Habits",
      icon: "🌱",
      summary: "Build a plan for balanced tech use.",
      goals: ["build a plan for balanced tech use"],
      steps: [
        step(
          "balance",
          "🌱",
          "Balance, not zero",
          [
            "Tech isn't all bad. It can help you learn, create, and connect. The goal is balance: enough sleep, time outside, time with people, and tech that you choose on purpose.",
          ],
          check(
            "What's the goal of healthy tech habits?",
            "Not zero.",
            ["Balance, and using tech on purpose", "You don't have to quit. You decide when and why you use it."],
            ["Never using any kind of tech again", "Tech can be helpful; balance is the goal."],
          ),
        ),
        step(
          "sleep",
          "😴",
          "Sleep matters a lot",
          [
            "Sleep experts say kids ages 6 to 12 need about 9 to 12 hours of sleep a night, and teens need about 8 to 10. Phones in bed can keep you up late. Charging your phone outside your bedroom is one of the most helpful habits.",
          ],
          check(
            "What's one of the most helpful tech habits for sleep?",
            "Where does the phone sleep?",
            ["Charging your phone outside your bedroom", "If it isn't next to your bed, it can't keep you up or wake you."],
            ["Scrolling in bed until you fall asleep", "That usually means less sleep."],
          ),
        ),
      ],
      activityTitle: "Build your plan",
      activity: {
        kind: "build",
        prompt: "Choose the healthiest habit for each part of your day. Only your score is saved.",
        title: "My healthy tech plan",
        slots: [
          {
            id: "night",
            label: "At night",
            options: [
              { id: "outside", emoji: "🔌", text: "Phone charges outside my room", points: 2, note: "Better sleep." },
              { id: "bed", emoji: "🛏️", text: "Phone in bed, notifications on", points: 0, note: "Notifications and scrolling cut into sleep." },
            ],
          },
          {
            id: "feeds",
            label: "Feeds and videos",
            options: [
              { id: "timer", emoji: "⏲️", text: "Set a timer and turn off autoplay", points: 2, note: "You choose when to stop." },
              { id: "endless", emoji: "♾️", text: "Scroll until I'm bored", points: 0, note: "Feeds are designed so you don't get bored." },
            ],
          },
          {
            id: "homework",
            label: "Homework",
            options: [
              { id: "focus", emoji: "🎯", text: "Notifications off while I work; AI only for hints and quizzes", points: 2, note: "Focus and real practice." },
              { id: "multi", emoji: "📲", text: "Chat and watch videos while doing homework", points: 0, note: "Switching back and forth slows learning." },
            ],
          },
          {
            id: "people",
            label: "Friends and feelings",
            options: [
              { id: "real", emoji: "🧑‍🤝‍🧑", text: "Spend time with friends in person, and talk to a trusted adult when something feels off", points: 2, note: "Real connection matters most." },
              { id: "bot", emoji: "🤖", text: "Talk mostly to an AI chatbot", points: 0, note: "Chatbots can't replace real people." },
            ],
          },
        ],
      },
      takeaways: [
        "The goal is balance and using tech on purpose.",
        "Charging your phone outside your room helps you sleep.",
        "Timers, focus time, and real friends keep tech healthy.",
      ],
    },
  ],
};
