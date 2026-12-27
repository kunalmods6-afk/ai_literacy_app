---
name: kids-lesson-short
description: Turn an AI Explorers lesson into an entertaining, high-retention 30-45s vertical video script for middle schoolers. Use whenever writing or revising a short/video/Reel/TikTok script for a lesson.
---

# Kids Short-Form Script Rules

## Hook and pacing
- **0–2 second pattern interrupt:** start immediately with a weird question, mini-challenge, sound
  effect, or "Wait, don't blink!" moment. Never start with "Today we are learning about..."
- **2–3 second visual reset:** change the visual, zoom, emoji/prop, or on-screen text every 2–3
  seconds so eyes never glaze over.
- **Interactive call-and-response:** at least two moments where the narrator asks the viewer to
  point, shout an answer, or guess, followed by a 1.5-second countdown before the reveal.
- **Simple, punchy language:** active verbs, sentences under 10 words, and analogies kids already
  know (gaming, snacks, animals, superpowers).

## Accuracy (the video must teach the same thing as the lesson)
- Read the lesson's content in `core/modules/<lesson>/` first. Use its examples, answers and
  explanations. Don't invent facts, statistics or examples the lesson doesn't support.
- One big idea per video: the lesson's main takeaway, said plainly at least once.
- Simplify, but never say something false to make it punchier.
- End with a call to action that sends viewers to that lesson's activity on AI Explorers.

## Safe for kids (users are middle schoolers, some under 13)
- Never ask viewers to comment, share personal info, like, subscribe, or follow. No engagement bait.
- No scary or doom framing about AI, no mocking anyone for wrong answers, no real people's faces.
- If a brand is named, it must already appear in the lesson.
- Last scene adds the on-screen label: "Voice made with AI."

## Written for the voice (Edge TTS) and Remotion
- Voice lines are spoken words only: no emojis, symbols or abbreviations in them. Write numbers
  as words ("two plus two", not "2+2").
- Mark pauses as `(beat)` for about 0.5s and `(countdown)` for the 1.5s guess window.
- Budget about 2.5 spoken words per second: 75–110 words for 30–45 seconds. State the word count.

## Output format
1. Title (the hook, under 6 words).
2. A table: `Time | Voice | On screen | Sound`.
3. Word count and estimated length.
4. A one-line check: the big idea, and which lesson file each example came from.
