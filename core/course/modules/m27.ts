// Module 27: Staying Safe Around AI. Content only; see core/course/types.ts for the shapes.
// ADVISOR REVIEW: this module covers scams, image misuse, and getting help. Keep it age-appropriate.
// All messages, links, and accounts below are made up for practice.

import { check, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_27: CourseModuleDef = {
  number: 27,
  title: "Staying Safe Around AI",
  icon: "🛡️",
  question: "How do I spot AI-powered tricks and get help?",
  summary: "Scam messages, thinking before you post, fake login pages, what to do if something goes wrong, and your safety plan.",
  lessons: [
    {
      id: "27.1",
      number: 1,
      title: "Messages That Sound Real",
      icon: "📩",
      summary: "Spot the warning sign in AI-written scam messages.",
      goals: ["spot warning signs in scam messages, even well-written ones"],
      steps: [
        step(
          "scams",
          "📩",
          "Scams got better at writing",
          [
            "Scam messages used to be easy to spot because of bad spelling. With AI, scammers can write smooth, friendly, perfect messages in any language.",
            "So look for the trick, not the typos: urgency, secrecy, requests for passwords, codes, money, or gift cards, and links that don't go where they claim.",
          ],
          check(
            "Why is \"look for spelling mistakes\" no longer enough to spot scams?",
            "What changed?",
            ["AI can write scams with perfect spelling", "Messy spelling used to give scams away. Now look at what they ask for."],
            ["Scammers have stopped sending messages", "They send more than ever."],
          ),
        ),
        step(
          "rule",
          "🛑",
          "One simple rule",
          [
            "No real company, game, or school will ask for your password or a code sent to your phone in a message. If anyone does, it's a scam. Stop, don't reply, and tell a trusted adult.",
          ],
          check(
            "A message from \"Game Support\" asks for the code just texted to you. What is it?",
            "Real companies never ask for that.",
            ["A scam: never share codes", "That code is the key to your account, and real support never needs it."],
            ["Real support, they need it to help", "Real support never asks for your codes."],
          ),
        ),
      ],
      activityTitle: "Spot the trick",
      activity: {
        kind: "spot",
        prompt: "Each made-up message has one big warning sign. Tap it.",
        rounds: [
          {
            id: "prize",
            emoji: "🎁",
            title: "Message from \"PrizeTeam\"",
            parts: [{ text: "Congratulations! You've been selected!" }, { text: "You won a new gaming console." }, { text: "Send us your password to claim it in the next 10 minutes!", wrong: true }],
            explain: "No real prize needs your password. Urgency plus a password request is a classic scam.",
          },
          {
            id: "code",
            emoji: "🔢",
            title: "Message from \"Support\"",
            parts: [{ text: "Hi! We noticed unusual activity on your account." }, { text: "To keep it safe," }, { text: "reply with the 6-digit code we just texted you.", wrong: true }],
            explain: "Codes texted to you are like keys. Anyone asking for one is trying to get into your account.",
          },
          {
            id: "friend",
            emoji: "👫",
            title: "Message from a new account using your friend's name and photo",
            parts: [{ text: "hey it's me, lost my old account lol" }, { text: "can u buy me a gift card and send me the numbers? i'll pay u back", wrong: true }, { text: "see u at school" }],
            explain: "Gift card requests are a top scam sign, and the \"new account\" might be someone pretending. Check with your friend in person.",
          },
        ],
      },
      takeaways: [
        "AI lets scammers write perfect messages, so look for the trick, not typos.",
        "Urgency, secrecy, passwords, codes, money, and gift cards are warning signs.",
        "Real companies never ask for your password or codes.",
      ],
    },
    {
      id: "27.2",
      number: 2,
      title: "Think Before You Post",
      icon: "📸",
      summary: "Learn how photos can be copied or edited, and what to do if it happens.",
      goals: ["explain how photos posted online can be copied or edited", "choose safe steps if someone misuses a picture"],
      steps: [
        step(
          "copy",
          "📸",
          "Posted means copyable",
          [
            "Anything posted online can be saved, screenshotted, and shared, even from \"disappearing\" messages. With AI tools, people can also edit photos to make them look like something they're not.",
            "So share photos of yourself mostly with people you know and trust, use private accounts, and think about who could see a post.",
          ],
          check(
            "A message says it will \"disappear\" after viewing. Is it safe from being saved?",
            "Screenshots.",
            ["No, people can still screenshot or record it", "Once something is on someone else's screen, you can't control it."],
            ["Yes, it's gone forever once the timer runs out", "Screenshots can save anything."],
          ),
        ),
        step(
          "help",
          "🫂",
          "If it happens, it's not your fault",
          [
            "If someone edits or shares a picture of you to embarrass or hurt you, it is NOT your fault. Don't reply or pay anyone. Save what happened (screenshots), report it on the app, and tell a trusted adult right away.",
            "Making or sharing edited pictures to hurt someone is wrong, and can break school rules and laws.",
          ],
          check(
            "Someone shares an edited photo of a classmate to make fun of them. What should you do?",
            "Help, don't spread.",
            ["Don't share it, report it, and tell a trusted adult", "Right. Not spreading it helps your classmate."],
            ["Share it with a few friends, since it's just a joke", "It hurts a real person. Don't spread it."],
          ),
        ),
      ],
      activityTitle: "What would you do?",
      activity: {
        kind: "scenario",
        prompt: "These situations are made up. Choose the safest, kindest response.",
        scenes: [
          scene("public", "🌍", "You want to post a photo in your school shirt on a public account.", "What's a safer choice?", ["Post it privately, or pick one without your school's name", "Right. Public posts plus school info tell strangers where to find you."], ["Post it publicly, since nobody looks that closely anyway", "Public posts can be seen and saved by anyone."]),
          scene("edited", "😟", "Someone made an edited picture of you and is threatening to share it unless you send money.", "What do you do?", ["Don't pay or reply. Tell a trusted adult right away", "Right. It's not your fault, and adults can help report it."], ["Pay them what they're asking for so that it all goes away", "Paying usually leads to more demands. Get help."], ["Keep it secret, because telling someone could make it worse", "You don't have to handle this alone. Tell a trusted adult."]),
          scene("groupchat", "💬", "An edited, embarrassing picture of a classmate shows up in a group chat.", "What do you do?", ["Don't share it, and tell a trusted adult", "Right. Standing up helps your classmate."], ["Forward it to a few more friends to see it", "That spreads the harm."]),
          scene("friendphoto", "👫", "You took a funny photo of your friend.", "What's the respectful thing to do?", ["Ask your friend before posting it", "Right. Ask before sharing others' pictures."], ["Post it, because you took the photo", "It's your friend's face. Ask first."]),
        ],
      },
      takeaways: [
        "Anything posted can be saved, shared, or edited.",
        "If someone misuses a picture of you, it's not your fault: save it, report it, tell an adult.",
        "Ask before posting pictures of others, and never spread hurtful images.",
      ],
    },
    {
      id: "27.3",
      number: 3,
      title: "Fake Login Pages",
      icon: "🎣",
      summary: "Spot the fake web address hiding in a login link.",
      goals: ["recognize phishing tricks like fake login pages and look-alike web addresses"],
      steps: [
        step(
          "phish",
          "🎣",
          "Phishing",
          [
            "Phishing is when someone tricks you into typing your password on a fake page. The page can look exactly like the real one. AI makes fake pages and messages easier to create.",
            "The web address is the best clue. Fakes use look-alike addresses, like \"g00gle\" with zeros, or extra words.",
          ],
          check(
            "What's the best clue that a login page is fake?",
            "Look at the address bar.",
            ["The web address isn't the real company's", "Scammers can copy a logo perfectly, but not the real address."],
            ["The logo at the top looks a little blurry", "Fakes can look perfect. Check the address."],
          ),
        ),
        step(
          "safe",
          "🔐",
          "Safer habits",
          [
            "Instead of clicking login links in messages, go to the app or type the address yourself. Use strong, different passwords, and turn on two-step login with a parent's help.",
          ],
          check(
            "A message has a link to \"log in and claim your reward\". Safest move?",
            "Don't click.",
            ["Don't click; open the real app to check", "If the reward is real, you'll see it when you open the app yourself."],
            ["Click it and log in quickly, before it ends", "That's exactly what phishers want."],
          ),
        ),
      ],
      activityTitle: "Spot the fake address",
      activity: {
        kind: "spot",
        prompt: "These made-up addresses are for practice. One address in each set is fake. Tap it.",
        rounds: [
          {
            id: "school",
            emoji: "🏫",
            title: "Which link to your school's homework site is fake? (The real one is homework.oakschool.org)",
            parts: [{ text: "homework.oakschool.org" }, { text: "homework.oakschool.org/math" }, { text: "homework-oakschool.login-verify.net", wrong: true }],
            explain: "The real site ends in oakschool.org. \"login-verify.net\" is a different website pretending to be your school.",
          },
          {
            id: "game",
            emoji: "🎮",
            title: "Which link to the game \"BlockWorld\" is fake? (The real one is blockworld.com)",
            parts: [{ text: "blockworld.com/account" }, { text: "b1ockworld.com/free-coins", wrong: true }, { text: "blockworld.com/help" }],
            explain: "\"b1ockworld\" uses the number 1 instead of the letter l. Look-alike letters are a common trick.",
          },
          {
            id: "video",
            emoji: "📺",
            title: "Which link to the site \"StreamZone\" is fake? (The real one is streamzone.com)",
            parts: [{ text: "streamzone.com/watch" }, { text: "streamzone.com/settings" }, { text: "streamzone.com.prize-winner.biz", wrong: true }],
            explain: "The real website is the part right before the first single slash. This address really belongs to prize-winner.biz.",
          },
        ],
      },
      takeaways: [
        "Phishing uses fake pages to steal passwords, and AI makes fakes easier.",
        "Check the web address: look-alike letters and extra words are warning signs.",
        "Open apps yourself instead of clicking login links in messages.",
      ],
    },
    {
      id: "27.4",
      number: 4,
      title: "If Something Goes Wrong",
      icon: "🆘",
      summary: "Practice the steps: stop, don't reply, save, tell, report.",
      goals: ["choose safe steps when something goes wrong online"],
      steps: [
        step(
          "steps",
          "🆘",
          "Five steps",
          [
            "1. Stop: don't click, pay, or reply. 2. Don't panic: you're not in trouble for asking for help. 3. Save: take screenshots. 4. Tell: a parent, guardian, teacher, or school counselor. 5. Report and block on the app.",
          ],
          check(
            "What's the first step when something online feels wrong?",
            "Before anything else…",
            ["Stop: don't click, pay, or reply", "Stopping keeps things from getting worse while you get help."],
            ["Reply right away, and be angry", "Replying can make it worse."],
          ),
        ),
        step(
          "shame",
          "💛",
          "Asking for help is smart",
          [
            "Sometimes kids don't tell adults because they're embarrassed or afraid of losing their phone. But scammers and bullies count on that silence. Telling an adult is brave and smart.",
          ],
          check(
            "Why do scammers and bullies want you to keep things secret?",
            "Who could help you?",
            ["So no adult can help stop them", "Telling someone is what ends it, which is why they don't want you to."],
            ["Because they think secrets are fun", "Secrecy protects them, not you."],
          ),
        ),
      ],
      activityTitle: "Next step",
      activity: {
        kind: "scenario",
        prompt: "Pick the best next step in each made-up situation.",
        scenes: [
          scene("clicked", "😬", "You clicked a link and typed your game password, then realized it was fake.", "Best next step?", ["Tell a parent now and change the password together", "Right. Acting fast protects your account."], ["Hide what happened and hope that nothing comes of it", "Changing the password quickly can stop someone from getting in."]),
          scene("mean", "😠", "Someone keeps sending you mean messages.", "Best next step?", ["Don't reply, save proof, block, and tell a trusted adult", "Replying gives them attention. Proof and an adult can make it stop."], ["Send mean messages back, so that they know how it feels", "That usually makes it worse."]),
          scene("stranger", "👤", "Someone you met in a game asks you to move to a private chat app and keep it secret.", "Best next step?", ["Say no and tell a trusted adult", "Right. Requests for secrecy are a warning sign."], ["Go along with it so they'll stop asking", "Secrecy with strangers is a big red flag."]),
          scene("friend", "🧒", "A friend tells you they're being threatened online but begs you not to tell anyone.", "Best next step?", ["Help them tell an adult, and tell one yourself if they're in danger", "Right. Getting help is being a good friend."], ["Keep the secret no matter what, because you promised them", "Their safety matters more than the secret."]),
        ],
      },
      takeaways: [
        "Stop, don't panic, save, tell, report.",
        "Telling a trusted adult is brave and smart.",
        "Secrecy helps scammers and bullies, not you.",
      ],
    },
    {
      id: "27.5",
      number: 5,
      title: "My Safety Plan",
      icon: "🗺️",
      summary: "Build a personal online safety plan from strong choices.",
      goals: ["build a personal online safety plan"],
      steps: [
        step(
          "plan",
          "🗺️",
          "Plan ahead",
          [
            "It's easier to stay calm when you've already decided what to do. A safety plan covers your passwords, your privacy settings, who you'll tell, and how you'll check suspicious messages.",
          ],
          check(
            "Why make a safety plan before anything goes wrong?",
            "Calm decisions.",
            ["So you know what to do and can stay calm", "It's hard to think when you're upset, so decide the steps ahead of time."],
            ["You shouldn't: plans aren't useful in real life", "Planning ahead helps a lot."],
          ),
        ),
        step(
          "adults",
          "👨‍👩‍👧",
          "Your trusted adults",
          [
            "Pick at least two trusted adults you could tell if something goes wrong, like a parent or guardian, a relative, a teacher, or a school counselor. (Just think of them. You don't need to type any names here.)",
          ],
          check(
            "Why pick more than one trusted adult?",
            "Backup.",
            ["If one isn't available, you have another", "You might need help when one person is busy or far away."],
            ["You shouldn't: one adult is always enough", "Having a backup is smart."],
          ),
        ),
      ],
      activityTitle: "Build your plan",
      activity: {
        kind: "build",
        prompt: "Choose the strongest option for each part of your safety plan. Nothing you pick here is saved except your score.",
        title: "My online safety plan",
        slots: [
          {
            id: "passwords",
            label: "Passwords",
            options: [
              { id: "strong", emoji: "🔐", text: "Different, long passwords for each account, kept private (with a parent's help)", points: 2, note: "One leaked password won't unlock everything." },
              { id: "same", emoji: "🔁", text: "Same easy password everywhere", points: 0, note: "One leak unlocks every account." },
              { id: "share", emoji: "👫", text: "Share passwords with best friends", points: 0, note: "Friendships change; keep passwords private." },
            ],
          },
          {
            id: "accounts",
            label: "Accounts",
            options: [
              { id: "private", emoji: "🔒", text: "Private accounts, and only accept people I know in real life", points: 2, note: "Keeps strangers out." },
              { id: "public", emoji: "🌍", text: "Public accounts, accept everyone", points: 0, note: "Strangers can see and contact you." },
            ],
          },
          {
            id: "messages",
            label: "Suspicious messages",
            options: [
              { id: "check", emoji: "🛑", text: "Never share codes or passwords; check with an adult before clicking", points: 2, note: "Stops most scams." },
              { id: "click", emoji: "🖱️", text: "Click links if the message looks professional", points: 0, note: "AI makes scams look professional." },
            ],
          },
          {
            id: "tell",
            label: "If something goes wrong",
            options: [
              { id: "adult", emoji: "🫂", text: "Stop, save screenshots, and tell one of my trusted adults", points: 2, note: "Adults can help fix it." },
              { id: "alone", emoji: "🙈", text: "Handle it alone so no one knows", points: 0, note: "You don't have to handle it alone." },
            ],
          },
        ],
      },
      takeaways: [
        "A safety plan helps you stay calm and act fast.",
        "Use private accounts and strong, private passwords.",
        "Know at least two trusted adults you can go to.",
      ],
    },
  ],
};
