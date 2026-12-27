// Module 2: How AI Sees and Hears. Content only; see core/course/types.ts for the shapes.

import { check, round, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_2: CourseModuleDef = {
  number: 2,
  title: "How AI Sees and Hears",
  icon: "👁️",
  question: "How does a computer turn pictures and sounds into something it can learn from?",
  summary: "Pictures become grids of numbers, sounds become text, and sometimes AI gets fooled.",
  lessons: [
    {
      id: "2.1",
      number: 1,
      title: "Pictures Are Numbers",
      icon: "🔢",
      summary: "Draw on a grid and watch the numbers a computer really stores.",
      goals: ["explain that a digital picture is a grid of numbers called pixels"],
      steps: [
        step(
          "pixels",
          "🔍",
          "Tiny squares called pixels",
          [
            "Every picture on a screen is made of tiny squares called pixels. Zoom in far enough on any photo and you'll see them.",
            "A phone photo can have more than 10 million pixels. They're so small that your eyes blend them into one smooth picture.",
          ],
          check(
            "What is a pixel?",
            "Think about what you'd see if you zoomed way into a photo.",
            ["One tiny square of color", "Right. A picture is a big grid of these tiny squares."],
            ["A small camera inside a phone", "A camera takes the picture, but a pixel is one tiny square in the picture itself."],
            ["A type of AI that reads pictures", "Pixels aren't AI. They're the tiny squares every digital picture is made of."],
          ),
        ),
        step(
          "numbers",
          "🎨",
          "Every pixel is a number",
          [
            "A computer can't store a color the way you see it. It stores numbers.",
            "In a simple black-and-white picture, each pixel can be 1 (colored in) or 0 (empty). In a color picture, each pixel has three numbers: how much red, how much green, and how much blue, each from 0 to 255.",
          ],
          check(
            "A color pixel is stored as red 255, green 0, blue 0. What color is it?",
            "The three numbers are the amounts of red, green, and blue. Which one is turned all the way up?",
            ["Red", "Yes. All red, no green, no blue makes bright red."],
            ["Black", "Black would be 0, 0, 0: no light of any color."],
            ["White", "White would be 255, 255, 255: every color turned all the way up."],
          ),
          {
            visual: {
              kind: "chips",
              items: [
                { emoji: "🟥", label: "255, 0, 0", detail: "Red" },
                { emoji: "🟩", label: "0, 255, 0", detail: "Green" },
                { emoji: "⬛", label: "0, 0, 0", detail: "Black" },
                { emoji: "⬜", label: "255, 255, 255", detail: "White" },
              ],
            },
          },
        ),
        step(
          "ai-sees",
          "🤖",
          "What AI really \"sees\"",
          [
            "When an AI looks at a photo of a cat, it doesn't see a cat. It gets a huge grid of numbers.",
            "To recognize cats, it learns which patterns in those numbers show up in cat photos, after training on many examples.",
          ],
          check(
            "When an AI \"looks\" at a photo, what does it actually get?",
            "Remember what a computer stores for each pixel.",
            ["A big grid of numbers", "Exactly. Everything an AI learns about pictures, it learns from patterns in numbers."],
            ["A small copy of the picture that it looks at like we do", "A computer has no eyes. All it gets is numbers."],
            ["A description of the picture written by a person", "Sometimes people add labels for training, but the picture itself is just numbers."],
          ),
        ),
      ],
      activityTitle: "Be the camera",
      activity: {
        kind: "sim",
        prompt: "Tap squares to draw. Watch the grid of numbers change. Try the ready-made shapes too.",
        sim: {
          type: "pixel",
          size: 8,
          presets: [
            { name: "Smiley", rows: ["00000000", "01100110", "01100110", "00000000", "10000001", "01000010", "00111100", "00000000"] },
            { name: "Heart", rows: ["00000000", "01100110", "11111111", "11111111", "01111110", "00111100", "00011000", "00000000"] },
            { name: "Line", rows: ["00011000", "00011000", "00011000", "00011000", "00011000", "00011000", "00011000", "00011000"] },
          ],
        },
        questions: [
          round(
            "count",
            "🔢",
            "Your grid is 8 squares wide and 8 squares tall.",
            check(
              "How many numbers does the computer store for it?",
              "Rows times columns.",
              ["64", "Right: 8 × 8 = 64. One number for each pixel."],
              ["8", "That's just one row. There are 8 rows of 8."],
              ["16", "That's 8 + 8. Each square needs its own number, so it's 8 × 8."],
            ),
          ),
          round(
            "flip",
            "🔁",
            "Imagine changing every 0 to a 1 and every 1 to a 0.",
            check(
              "What happens to the picture?",
              "0 means empty, 1 means colored in.",
              ["Colored and empty squares swap", "Yes. Changing the numbers changes the picture, because the numbers ARE the picture."],
              ["Nothing changes, because it's the same grid", "The numbers are the picture, so changing them always changes what you see."],
              ["The picture gets twice as big", "The grid stays 8 × 8. Only which squares are colored changes."],
            ),
          ),
          round(
            "line",
            "📏",
            "One row of a picture is stored as 0 0 0 1 1 0 0 0, and every row looks exactly the same.",
            check(
              "What does the picture show?",
              "Find where the 1s are in each row, then stack the rows.",
              ["A line going up and down", "Yes. Two colored squares in the same place in every row make a vertical line."],
              ["A line going side to side", "A side-to-side line would be one row of all 1s."],
              ["A smiley face", "A face would need different rows: eyes, then a mouth."],
            ),
          ),
        ],
      },
      takeaways: [
        "Digital pictures are grids of tiny squares called pixels.",
        "Each pixel is stored as numbers: color pictures use three (red, green, blue).",
        "AI learns about pictures by finding patterns in those numbers.",
      ],
    },
    {
      id: "2.2",
      number: 2,
      title: "How AI Spots Things",
      icon: "🔎",
      summary: "Predict which tricky pictures will fool an image AI.",
      goals: ["describe how an image AI looks for features like edges and shapes", "predict when an unusual picture will fool a model"],
      steps: [
        step(
          "features",
          "🧩",
          "Edges, shapes, then things",
          [
            "Image AI learns in layers. Early layers notice simple things like edges and color changes. Later layers combine those into shapes like circles and ears. The last layers combine shapes into whole things, like \"cat\".",
            "Nobody writes these rules. The AI finds them by training on thousands or millions of labeled pictures.",
          ],
          check(
            "Which does an image AI usually notice first, in its early layers?",
            "Start with the simplest building blocks.",
            ["Edges and color changes", "Right. Simple edges get combined into shapes, then into objects."],
            ["Whole objects like dogs", "Whole objects come last, built from smaller pieces."],
            ["The name of the photo file", "The AI works from the pixel numbers, not the file name."],
          ),
        ),
        step(
          "confidence",
          "📊",
          "Guesses with a confidence score",
          [
            "An image AI doesn't \"know\" what's in a picture. It gives its guesses with a confidence score.",
            "A high score doesn't mean it's right. It means the picture looks a lot like the examples it trained on.",
          ],
          check(
            "An AI says \"dog: 98%\". What does the 98% mean?",
            "Is it a promise, or how sure the AI is?",
            ["How well it matches the dogs it learned from", "Yes. It can be 98% sure and still be wrong."],
            ["It is definitely a dog, with no doubt", "Confidence isn't proof. AI can be very confident and very wrong."],
            ["98% of the picture is taken up by dog", "The score is about the AI's guess, not how much of the picture is covered."],
          ),
          {
            visual: {
              kind: "guesses",
              caption: "An image AI's top guesses for a photo of a husky",
              items: [
                { label: "Dog", percent: 98 },
                { label: "Wolf", percent: 1 },
                { label: "Cat", percent: 1 },
              ],
            },
          },
        ),
        step(
          "fooled",
          "🙃",
          "Why AI gets fooled",
          [
            "AI learns from its training pictures. If something looks different from what it saw in training, like an upside-down object, a strange angle, or a costume, it can make a confident mistake.",
            "A famous experiment: researchers trained an image AI where most of the wolf photos had snow in them. The AI learned \"snow means wolf\", so it called a husky in the snow a wolf. The researchers did this on purpose, to show how AI can learn the wrong lesson.",
          ],
          check(
            "Why did the AI call a husky in the snow a wolf?",
            "What was in the background of most wolf photos?",
            ["It learned that snow often meant wolf", "Exactly. It learned a shortcut from the background instead of looking at the animal."],
            ["Huskies are really a kind of wolf", "Huskies are dogs. The AI made a mistake because of a pattern in its training data."],
            ["The photo was too small to see clearly", "The problem wasn't size. The AI was looking at the snow, not the animal."],
          ),
        ),
      ],
      activityTitle: "Fool the AI",
      activity: {
        kind: "predict",
        prompt: "An image AI was trained mostly on clear, normal photos. Predict how it does on each picture.",
        rounds: [
          round(
            "banana",
            "🍌",
            "A normal photo of a banana on a table.",
            check(
              "What happens?",
              "Is this the kind of photo it trained on?",
              ["It's right and very confident", "Yes. A clear, normal photo is exactly what it practiced on."],
              ["It's confused by such a clear photo", "Clear, normal photos are what it's best at."],
            ),
          ),
          round(
            "upside",
            "🙃",
            "The same banana, but the photo is upside down and very close up.",
            check(
              "What happens?",
              "Did its training photos look like this?",
              ["It's less sure, and might guess wrong", "Right. Unusual angles don't match its training, so its guesses get shaky."],
              ["It stays exactly as confident as before", "To the AI the numbers are very different now, even though you can tell it's still a banana."],
            ),
          ),
          round(
            "costume",
            "🐶",
            "A dog wearing a hot-dog costume.",
            check(
              "What might the AI say?",
              "It looks at patterns of shapes and colors, not at what makes sense.",
              ["It might say \"hot dog\" because of the costume", "Yes. The AI goes by what it sees most, and it can't tell that's silly."],
              ["It will always see the dog underneath the costume", "It might, but the costume could easily fool it. It doesn't understand that dogs wear costumes."],
            ),
          ),
          round(
            "blurry",
            "🌫️",
            "A blurry photo of a cat taken at night.",
            check(
              "What happens?",
              "What happens to the edges the AI looks for?",
              ["Its confidence drops, because edges blur", "Right. Blurry, dark photos remove the details it learned from."],
              ["It's still sure, because the cat hasn't changed", "Blur and darkness hide the edges and shapes it relies on."],
            ),
          ),
          round(
            "drawing",
            "✏️",
            "A kid's crayon drawing of a cat.",
            check(
              "The AI only trained on photos. What happens?",
              "Drawings and photos have very different pixel patterns.",
              ["It may struggle, because drawings look different", "Yes. An AI only knows the kinds of pictures it trained on."],
              ["It does great, because a cat is a cat in any style", "We know it's a cat, but the AI only learned from photos."],
            ),
          ),
        ],
      },
      takeaways: [
        "Image AI builds from edges to shapes to whole objects.",
        "Its answers are guesses with confidence scores, and high confidence can still be wrong.",
        "Pictures unlike its training data (odd angles, costumes, drawings) can fool it.",
      ],
    },
    {
      id: "2.3",
      number: 3,
      title: "How AI Hears",
      icon: "🎙️",
      summary: "Find the mistakes speech-to-text AI made, and figure out why.",
      goals: ["explain how speech-to-text turns sound into words", "analyze why speech tools make more mistakes in some situations"],
      steps: [
        step(
          "sound",
          "🔊",
          "Sound is numbers too",
          [
            "A microphone measures sound waves thousands of times every second. Each measurement is a number, so a recording is a long list of numbers.",
            "Speech-to-text AI learns which number patterns match which word sounds, after training on thousands of hours of recordings with matching text.",
          ],
          check(
            "What does a speech-to-text AI learn from?",
            "It needs to hear speech AND know what words were said.",
            ["Recordings matched with the words people said", "Right. It learns which sound patterns go with which words."],
            ["A dictionary with every word spelled out", "A dictionary has words but no sounds. It needs recordings matched with text."],
            ["Rules a programmer wrote for every single word", "There are too many voices and accents for hand-written rules. It learns from examples."],
          ),
        ),
        step(
          "guesses",
          "🤔",
          "It guesses the most likely words",
          [
            "Some words sound the same, like \"their\" and \"there\". The AI uses the words around them to guess which one fits.",
            "Noise, mumbling, fast talking, and voices it didn't hear much in training all make its guesses worse.",
          ],
          check(
            "Which of these would make speech-to-text work WORSE?",
            "What makes it harder for the AI to match sounds to words?",
            ["Talking in a loud cafeteria", "Yes. Background noise mixes into the sound numbers and hides the words."],
            ["Talking clearly in a quiet room", "That's the easiest situation for it."],
            ["Using common, everyday words", "Common words are what it practiced on most."],
          ),
        ),
        step(
          "fair",
          "⚖️",
          "Does it work equally well for everyone?",
          [
            "Studies have found that some speech tools made more mistakes for some accents and some groups of speakers than for others.",
            "Often the reason is the training data: if most recordings came from one kind of speaker, the AI learned their voices best. Kids' voices can also cause more mistakes when the AI trained mostly on adults.",
          ],
          check(
            "A speech tool trained mostly on adult voices. Who will it probably make more mistakes for?",
            "Who was missing from the training recordings?",
            ["Kids", "Right. Voices that are rare in training data get more mistakes."],
            ["Adults", "Adults were most of its training, so it should do best for them."],
            ["Nobody, AI treats everyone the same", "AI only learns what's in its data, so it can work better for some people than others."],
          ),
        ),
      ],
      activityTitle: "Spot the mistake",
      activity: {
        kind: "spot",
        prompt: "Each transcript was made by speech-to-text AI. Tap the part it got wrong.",
        rounds: [
          {
            id: "cafeteria",
            emoji: "🍕",
            title: "Recorded in a noisy cafeteria: \"Can you save me a seat at lunch?\"",
            parts: [{ text: "Can you" }, { text: "shave me", wrong: true }, { text: "a seat" }, { text: "at lunch?" }],
            explain: "Noise made \"save\" sound like \"shave\". Background sounds blur the sound patterns the AI listens for.",
          },
          {
            id: "homophone",
            emoji: "🏠",
            title: "Said clearly: \"They left their bikes over there.\"",
            parts: [{ text: "They left" }, { text: "there bikes", wrong: true }, { text: "over" }, { text: "there." }],
            explain: "\"Their\" and \"there\" sound the same. The AI picked the wrong spelling, even though the sound was clear.",
          },
          {
            id: "name",
            emoji: "📛",
            title: "A student says: \"My friend Xiomara is coming over.\"",
            parts: [{ text: "My friend" }, { text: "see a Mara", wrong: true }, { text: "is coming" }, { text: "over." }],
            explain: "Names the AI rarely heard in training are easy to mishear. It turned a real name into common words.",
          },
          {
            id: "science",
            emoji: "🧪",
            title: "In science class: \"Plants make food through photosynthesis.\"",
            parts: [{ text: "Plants make food" }, { text: "through" }, { text: "photo synthesis is", wrong: true }],
            explain: "Long, rare words get split into common-sounding pieces. Always reread AI transcripts before you trust them.",
          },
        ],
      },
      takeaways: [
        "Speech-to-text turns sound into numbers and guesses the most likely words.",
        "Noise, rare names, and sound-alike words cause mistakes.",
        "If some voices are missing from the training data, the tool works worse for those people.",
      ],
    },
    {
      id: "2.4",
      number: 4,
      title: "How AI Reads Feelings",
      icon: "💬",
      summary: "See how a simple word-counting AI guesses if a message is happy or sad, and where it gets tricked.",
      goals: ["explain how a simple model scores the feeling of a sentence", "analyze why sarcasm and \"not\" trick it"],
      steps: [
        step(
          "sentiment",
          "😀",
          "Happy or sad?",
          [
            "Apps use AI to guess the feeling in text: is a product review happy or angry? This is called sentiment analysis.",
            "The simplest version counts words. Happy words like \"love\" and \"great\" add points. Sad or angry words like \"hate\" and \"boring\" take points away.",
          ],
          check(
            "A word counter reads \"I love this great game!\" What does it guess?",
            "Count the happy words and the sad words.",
            ["Happy", "Right: \"love\" and \"great\" are both happy words."],
            ["Sad", "There are no sad words in it."],
            ["It can't tell", "It can: it counts two happy words."],
          ),
        ),
        step(
          "tricks",
          "🙄",
          "Where counting breaks",
          [
            "Word counting misses how words work together. \"Not good\" contains \"good\", but it means the opposite.",
            "Sarcasm is even harder: \"Oh great, another test\" uses a happy word to say something unhappy.",
            "Modern AI looks at whole sentences, so it handles this better, but it still makes mistakes with sarcasm, slang, and jokes.",
          ],
          check(
            "Why does a word counter get \"This movie was not good\" wrong?",
            "What does the word \"not\" do?",
            ["It ignores that \"not\" flips the meaning", "Exactly. Counting single words loses meaning that comes from word order."],
            ["It has never seen the word \"movie\" before", "\"Movie\" isn't a feeling word, so it doesn't matter here."],
            ["The sentence is too short to count", "Short is fine. The trouble is \"not\" flipping \"good\"."],
          ),
        ),
      ],
      activityTitle: "Outsmart the word counter",
      activity: {
        kind: "predict",
        prompt: "The word counter scores +1 for each happy word and −1 for each sad word. Predict what it guesses, and whether it's right.",
        rounds: [
          round(
            "plain",
            "🎉",
            "\"Best birthday ever, I'm so happy!\"",
            check(
              "What does the counter guess, and is it right?",
              "Count \"best\" and \"happy\".",
              ["Happy, and it's right", "Two happy words, and the writer really is happy."],
              ["Sad, and it's wrong", "There are no sad words here."],
            ),
          ),
          round(
            "sarcasm",
            "🙄",
            "\"Oh great. My phone died again. Just perfect.\"",
            check(
              "What does the counter guess, and is it right?",
              "\"Great\" and \"perfect\" are happy words, but how does the writer feel?",
              ["Happy, but it's wrong: this is sarcasm", "Yes. The words are happy, but the meaning is annoyed."],
              ["Sad, and it's right about the feeling", "The counter only sees \"great\" and \"perfect\", which are happy words."],
            ),
          ),
          round(
            "negation",
            "🚫",
            "\"I don't hate it.\"",
            check(
              "What does the counter guess, and is it right?",
              "It sees \"hate\". Does it understand \"don't\"?",
              ["Sad, but wrong: \"don't\" flips it", "Right. The writer is fairly okay with it, but the counter only sees \"hate\"."],
              ["Happy, and it's right about the feeling", "The counter sees \"hate\" (−1) and has no happy words to balance it."],
            ),
          ),
          round(
            "slang",
            "🔥",
            "\"That concert was sick!\"",
            check(
              "\"Sick\" is on the counter's sad list. What does it guess?",
              "What does \"sick\" mean in this slang?",
              ["Sad, but wrong: \"sick\" means awesome here", "Yes. Slang changes meaning, and new slang is hard for any AI."],
              ["Happy, and it's right about the feeling", "The counter has \"sick\" on its sad list, so it scores −1."],
            ),
          ),
        ],
      },
      takeaways: [
        "Sentiment analysis guesses the feeling in text.",
        "Counting words misses meaning from word order, like \"not good\".",
        "Sarcasm, slang, and jokes trick even modern AI sometimes.",
      ],
    },
    {
      id: "2.5",
      number: 5,
      title: "When Seeing and Hearing Go Wrong",
      icon: "⚠️",
      summary: "Decide what should happen when vision and speech AI make mistakes.",
      goals: ["judge who is affected when vision or speech AI works worse for some people"],
      steps: [
        step(
          "stakes",
          "🎯",
          "Some mistakes matter more",
          [
            "When a photo app mislabels your lunch, it's no big deal. When a car's camera misses a person, or a door lock doesn't recognize someone who lives there, it matters a lot.",
            "The higher the stakes, the more testing and human checking a system needs.",
          ],
          check(
            "Which mistake is most serious?",
            "Think about who could get hurt.",
            ["A self-driving car missing a person in a wheelchair", "Right. Someone could get hurt. Safety systems must be tested with everyone."],
            ["A photo app calling a blueberry muffin a small dog", "That's funny, not harmful."],
            ["A music app guessing the wrong name for a song", "Annoying, but nobody gets hurt."],
          ),
        ),
        step(
          "everyone",
          "🌍",
          "Test with everyone",
          [
            "Vision and speech AI can work worse for people who were missing from the training data: people with certain skin tones, accents, speech differences, or disabilities.",
            "Good builders test their system with many kinds of people before it's released, and keep a human backup, like a key code if face unlock fails.",
          ],
          check(
            "A school wants face recognition to unlock its doors. What's the most responsible first step?",
            "What do you need to know before relying on it?",
            ["Test it with many students and keep another way in", "Yes. Test with everyone, and always have a backup so nobody gets locked out."],
            ["Install it right away, because AI already works well", "AI can work worse for some people. Test first."],
            ["Let only the AI's builders test it, since they know it best", "The people who will use it, in all their variety, need to be part of testing."],
          ),
        ),
      ],
      activityTitle: "Who's affected?",
      activity: {
        kind: "sort",
        prompt: "For each situation, decide: is this mistake low risk, or high risk and needing a human backup?",
        bins: [
          { id: "low", label: "Low risk", emoji: "🙂" },
          { id: "high", label: "High risk: needs a human backup", emoji: "🚨" },
        ],
        items: [
          { id: "pets", emoji: "🐱", text: "A photo app sorts your pictures into \"cats\" and \"dogs\" and makes a mistake.", bin: "low", why: "Easy to fix, and nobody is harmed." },
          { id: "car", emoji: "🚗", text: "A car's camera has trouble seeing people at night.", bin: "high", why: "Someone could get hurt. This needs serious testing and a human driver ready." },
          { id: "captions", emoji: "💬", text: "Auto-captions for a deaf student's class get many words wrong.", bin: "high", why: "The student could miss important learning. They need accurate captions or a human captioner." },
          { id: "filter", emoji: "🐰", text: "A bunny-ears filter doesn't line up on your head.", bin: "low", why: "Silly, not harmful." },
          { id: "door", emoji: "🚪", text: "Face unlock on a building fails for some people who live there.", bin: "high", why: "People could get locked out of their home. There must be another way in." },
          { id: "song", emoji: "🎵", text: "A voice assistant plays the wrong song.", bin: "low", why: "Annoying, but just ask again." },
          { id: "emergency", emoji: "🆘", text: "A voice system for emergency calls misunderstands callers with some accents.", bin: "high", why: "In an emergency, a misheard word could be dangerous. A trained human must be on the line." },
        ],
      },
      takeaways: [
        "The more harm a mistake could cause, the more testing and human backup an AI needs.",
        "Vision and speech AI can work worse for people missing from its training data.",
        "Test with all kinds of people, and always keep another way to get things done.",
      ],
    },
  ],
};
