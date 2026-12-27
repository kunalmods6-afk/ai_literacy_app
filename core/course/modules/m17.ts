// Module 17: Privacy and Surveillance. Content only; see core/course/types.ts for the shapes.
// Uses invented people only; never asks about the student's own data.

import { check, round, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_17: CourseModuleDef = {
  number: 17,
  title: "Privacy and Surveillance",
  icon: "🔒",
  question: "What do AI systems know about me, and what can I control?",
  summary: "App permissions, faces as data, location, privacy policies, and your rights.",
  lessons: [
    {
      id: "17.1",
      number: 1,
      title: "App Permissions",
      icon: "📲",
      summary: "Decide which permissions an app really needs.",
      goals: ["decide which permissions an app really needs"],
      steps: [
        step(
          "perms",
          "🔑",
          "Apps ask for access",
          [
            "Apps ask for permissions: your camera, microphone, location, contacts, photos. Some need them to work. A map app needs location. A photo editor needs your photos.",
            "But some apps ask for more than they need, because your data is valuable, for ads or training AI.",
          ],
          check(
            "Which permission does a calculator app need?",
            "What does a calculator do?",
            ["None: not camera, location, or contacts", "Right. A calculator just needs to calculate."],
            ["Your contacts, so it can share answers", "Calculating doesn't need your contacts."],
            ["Your location, so it knows where you are", "Math works the same everywhere."],
          ),
        ),
        step(
          "choices",
          "⚙️",
          "Your choices",
          [
            "You can usually choose: allow always, allow only while using the app, ask every time, or don't allow. You can also change permissions later in your phone's settings.",
          ],
          check(
            "A weather app asks for location. What's a privacy-friendly choice?",
            "It only needs it when you check the weather.",
            ["\"Only while using the app\"", "Right. It gets what it needs, when it needs it."],
            ["\"Always\", even when the app is closed", "That shares your location all day."],
          ),
        ),
      ],
      activityTitle: "Needs it or not?",
      activity: {
        kind: "sort",
        prompt: "Does each app really need the permission it's asking for?",
        bins: [
          { id: "needs", label: "Needs it", emoji: "✅" },
          { id: "not", label: "Doesn't need it", emoji: "🚫" },
        ],
        items: [
          { id: "map", emoji: "🗺️", text: "A map app asks for your location", bin: "needs", why: "It can't give directions without knowing where you are." },
          { id: "flash", emoji: "🔦", text: "A flashlight app asks for your contacts", bin: "not", why: "A flashlight has no reason to see your contacts." },
          { id: "camera", emoji: "📷", text: "A camera app asks for the camera", bin: "needs", why: "That's its whole job." },
          { id: "game", emoji: "🧩", text: "A puzzle game asks for your microphone", bin: "not", why: "Puzzles don't need to hear you." },
          { id: "video", emoji: "📹", text: "A video-call app asks for the microphone", bin: "needs", why: "Calls need sound." },
          { id: "quiz", emoji: "❓", text: "A trivia app asks for your exact location, always", bin: "not", why: "Trivia questions don't need your location." },
        ],
      },
      takeaways: [
        "Apps ask for permissions; some need them, some just want your data.",
        "Give apps only what they need, ideally \"only while using\".",
        "You can change permissions anytime in settings.",
      ],
    },
    {
      id: "17.2",
      number: 2,
      title: "Your Face as Data",
      icon: "🙂",
      summary: "Tell face unlock from face recognition, and weigh the risks.",
      goals: ["tell face unlock from face recognition", "analyze the risks of each"],
      steps: [
        step(
          "two",
          "🔐",
          "Two different things",
          [
            "Face unlock (verification) checks \"is this the phone's owner?\" It compares your face to one saved face, often stored only on the phone.",
            "Face recognition (identification) asks \"who is this person?\" It compares a face against a huge database of many people, sometimes from photos taken without asking.",
          ],
          check(
            "Which is face recognition (identification)?",
            "One face vs. many.",
            ["A store camera compares shoppers to a database", "Right. That's figuring out who someone is."],
            ["Your phone checks that it's you before unlocking", "That's verification: one face, one owner."],
          ),
        ),
        step(
          "risk",
          "⚠️",
          "Why it matters",
          [
            "You can change a password, but not your face. Face recognition can track people without them knowing, and it has made more mistakes for some groups (remember Lesson 16.3). Some cities and countries have limited its use.",
          ],
          check(
            "Why is face data extra sensitive?",
            "Can you get a new face?",
            ["You can't change your face like a password", "Right. Once it's leaked or misused, you can't reset it."],
            ["It isn't: a face is pretty boring data to have", "Faces are some of the most sensitive data there is."],
          ),
        ),
      ],
      activityTitle: "Unlock or identify?",
      activity: {
        kind: "sort",
        prompt: "Is each use face unlock (checking one person) or face recognition (identifying who someone is)?",
        bins: [
          { id: "verify", label: "Face unlock: is it you?", emoji: "📱" },
          { id: "identify", label: "Recognition: who is this?", emoji: "🔎" },
        ],
        items: [
          { id: "phone", emoji: "📱", text: "Your phone unlocks when it sees you", bin: "verify", why: "It checks one saved face: the owner's." },
          { id: "stadium", emoji: "🏟️", text: "Cameras at a stadium scan the crowd for people on a list", bin: "identify", why: "It tries to figure out who people are." },
          { id: "tag", emoji: "🏷️", text: "A social app suggests who to tag in your photo", bin: "identify", why: "It guesses who people are from their faces." },
          { id: "laptop", emoji: "💻", text: "A laptop logs you in by looking at you", bin: "verify", why: "It checks whether it's the owner." },
          { id: "store", emoji: "🛍️", text: "A store matches shoppers' faces against a database", bin: "identify", why: "Identifying shoppers, often without their knowledge." },
        ],
      },
      takeaways: [
        "Face unlock checks one person; face recognition identifies who someone is.",
        "Face data can't be changed like a password.",
        "Face recognition can track people and has made more mistakes for some groups.",
      ],
    },
    {
      id: "17.3",
      number: 3,
      title: "Location and Tracking",
      icon: "📍",
      summary: "See what a week of location data reveals about a made-up student.",
      goals: ["explain what location data can reveal about a person"],
      steps: [
        step(
          "reveal",
          "📍",
          "Where you go says who you are",
          [
            "Location data shows where you sleep (home), where you spend weekdays (school), and where you go regularly (practice, a friend's house, a place of worship, a doctor).",
            "From that, apps and data companies can guess a lot of private things.",
          ],
          check(
            "Your phone shares location every night at 10 p.m. What can someone guess?",
            "Where are you at night?",
            ["Where you live", "Right. Nighttime location usually means home."],
            ["Your favorite color", "Location doesn't show that."],
          ),
        ),
        step(
          "posting",
          "📸",
          "Posting can share location too",
          [
            "Photos can carry hidden location data, and posting \"at the park right now!\" tells strangers where you are. Share your location only with people you trust, like family.",
          ],
          check(
            "What's the safest way to post a vacation photo?",
            "When are you no longer there?",
            ["Post it once you're home, without the location", "By then nobody can use the photo to find you or to know your home is empty."],
            ["Post your live location while you're still there", "That tells strangers exactly where you are right now."],
          ),
        ),
      ],
      activityTitle: "Jordan's week",
      activity: {
        kind: "predict",
        prompt: "Jordan is a made-up student whose app shared location all week. Predict what the data reveals.",
        rounds: [
          round("night", "🌙", "Every night from 9 p.m. to 7 a.m., Jordan's phone is at the same house.", check("What does that reveal?", "Where do people sleep?", ["Where Jordan lives", "Where a phone spends every night is almost always its owner's home."], ["Jordan's favorite food", "Location doesn't show food preferences."])),
          round("day", "🏫", "Weekdays 8 a.m. to 3 p.m., Jordan is at the same building.", check("What does that reveal?", "Where are students on weekdays?", ["Jordan's school", "Right. Now strangers could know where to find Jordan every day."], ["Nothing useful", "It reveals Jordan's daily routine."])),
          round("tues", "⚽", "Every Tuesday at 5 p.m., Jordan is at a soccer field.", check("Why could that be risky?", "Predictable schedule.", ["A stranger would know where Jordan will be", "Right. Routines are private information."], ["It's not: a practice time isn't private at all", "Predictable routines can be used to find someone."])),
          round("fix", "⚙️", "Jordan's family wants to keep sharing location with each other only.", check("Best setting?", "Who should see it?", ["Share with family only, and turn it off elsewhere", "The people who need to know still can, and nobody else can follow the routine."], ["Share with everyone, so that friends can find you", "That exposes Jordan's routine to strangers."])),
        ],
      },
      takeaways: [
        "Location data reveals home, school, and routines.",
        "Posting live locations tells strangers where you are.",
        "Share location only with people you trust, and only with apps that need it.",
      ],
    },
    {
      id: "17.4",
      number: 4,
      title: "Reading the Fine Print",
      icon: "📜",
      summary: "Find the important line hiding in a privacy policy.",
      goals: ["find the important parts of a privacy policy"],
      steps: [
        step(
          "policy",
          "📜",
          "Privacy policies",
          [
            "A privacy policy explains what an app collects, why, who it shares data with, and how long it keeps it. They're often long and confusing, but a few lines matter most.",
            "Look for: what data, shared with whom, used to train AI, how long it's kept, and how to delete it.",
          ],
          check(
            "Which line in a privacy policy matters most to read carefully?",
            "Who gets your data?",
            ["\"We may share your data with partners.\"", "Right. That says your data leaves the app."],
            ["\"Welcome to our app! We're glad you're here.\"", "That's just a greeting."],
          ),
        ),
        step(
          "kids",
          "🧒",
          "Policies and kids",
          [
            "In the U.S., a law called COPPA says that apps and websites aimed at kids under 13 must get a parent's permission before collecting their personal information. That's why many apps ask your age.",
          ],
          check(
            "Why do many apps ask your age when you sign up?",
            "Think about COPPA.",
            ["Kids under 13 need a parent's permission", "The law is called COPPA, and it's there to protect kids' information."],
            ["They want to tell you happy birthday", "There's a legal reason."],
          ),
        ),
      ],
      activityTitle: "Find the important line",
      activity: {
        kind: "spot",
        prompt: "Each made-up privacy policy has one line you should really notice. Tap it.",
        rounds: [
          {
            id: "share",
            emoji: "🎮",
            title: "Puzzle Pals game",
            parts: [{ text: "Thanks for playing Puzzle Pals!" }, { text: "We save your high scores." }, { text: "We sell your play history and location to advertising partners.", wrong: true }, { text: "Have fun!" }],
            explain: "Selling your location and history to advertisers is the line that matters most.",
          },
          {
            id: "train",
            emoji: "🤖",
            title: "ChatBuddy app",
            parts: [{ text: "ChatBuddy helps you write stories." }, { text: "Your conversations may be used to train our AI and reviewed by people.", wrong: true }, { text: "Our app has a dark mode." }, { text: "Contact us anytime." }],
            explain: "People might read what you type, and it may train the AI. Never type private things.",
          },
          {
            id: "keep",
            emoji: "📸",
            title: "SnapFilters photo app",
            parts: [{ text: "Make your photos fun!" }, { text: "Filters are updated weekly." }, { text: "We keep copies of your photos forever, even if you delete your account.", wrong: true }, { text: "Share with friends." }],
            explain: "Keeping your photos forever, even after you leave, is a big deal.",
          },
          {
            id: "delete",
            emoji: "📚",
            title: "StudyStar homework app",
            parts: [{ text: "StudyStar helps you practice math." }, { text: "We collect only your practice scores." }, { text: "We share your scores with no one, and you or your parent can delete them anytime." }, { text: "We also collect your contacts list to \"help you find friends\".", wrong: true }],
            explain: "A homework app doesn't need your contacts. That line stands out in an otherwise careful policy.",
          },
        ],
      },
      takeaways: [
        "Privacy policies say what's collected, shared, kept, and used to train AI.",
        "Look for selling or sharing data, AI training, how long data is kept, and how to delete it.",
        "In the U.S., COPPA requires parent permission to collect info from kids under 13.",
      ],
    },
    {
      id: "17.5",
      number: 5,
      title: "Your Rights",
      icon: "🛡️",
      summary: "Match privacy rights to the situations where they help.",
      goals: ["match privacy rights to situations where they apply"],
      steps: [
        step(
          "rights",
          "🛡️",
          "You have some rights",
          [
            "In many places, laws give people rights over their data. The European Union's GDPR and California's privacy law, for example, let people ask what data a company has about them and ask it to delete that data.",
            "For kids under 13 in the U.S., COPPA lets parents review and delete their child's information.",
          ],
          check(
            "What can a parent do under COPPA?",
            "Think about parents and kids under 13.",
            ["Review and delete their child's information", "Parents can see what was collected, have it erased, and say no to more."],
            ["Nothing, since the company owns the data", "COPPA gives parents real rights."],
          ),
        ),
        step(
          "ask",
          "🙋",
          "Asking for help",
          [
            "If an app has your data and you want it gone, a parent or guardian can help you use the app's \"delete account\" or \"delete my data\" option, or contact the company.",
          ],
          check(
            "You want an old game account and its data deleted. What's a good first step?",
            "Look for the option, get help.",
            ["Ask a parent to help find the delete option", "Deleting only the app often leaves your account and data behind."],
            ["Just stop using it, and the data goes away", "The data stays unless you delete it."],
          ),
        ),
      ],
      activityTitle: "Match the right",
      activity: {
        kind: "match",
        prompt: "Match each situation to the right or action that helps.",
        pairs: [
          { id: "see", emoji: "👀", left: "You want to know what data a company has about you.", right: "Ask the company for a copy of your data", why: "Many laws give a right to access your data." },
          { id: "delete", emoji: "🗑️", left: "You stopped using an app and want your data gone.", right: "Use the delete-account option or ask the company to delete your data", why: "Many laws give a right to deletion." },
          { id: "kid", emoji: "🧒", left: "An app for kids under 13 wants to collect a child's info.", right: "It must get a parent's permission first (COPPA)", why: "COPPA requires parental consent." },
          { id: "perm", emoji: "📲", left: "An app has location access it doesn't need.", right: "Turn the permission off in phone settings", why: "You control permissions." },
          { id: "wrong", emoji: "✏️", left: "A company has wrong information about you.", right: "Ask them to correct it", why: "Some laws include a right to correct data." },
        ],
      },
      takeaways: [
        "Laws like GDPR and California's privacy law give rights to see and delete data.",
        "COPPA protects kids under 13 in the U.S. with parental consent.",
        "You and your parents can turn off permissions and delete accounts.",
      ],
    },
  ],
};
