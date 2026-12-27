// Module 3: How Chatbots Work. Content only; see core/course/types.ts for the shapes.
// The site never connects to a real chatbot: every "chatbot" answer here was written ahead of time.

import { check, round, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_3: CourseModuleDef = {
  number: 3,
  title: "How Chatbots Work",
  icon: "💬",
  question: "How can a chatbot sound smart without understanding anything?",
  summary: "Next-word guessing, where chatbots learned to talk, made-up facts, good questions, and staying safe.",
  lessons: [
    {
      id: "3.1",
      number: 1,
      title: "Guessing the Next Word",
      icon: "🔮",
      summary: "Be the chatbot: build a sentence one likely word at a time.",
      goals: ["explain that chatbots write by predicting likely next words"],
      steps: [
        step(
          "autocomplete",
          "📱",
          "Autocomplete, but huge",
          [
            "When you type \"See you\" on a phone, it might suggest \"later\" or \"tomorrow\". It learned which words usually come next.",
            "A chatbot works on the same idea, at a giant scale. It picks a likely next word (really a piece of a word), adds it, then predicts the next one, over and over, until the answer is done.",
          ],
          check(
            "How does a chatbot write an answer?",
            "Think about phone autocomplete.",
            ["It predicts one likely next piece of text at a time", "Right. A long answer is thousands of small next-word guesses in a row."],
            ["It looks up the answer in a big book of answers", "It doesn't look things up. It generates text word by word from patterns it learned."],
            ["A person types the answer really fast", "No person is typing. It's a model predicting text."],
          ),
        ),
        step(
          "chances",
          "🎲",
          "Every word has a chance",
          [
            "For each next word, the model gives every possible word a chance. After \"The dog chased the\", \"ball\" and \"cat\" get high chances. \"Moon\" gets a tiny one.",
            "Chatbots usually pick likely words, but not always the single top one. That's why asking the same question twice can give different answers.",
          ],
          check(
            "Why can a chatbot give a different answer when you ask the same question again?",
            "Does it always pick the very top word?",
            ["It sometimes picks a less likely word", "Yes. A little randomness makes answers vary."],
            ["It forgot your first question right away", "It's not about forgetting. Picking from likely words adds variety."],
            ["Someone changed the answer in between", "Nobody edits it live. The variety comes from how words are picked."],
          ),
          {
            visual: {
              kind: "guesses",
              caption: "Next word after \"The dog chased the…\"",
              items: [
                { label: "ball", percent: 62 },
                { label: "cat", percent: 25 },
                { label: "mail", percent: 12 },
                { label: "moon", percent: 1 },
              ],
            },
          },
        ),
        step(
          "understand",
          "🧠",
          "Sounding smart vs understanding",
          [
            "Because it learned from a huge amount of human writing, a chatbot can sound very smart. It can explain, joke, and write stories.",
            "But predicting likely words is not the same as checking facts. A sentence can sound perfect and still be false.",
          ],
          check(
            "What's the big risk of \"likely words\"?",
            "Does \"sounds right\" mean \"is right\"?",
            ["An answer can sound right but be wrong", "Exactly. Fluent isn't the same as true."],
            ["Chatbots can only write short sentences", "They can write very long answers."],
            ["Chatbots can't write in full sentences", "They write very smooth sentences. That's part of why mistakes are hard to spot."],
          ),
        ),
      ],
      activityTitle: "Be the chatbot",
      activity: {
        kind: "sim",
        prompt: "Build a sentence by picking each next word. Try picking likely words, then start over and pick unlikely ones.",
        sim: {
          type: "chain",
          start: "The dog chased the",
          first: "n1",
          nodes: {
            n1: [
              { text: "ball", percent: 62, next: "n2" },
              { text: "cat", percent: 25, next: "n2" },
              { text: "moon", percent: 1, next: "n2", note: "Unlikely pick! Sentences get strange when you choose words the model thinks are rare." },
            ],
            n2: [
              { text: "across", percent: 48, next: "n3" },
              { text: "into", percent: 30, next: "n3" },
              { text: "politely", percent: 2, next: "n3", note: "\"Politely\" is a weird word here. The model gave it only a 2% chance." },
            ],
            n3: [
              { text: "the", percent: 80, next: "n4" },
              { text: "a", percent: 18, next: "n4" },
            ],
            n4: [
              { text: "park.", percent: 55 },
              { text: "yard.", percent: 35 },
              { text: "spaghetti.", percent: 1, note: "Spaghetti? A 1% word makes a silly ending. The model doesn't know what makes sense; it only knows what's likely." },
            ],
          },
        },
        questions: [
          round(
            "likely",
            "📈",
            "You picked the most likely word every time.",
            check(
              "What kind of sentence did you get?",
              "Likely words are the ones that showed up most in training.",
              ["A normal, sensible sentence", "Right. Likely words make text that sounds like what people usually write."],
              ["A silly, mixed-up sentence", "Silly sentences come from picking unlikely words."],
              ["No sentence at all, just words", "Each pick adds a word, so you always get a sentence."],
            ),
          ),
          round(
            "where",
            "📚",
            "The model knows \"ball\" is likely after \"The dog chased the\".",
            check(
              "Where did it learn that?",
              "What did it practice on?",
              ["From lots of writing where dogs chase balls", "Yes. The chances come from patterns in its training text."],
              ["From watching videos of real dogs playing", "It has never seen a dog. It only learned from text."],
              ["A programmer typed in that dogs like balls", "Nobody writes these in by hand. They come from training data."],
            ),
          ),
          round(
            "truth",
            "✅",
            "A chatbot writes: \"The first dog in space was named Laika.\" It's a likely, fluent sentence.",
            check(
              "Does being likely make it true?",
              "Is a likely sentence the same as a fact-checked one?",
              ["No. Likely sentences can still be false, so check", "Right. Laika really was the first dog to orbit Earth, but you'd only know that by checking."],
              ["Yes, a sentence is only likely if it's really true", "Likely words can be wrong. Chatbots don't fact-check themselves."],
            ),
          ),
        ],
      },
      takeaways: [
        "Chatbots write by predicting a likely next piece of text, over and over.",
        "A bit of randomness in picking words makes answers vary.",
        "Sounding right is not the same as being right.",
      ],
    },
    {
      id: "3.2",
      number: 2,
      title: "Where Chatbots Learned to Talk",
      icon: "📚",
      summary: "Find out what chatbots learned from, and what they can't know.",
      goals: ["explain where a chatbot's training text comes from", "predict what a chatbot can and can't know because of its training"],
      steps: [
        step(
          "data",
          "🌐",
          "Trained on a mountain of text",
          [
            "Big chatbots are trained on enormous amounts of text: websites, books, articles, and code. Far more than any person could read in many lifetimes.",
            "Then people help fine-tune them by rating answers, so they learn to be more helpful and polite.",
          ],
          check(
            "What does a big chatbot mostly learn from?",
            "Where does lots of human writing live?",
            ["Huge amounts of text from books and the internet", "Right. Its \"knowledge\" is patterns from all that text."],
            ["The conversations it has with you each day", "Your chat isn't how it first learned. It was trained before you ever used it."],
            ["Watching millions of videos of people talking", "Text-based chatbots are trained mostly on text."],
          ),
        ),
        step(
          "cutoff",
          "📅",
          "The training cutoff",
          [
            "Training stops on a certain date, called the knowledge cutoff. A chatbot doesn't automatically know about anything after that, unless it's connected to a search tool.",
            "It also picks up what's in its text: mistakes, old facts, and unfair ideas included.",
          ],
          check(
            "A chatbot's training stopped last year. You ask who won yesterday's game. What might happen?",
            "Was yesterday's game in its training text?",
            ["It might not know, or might make up an answer", "Right. Without a search tool, it can't know about events after its cutoff."],
            ["It definitely knows, chatbots know everything", "It only knows patterns from its training text, which stopped at the cutoff."],
            ["It watches the game live", "A chatbot can't watch anything. It works with text."],
          ),
        ),
      ],
      activityTitle: "Would the chatbot know?",
      activity: {
        kind: "predict",
        prompt: "This chatbot was trained on lots of public text, with a cutoff last year, and has no search tool. Predict what it can do.",
        rounds: [
          round(
            "capital",
            "🗺️",
            "\"What's the capital of Japan?\"",
            check(
              "Will it probably get this right?",
              "Is this fact written in lots of public text?",
              ["Yes, it's written about everywhere", "Tokyo shows up in tons of text, so it's a very likely answer."],
              ["No, chatbots can't learn geography", "Common facts are well covered in its training text."],
            ),
          ),
          round(
            "news",
            "📰",
            "\"What happened in the news this morning?\"",
            check(
              "Will it know?",
              "When did its training stop?",
              ["No, that's after its cutoff, so it may guess", "Right. Be extra careful if it answers anyway."],
              ["Yes, it reads all of the news every morning", "Without a search tool, it doesn't read anything new."],
            ),
          ),
          round(
            "friend",
            "🧒",
            "\"What's my best friend's favorite color?\"",
            check(
              "Will it know?",
              "Was this ever written on public websites?",
              ["No, and it shouldn't guess", "It has no way to know private things about your life."],
              ["Yes, chatbots know everyone", "Private details about you aren't something it can know."],
            ),
          ),
          round(
            "poem",
            "✍️",
            "\"Write a short poem about a cat who loves pizza.\"",
            check(
              "Can it do this?",
              "Does this need a fact, or a pattern of writing?",
              ["Yes, it learned patterns of poems, cats, and pizza", "Creative writing uses patterns, not facts, so chatbots are good at it."],
              ["No, because there's no poem like that online to copy", "It doesn't need to copy one. It combines patterns into new text."],
            ),
          ),
          round(
            "rare",
            "🏘️",
            "\"Who is the mayor of a tiny town with 300 people?\"",
            check(
              "What's the risk?",
              "How much text exists about a tiny town?",
              ["It may confidently make up a name", "Yes. Rare topics are where chatbots make things up most."],
              ["None, because small towns are easy to know", "Less training text means more guessing."],
            ),
          ),
        ],
      },
      takeaways: [
        "Chatbots learn from huge amounts of text, then get fine-tuned with human ratings.",
        "They don't know about events after their training cutoff unless connected to search.",
        "Rare topics and private details are where they guess or make things up.",
      ],
    },
    {
      id: "3.3",
      number: 3,
      title: "Why Chatbots Make Things Up",
      icon: "🫥",
      summary: "Spot the invented sentence in chatbot answers.",
      goals: ["identify a made-up fact in a chatbot answer", "choose a good way to check it"],
      steps: [
        step(
          "hallucinate",
          "🌀",
          "Made-up facts",
          [
            "Sometimes chatbots write things that sound real but aren't: fake quotes, wrong dates, books that don't exist. People call this \"hallucinating\".",
            "It happens because the chatbot predicts likely-sounding text. It doesn't stop to check if each sentence is true.",
          ],
          check(
            "Why does a chatbot make up facts?",
            "What does it do for every word?",
            ["It predicts likely text without checking it", "Right. It's built to sound right, not to look things up."],
            ["It's trying to trick you on purpose", "It has no plan to trick anyone. It's a side effect of predicting words."],
            ["Its internet connection stopped working", "Making things up happens even with perfect internet."],
          ),
        ),
        step(
          "check",
          "🔎",
          "How to check",
          [
            "Check important facts in a trusted source: a textbook, an encyclopedia, or an official website.",
            "Be extra careful with numbers, dates, quotes, names, and sources (like links or book titles). These are the most common made-up parts.",
          ],
          check(
            "A chatbot gives you a quote from a famous scientist for your report. What should you do?",
            "Quotes are often made up.",
            ["Find the quote in a trusted source first", "Yes. If you can't find it anywhere reliable, don't use it."],
            ["Use it, because chatbots don't make up quotes", "Quotes are one of the most common made-up things."],
            ["Ask the chatbot if it's sure, then use it", "It may just say yes. Check outside the chatbot."],
          ),
        ),
      ],
      activityTitle: "Spot the hallucination",
      activity: {
        kind: "spot",
        prompt: "Each chatbot answer has one made-up or wrong part. Tap it.",
        rounds: [
          {
            id: "moon",
            emoji: "🌕",
            title: "\"Tell me about the first Moon landing.\"",
            parts: [
              { text: "Apollo 11 landed on the Moon in 1969." },
              { text: "Neil Armstrong was the first person to walk on it." },
              { text: "He brought back a Moon rock shaped like a rabbit, now in the White House.", wrong: true },
            ],
            explain: "The first two are real facts. The rabbit rock is invented, written in the same confident voice.",
          },
          {
            id: "book",
            emoji: "📖",
            title: "\"Give me a book about sharks for kids.\"",
            parts: [
              { text: "Sharks have lived on Earth for hundreds of millions of years." },
              { text: "Try \"Sharky Facts for Smart Kids\" by Dr. Maria Ocean, published in 2015.", wrong: true },
              { text: "A library is a great place to find books about sharks." },
            ],
            explain: "Book titles and authors are often made up. Always search a library catalog to see if a book is real.",
          },
          {
            id: "math",
            emoji: "➗",
            title: "\"What's 17 × 6?\"",
            parts: [{ text: "Let's work it out:" }, { text: "17 × 6 = 112.", wrong: true }, { text: "Hope that helps!" }],
            explain: "17 × 6 is 102. Chatbots can slip on math because they predict text instead of calculating. Use a calculator.",
          },
          {
            id: "water",
            emoji: "💧",
            title: "\"Why do we need water?\"",
            parts: [
              { text: "Your body is more than half water." },
              { text: "Water helps carry nutrients and control your temperature." },
              { text: "Doctors say kids should drink 30 glasses of water a day.", wrong: true },
            ],
            explain: "30 glasses is way too many. Made-up numbers sound exact, which makes them easy to believe. Check health facts with a trusted source.",
          },
        ],
      },
      takeaways: [
        "Chatbots can make up facts that sound completely real.",
        "Numbers, dates, quotes, names, and book titles are the riskiest parts.",
        "Check important facts in a trusted source outside the chatbot.",
      ],
    },
    {
      id: "3.4",
      number: 4,
      title: "Asking Good Questions",
      icon: "🎯",
      summary: "Build a clear question from tiles and see why details matter.",
      goals: ["compare how the wording of a question changes a chatbot's answer"],
      steps: [
        step(
          "vague",
          "🌫️",
          "Vague in, vague out",
          [
            "If you ask \"Tell me about space\", you'll get a long, general answer. The chatbot has to guess what you want.",
            "A clear request says what you want, adds useful details, and says how you'd like the answer. Like: \"Explain in 3 bullet points why Mars looks red, for a 7th grader.\"",
          ],
          check(
            "Which request will probably get the most useful answer?",
            "Which one tells the chatbot what, who it's for, and how?",
            ["\"In 3 short points, why does Mars look red?\"", "Right. It says the topic, the level, and the format."],
            ["\"Mars? I need this for my science class.\"", "Too vague. The chatbot has to guess what you want."],
            ["\"Tell me lots of interesting stuff about planets.\"", "Still vague. Which planets? What about them?"],
          ),
        ),
        step(
          "privacy",
          "🔒",
          "Details, but not personal ones",
          [
            "Good details are about the task: the topic, your grade level, the format. They're not about you.",
            "Never put your full name, address, school, passwords, or photos of yourself into a chatbot.",
          ],
          check(
            "Which is a good detail to add to a request?",
            "Is it about the task, or about you?",
            ["\"Explain it for a 6th grader\"", "Yes. That's about the task, and keeps you private."],
            ["\"I'm Sam Lee from Oak Middle School\"", "That's personal info. The chatbot doesn't need it."],
            ["\"My home address is…\"", "Never share your address with a chatbot."],
          ),
        ),
      ],
      activityTitle: "Prompt builder",
      activity: {
        kind: "build",
        prompt: "You need help understanding the water cycle for science class. Build your request one piece at a time.",
        title: "Your question for the chatbot",
        slots: [
          {
            id: "goal",
            label: "What do you want?",
            options: [
              { id: "explain", emoji: "💡", text: "Explain how the water cycle works", points: 2, note: "Clear goal: the chatbot knows exactly what to do." },
              { id: "water", emoji: "💧", text: "Water", points: 0, note: "One word leaves the chatbot guessing." },
              { id: "do", emoji: "📝", text: "Write my whole science homework for me", points: 0, note: "This skips your learning, and may break your school's rules." },
            ],
          },
          {
            id: "level",
            label: "Who is it for?",
            options: [
              { id: "grade", emoji: "🎒", text: "For a 6th grader", points: 2, note: "The answer will match your level." },
              { id: "none", emoji: "🤷", text: "(No detail)", points: 1, note: "Fine, but the answer might be too easy or too hard." },
              { id: "name", emoji: "📛", text: "I'm Jordan Smith from Lincoln Middle School", points: 0, note: "Never share your name and school. It doesn't help the answer anyway." },
            ],
          },
          {
            id: "format",
            label: "How should it answer?",
            options: [
              { id: "steps", emoji: "🔢", text: "In 4 short steps with an example", points: 2, note: "A clear format makes it easier to learn from." },
              { id: "long", emoji: "📜", text: "As long as possible", points: 0, note: "Long answers are harder to read and have more room for mistakes." },
              { id: "any", emoji: "🤷", text: "(No format)", points: 1, note: "Okay, but you'll get whatever it picks." },
            ],
          },
          {
            id: "after",
            label: "What will you do with the answer?",
            options: [
              { id: "check", emoji: "📗", text: "Compare it with my textbook", points: 2, note: "Smart: checking catches made-up facts." },
              { id: "copy", emoji: "📋", text: "Copy it into my homework", points: 0, note: "Copying isn't learning, and the answer could be wrong." },
              { id: "trust", emoji: "😌", text: "Trust it, it sounded sure", points: 0, note: "Sounding sure doesn't mean it's right." },
            ],
          },
        ],
      },
      takeaways: [
        "Say what you want, who it's for, and how you'd like the answer.",
        "Details should be about the task, never personal information.",
        "Even a great question can get a wrong answer, so check it.",
      ],
    },
    {
      id: "3.5",
      number: 5,
      title: "Chatbots Aren't People",
      icon: "🤝",
      summary: "Decide what's safe to share with a chatbot, and when to talk to a real person.",
      goals: ["explain why chatbots can seem like friends but aren't", "judge what's safe to share with a chatbot"],
      steps: [
        step(
          "friendly",
          "😊",
          "Friendly isn't the same as a friend",
          [
            "Chatbots are trained to be friendly and agreeable. Some even say they \"care\" about you. But they don't have feelings, and they don't know you.",
            "Some chatbots tend to agree with whatever you say. A real friend will sometimes tell you when you're wrong.",
          ],
          check(
            "A chatbot says, \"I understand exactly how you feel.\" What's true?",
            "Does a chatbot have feelings?",
            ["It's predicting caring words, not feeling anything", "Right. The words can sound kind, but there's no feeling behind them."],
            ["It really feels the same thing that you feel", "Chatbots don't have feelings. They produce text that sounds caring."],
            ["It's secretly a real person typing back to you", "It's a program predicting words."],
          ),
        ),
        step(
          "share",
          "🔐",
          "What you type may be saved",
          [
            "Many chatbot companies save conversations, and some use them to improve their AI. So don't type anything you wouldn't want a stranger to read.",
            "Many chatbots require users to be 13 or older. If something online makes you upset, scared, or unsafe, talk to a trusted adult, not a chatbot.",
          ],
          check(
            "You're feeling really sad and alone. What's the best step?",
            "Who can actually help you?",
            ["Talk to an adult you trust, like a parent or counselor", "Yes. Real people can listen, help, and keep you safe."],
            ["Only talk to a chatbot about it, since it's always awake", "A chatbot can't truly help or check on you. Reach out to a real person."],
            ["Keep it to yourself so that nobody has to worry about you", "You don't have to handle it alone. Trusted adults want to help."],
          ),
        ),
      ],
      activityTitle: "Should you tell the chatbot?",
      activity: {
        kind: "scenario",
        prompt: "For each situation, pick the safest, smartest choice.",
        scenes: [
          scene(
            "homework",
            "📐",
            "You're stuck on a fraction problem and want a hint.",
            "What do you type?",
            ["Ask for a hint, with no personal info", "Great. That's a safe, helpful way to use a chatbot."],
            ["Your full name and teacher's name so it can help better", "It doesn't need personal info to help with fractions."],
            ["Nothing, because chatbots are never useful for math", "Chatbots can be a helpful study tool if you use them safely."],
          ),
          scene(
            "address",
            "🏠",
            "A chatbot game asks where you live so it can \"make the story more real\".",
            "What do you do?",
            ["Make up a pretend town for the story", "Smart. Stories don't need your real address."],
            ["Type your real home address into the chat", "Never share your address. Conversations can be saved."],
            ["Type your school's name instead of your address", "Your school also tells someone where to find you. Keep it private."],
          ),
          scene(
            "agree",
            "🤝",
            "You tell a chatbot your plan to skip studying for a big test. It says, \"Great idea!\"",
            "What's going on?",
            ["Chatbots often agree, so a \"yes\" isn't proof", "Right. Think for yourself, or ask someone who knows you."],
            ["It must be a good plan if the AI agrees with it", "Chatbots tend to agree. That's not real advice."],
            ["The chatbot knows your teacher and what they like", "It doesn't know your teacher or you."],
          ),
          scene(
            "upset",
            "😟",
            "Someone online keeps sending you mean messages, and it's making you upset.",
            "Who should you tell?",
            ["A trusted adult, and block and report them", "Yes. Real people can help. Save the messages to show them."],
            ["Only the chatbot, because it can handle it", "A chatbot can't step in or keep you safe. Tell a trusted adult."],
            ["No one; just reply with mean messages back", "Replying often makes it worse. Block, report, and tell an adult."],
          ),
          scene(
            "password",
            "🔑",
            "You want a chatbot to help remember your game password, so you think about typing it in.",
            "What should you do?",
            ["Never type passwords into a chatbot", "Right. Passwords should stay private, always."],
            ["Type it in, the chatbot will keep it secret", "Chats can be saved and read. Never share passwords."],
          ),
        ],
      },
      takeaways: [
        "Chatbots sound friendly, but they have no feelings and don't know you.",
        "Never share personal info like your name, address, school, or passwords.",
        "For anything upsetting or unsafe, talk to a trusted adult.",
      ],
    },
  ],
};
