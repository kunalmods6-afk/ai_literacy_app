// Module 13: How AI Makes Pictures, Music, and Video. Content only.
// Uses emoji grids and written descriptions until the team has prepared images (no live generation).

import { check, round, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_13: CourseModuleDef = {
  number: 13,
  title: "How AI Makes Pictures, Music, and Video",
  icon: "🎨",
  question: "How does AI make something new, and whose work did it learn from?",
  summary: "Noise to picture, prompts, fading clues, AI music and voices, and artists' rights.",
  lessons: [
    {
      id: "13.1",
      number: 1,
      title: "From Noise to Picture",
      icon: "📺",
      summary: "Watch a picture appear out of static, one cleanup step at a time.",
      goals: ["describe image generation as removing noise step by step"],
      steps: [
        step(
          "noise",
          "📺",
          "Starting from static",
          [
            "Many image generators work in a surprising way. They start with random static, like a TV with no signal, and clean it up a little at a time until a picture appears. These are called diffusion models.",
            "They learned how to do this by practicing the opposite: taking millions of real pictures, adding static step by step, and learning how to undo it.",
          ],
          check(
            "How does a diffusion model start making a picture?",
            "Think TV static.",
            ["From random noise, which it cleans up step by step", "Right."],
            ["By copying one photo from the internet", "It builds a new image from noise, guided by what it learned."],
            ["By drawing lines like a person", "It removes noise rather than drawing strokes."],
          ),
        ),
        step(
          "guided",
          "🧭",
          "Your words steer it",
          [
            "Your prompt (like \"a red kite over a beach\") guides each cleanup step, so the noise turns into something that matches your words.",
            "Because it starts from different random noise each time, the same prompt can give different pictures.",
          ],
          check(
            "Why can the same prompt make different pictures?",
            "What's random at the start?",
            ["Each picture starts from different random noise", "Right."],
            ["The AI gets bored", "It doesn't get bored; the starting noise changes."],
          ),
        ),
      ],
      activityTitle: "Clean up the noise",
      activity: {
        kind: "sim",
        prompt: "The prompt is \"a sun over the sea\". Step through how noise becomes a picture.",
        sim: {
          type: "stepper",
          frames: [
            { title: "Step 0: pure noise", text: "Random colors everywhere. No picture yet.", grid: ["🟪 🟩 🟥 🟦 🟨", "🟫 🟦 🟨 🟥 🟩", "🟩 🟥 🟪 🟫 🟦", "🟦 🟨 🟩 🟥 🟪"] },
            { title: "Step 10: hints appear", text: "Guided by \"sun\" and \"sea\", some yellow gathers near the top and blue near the bottom.", grid: ["🟦 🟨 🟥 🟦 🟩", "🟦 🟦 🟨 🟥 🟦", "🟩 🟦 🟦 🟫 🟦", "🟦 🟦 🟩 🟦 🟪"] },
            { title: "Step 30: shapes form", text: "The sky, the sun, and the sea are taking shape.", grid: ["⬜ ⬜ 🟨 ⬜ ⬜", "⬜ 🟨 🟨 🟨 ⬜", "🟦 🟦 🟦 🟩 🟦", "🟦 🟦 🟦 🟦 🟦"] },
            { title: "Step 50: done", text: "A sun over the sea. Every cleanup step was guided by the prompt.", grid: ["⬜ ⬜ ☀️ ⬜ ⬜", "⬜ ⬜ ⬜ ⬜ ⬜", "🌊 🌊 🌊 🌊 🌊", "🟦 🟦 🟦 🟦 🟦"] },
          ],
        },
        questions: [
          round("start", "🎲", "Step 0 was pure noise.", check("Where did the picture come from?", "What guided each step?", ["Cleaning up noise step by step, guided by the prompt", "Right."], ["Copied from one photo", "It was built from noise, not copied."])),
          round("again", "🔁", "You run the same prompt again.", check("What will you probably get?", "The starting noise changes.", ["A different sun-over-sea picture", "Right. New noise, new picture."], ["The exact same picture", "Different starting noise usually means a different picture."])),
          round("learned", "📚", "The model knows what \"sea\" looks like.", check("How did it learn?", "Training data.", ["From millions of pictures paired with descriptions", "Right. Which raises the question in Lesson 13.5: whose pictures?"], ["It has been to the beach", "It learned from images and captions."])),
        ],
      },
      takeaways: [
        "Diffusion models start from random noise and clean it up step by step.",
        "The prompt guides each step toward a matching picture.",
        "They learned from huge numbers of pictures with descriptions.",
      ],
    },
    {
      id: "13.2",
      number: 2,
      title: "Words to Pictures",
      icon: "🖌️",
      summary: "Match prompts to the pictures they'd most likely make.",
      goals: ["compare how the words in a prompt change an AI-made image"],
      steps: [
        step(
          "prompt",
          "✍️",
          "Every word steers",
          [
            "Image generators pay attention to the words in your prompt: the subject, the style, the setting, and the mood.",
            "\"A dog\" gives a generic dog. \"A watercolor painting of a sleepy dog in the rain\" gives something much more specific.",
          ],
          check(
            "Which prompt gives the AI the most direction?",
            "More details = more steering.",
            ["\"A cartoon robot reading a book under a tree at sunset\"", "Right. Subject, style, setting, and time of day."],
            ["\"Robot\"", "One word leaves almost everything up to chance."],
          ),
        ),
        step(
          "limits",
          "⚠️",
          "It doesn't always listen",
          [
            "Image generators can struggle with exact counts (\"exactly 7 balloons\"), text inside pictures, and tricky arrangements (\"a blue cube on a red ball to the left of a green cone\").",
          ],
          check(
            "You ask for \"exactly 9 birds on a wire\". What might happen?",
            "Exact counts are hard for image AI.",
            ["It might draw a different number of birds", "Right. Counting is a common weak spot."],
            ["It always gets exact numbers right", "Exact counts often come out wrong."],
          ),
        ),
      ],
      activityTitle: "Match the prompt",
      activity: {
        kind: "match",
        prompt: "Match each prompt to the picture it would most likely make.",
        pairs: [
          { id: "water", emoji: "🎨", left: "\"A watercolor painting of a fox in the snow\"", right: "Soft, blurry brushstrokes of an orange fox on white", why: "\"Watercolor\" sets the style; \"snow\" sets the scene." },
          { id: "pixel", emoji: "👾", left: "\"Pixel art of a fox, 8-bit video game style\"", right: "Blocky squares, like an old video game sprite", why: "\"Pixel art\" and \"8-bit\" set a blocky game style." },
          { id: "photo", emoji: "📷", left: "\"A realistic photo of a fox at dawn\"", right: "A lifelike photo with soft morning light", why: "\"Realistic photo\" and \"dawn\" shape the look and lighting." },
          { id: "cartoon", emoji: "🦊", left: "\"A cute cartoon fox wearing a party hat\"", right: "A bright, simple drawing with big eyes and a hat", why: "\"Cartoon\" and \"party hat\" set the style and details." },
          { id: "vague", emoji: "❓", left: "\"Fox\"", right: "Could be anything: any style, any setting", why: "One word leaves most choices to chance." },
        ],
      },
      takeaways: [
        "Prompts steer image AI with subject, style, setting, and mood.",
        "More specific prompts give more specific pictures.",
        "Exact counts, text, and tricky layouts are common weak spots.",
      ],
    },
    {
      id: "13.3",
      number: 3,
      title: "Clues That Fade",
      icon: "🔍",
      summary: "Find out why \"look for weird hands\" stops working.",
      goals: ["explain why visual clues for spotting AI images stop working as tools improve"],
      steps: [
        step(
          "clues",
          "✋",
          "Old clues",
          [
            "Early AI images often had giveaways: extra fingers, melted text, mismatched earrings, strange backgrounds.",
            "As tools improve, many of these clues disappear. Each new version fixes some old mistakes.",
          ],
          check(
            "Why is \"count the fingers\" a weak test today?",
            "Do tools stay the same?",
            ["Newer tools often draw hands correctly", "Right. Clues fade as tools improve."],
            ["Hands were never a problem", "They used to be a common giveaway."],
          ),
        ),
        step(
          "better",
          "🧭",
          "Better strategies last longer",
          [
            "Clues inside the picture fade over time. Strategies about the source don't: who posted it, do trusted sources confirm it, can you find the original?",
            "Some companies add labels or invisible watermarks to AI-made images. They help when they're there, but not every tool adds them.",
          ],
          check(
            "Which strategy will still work years from now?",
            "Which one doesn't depend on AI's mistakes?",
            ["Checking the source and whether trusted sources confirm it", "Right."],
            ["Looking for blurry backgrounds", "That depends on the AI making mistakes, which it does less over time."],
          ),
        ),
      ],
      activityTitle: "Fading or lasting?",
      activity: {
        kind: "predict",
        prompt: "Predict whether each way of spotting AI images will keep working as tools improve.",
        rounds: [
          round("fingers", "✋", "Counting fingers on hands.", check("Will it keep working?", "Tools keep fixing mistakes.", ["Probably not; newer tools fix this", "Right."], ["Yes, forever", "This clue is already fading."])),
          round("source", "🧭", "Finding out who first posted the image.", check("Will it keep working?", "It's about the source, not the pixels.", ["Yes, it doesn't depend on AI mistakes", "Right."], ["No", "Checking the source works no matter how good the AI gets."])),
          round("text", "🔤", "Looking for jumbled letters on signs in the picture.", check("Will it keep working?", "Newer tools write text better.", ["Probably less and less", "Right. Text in images is improving."], ["Yes, AI can never write text", "Newer tools write text much better."])),
          round("confirm", "📰", "Checking whether trusted news sources show the same event.", check("Will it keep working?", "Independent confirmation.", ["Yes, a lasting strategy", "Right."], ["No", "Independent confirmation stays useful."])),
          round("label", "🏷️", "Looking for an \"AI-generated\" label.", check("Is a missing label proof it's real?", "Do all tools add labels?", ["No. Not all tools add labels, and labels can be removed", "Right. A label helps; no label proves nothing."], ["Yes, no label means real", "Labels are missing on lots of AI images."])),
        ],
      },
      takeaways: [
        "Visual clues like weird hands fade as AI tools improve.",
        "Checking the source and getting confirmation keep working.",
        "A missing AI label doesn't prove an image is real.",
      ],
    },
    {
      id: "13.4",
      number: 4,
      title: "AI Music and Voices",
      icon: "🎵",
      summary: "Match AI sound tools to what they do.",
      goals: ["identify how AI music and voice tools are used, for good and bad"],
      steps: [
        step(
          "music",
          "🎶",
          "AI makes sound too",
          [
            "AI can now generate music from a description, separate a song into its instruments, turn text into natural-sounding speech, and copy a voice from a short recording.",
            "These tools help people make videos, games, and accessibility tools. They also raise questions about artists' rights and voice scams (remember Lesson 4.4).",
          ],
          check(
            "Which is a helpful use of AI voice tools?",
            "Who benefits?",
            ["Reading web pages aloud for people who can't see the screen", "Right. Text-to-speech is a big accessibility help."],
            ["Copying a classmate's voice to prank-call someone", "That's harmful and can be a scam."],
          ),
        ),
        step(
          "consent",
          "✋",
          "Permission matters",
          [
            "Copying someone's voice or musical style without permission can hurt them: it can trick people, or take work and money away from artists.",
            "A good rule: only use someone's voice with their clear permission.",
          ],
          check(
            "Is it okay to make an AI copy of a famous singer's voice and post songs as if they sang them?",
            "Did the singer agree?",
            ["No, not without their permission. It can mislead fans and hurt the artist", "Right."],
            ["Yes, AI makes it fair game", "Using someone's voice without permission can harm them."],
          ),
        ),
      ],
      activityTitle: "Match the sound tool",
      activity: {
        kind: "match",
        prompt: "Match each AI sound tool to what it does.",
        pairs: [
          { id: "tts", emoji: "🗣️", left: "Text-to-speech", right: "Reads written text aloud in a natural voice", why: "Turns text into spoken words." },
          { id: "stt", emoji: "📝", left: "Speech-to-text", right: "Turns spoken words into written captions", why: "The opposite direction: sound into text." },
          { id: "split", emoji: "🎚️", left: "Stem separation", right: "Pulls the vocals, drums, and guitar out of a song into separate tracks", why: "Useful for practicing or remixing." },
          { id: "gen", emoji: "🎼", left: "Music generator", right: "Creates new music from a description like \"calm piano for studying\"", why: "Makes new audio from a prompt." },
          { id: "clone", emoji: "🎭", left: "Voice cloning", right: "Copies a specific person's voice from a recording", why: "Powerful, and risky without permission." },
        ],
      },
      takeaways: [
        "AI can read text aloud, write captions, separate songs, make music, and copy voices.",
        "These tools help accessibility and creativity.",
        "Using someone's voice or likeness needs their permission.",
      ],
    },
    {
      id: "13.5",
      number: 5,
      title: "Whose Art Did It Learn From?",
      icon: "🖼️",
      summary: "Weigh different views on AI art, permission, and credit.",
      goals: ["weigh different viewpoints on permission, credit, and pay for artists whose work trains AI"],
      steps: [
        step(
          "trained",
          "🖼️",
          "Trained on human work",
          [
            "Image and music generators learned from huge collections of human-made art, photos, and songs, often collected from the internet.",
            "Many artists say their work was used without asking, crediting, or paying them, and some have sued AI companies. AI companies often argue that learning from public work is allowed. Courts and lawmakers in different countries are still deciding.",
          ],
          check(
            "Why are some artists upset about AI image tools?",
            "What was used to train them?",
            ["Their work was used for training without being asked, credited, or paid", "Right. That's a big part of the debate."],
            ["AI tools can't make pictures", "They can, and that's partly why it matters."],
          ),
        ),
        step(
          "views",
          "🗣️",
          "More than one view",
          [
            "This is a real debate with different sides. Some people want artists to be able to opt out or get paid. Some say AI is a new tool like the camera was. Many think both artists and new tools can be respected with the right rules.",
            "A fair-minded thinker listens to each side before deciding.",
          ],
          check(
            "What's a fair way to approach this debate?",
            "Think about listening.",
            ["Understand each side's concerns before forming your view", "Right."],
            ["Decide quickly and ignore other views", "Real debates need listening."],
          ),
        ),
      ],
      activityTitle: "Different views",
      activity: {
        kind: "scenario",
        prompt: "These situations are made up. Choose the most thoughtful response.",
        scenes: [
          scene("style", "🎨", "An app lets you make pictures \"in the style of\" a living artist, who says it hurts her business.", "What's the most thoughtful response?", ["Take her concern seriously: support credit, permission, or opt-out options", "Right. Living artists' work and income are affected."], ["Her opinion doesn't matter; it's just style", "Her concerns about her work and income are real."]),
          scene("contest", "🏆", "A student enters an AI-made picture in an art contest without saying AI made it.", "What should happen?", ["The student should say AI was used, following the contest's rules", "Right. Honesty about how work was made matters."], ["Nothing, nobody can tell", "Being honest matters even if no one can tell."]),
          scene("credit", "🖌️", "You use an AI image tool for a school poster.", "What's a good practice?", ["Note that the image was AI-made, and check your school's rules", "Right. Honest labeling is a good habit."], ["Sign your name as the artist", "You didn't draw it, so that wouldn't be honest."]),
          scene("debate", "💬", "In a class debate, someone says, \"AI art is just like a camera; a new tool.\"", "What's the best reply?", ["\"Good point. Cameras didn't need millions of artworks to learn from, though. How should artists be treated?\"", "Right. Engage with the idea and add a key difference."], ["\"That's dumb.\"", "Debates go better with reasons, not insults."]),
        ],
      },
      takeaways: [
        "AI art tools learned from huge amounts of human-made work.",
        "Many artists want permission, credit, or pay; the laws are still being decided.",
        "Be honest about using AI, and listen to all sides of the debate.",
      ],
    },
  ],
};
