import { describe, expect, it } from "vitest";
import { COURSE } from "../course/catalog";
import { speakable, splitSentences } from "./sentences";
import { pickVoice, type VoiceInfo } from "./voices";

const texts = (t: string) => splitSentences(t).map((s) => s.text);

describe("splitting text into sentences", () => {
  it("splits on . ! and ?", () => {
    expect(texts("AI guesses. Is it right? Not always!")).toEqual(["AI guesses.", "Is it right?", "Not always!"]);
  });

  it("keeps short forms and decimals together", () => {
    expect(texts("In the U.S. Copyright Office rules, it's 3.5 pages. Dr. Lee agrees.")).toEqual([
      "In the U.S. Copyright Office rules, it's 3.5 pages.",
      "Dr. Lee agrees.",
    ]);
  });

  it("keeps closing quotes with their sentence, and doesn't split before a small letter", () => {
    expect(texts('It said "No way!" Then it stopped.')).toEqual(['It said "No way!"', "Then it stopped."]);
    expect(texts('Asking "Why?" is a good habit.')).toEqual(['Asking "Why?" is a good habit.']);
  });

  it("covers every lesson's text exactly, in pieces short enough to listen to", () => {
    for (const lesson of COURSE.flatMap((m) => m.lessons)) {
      for (const p of lesson.steps.flatMap((s) => [...s.body, ...(s.after ?? [])])) {
        const parts = splitSentences(p);
        for (const s of parts) {
          expect(p.slice(s.start, s.end)).toBe(s.text);
          expect(s.text.length, s.text).toBeLessThan(260);
        }
        expect(parts.map((s) => s.text).join("").replace(/\s/g, ""), lesson.id).toBe(p.replace(/\s/g, ""));
      }
    }
  });

  it("leaves emoji out of what's spoken without moving the other letters", () => {
    const t = "Hi 👋🏽 there 🧑‍💼!";
    expect(speakable(t)).toHaveLength(t.length);
    expect(speakable(t)).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(speakable(t).indexOf("there")).toBe(t.indexOf("there"));
    expect(speakable("Score: −35.")).toBe("Score: -35.");
  });
});

describe("choosing a voice", () => {
  const v = (name: string, lang = "en-US", localService = true): VoiceInfo => ({ name, lang, localService });

  it("never picks a voice that sends the text away", () => {
    expect(pickVoice([v("Google US English", "en-US", false)])).toBeNull();
    expect(pickVoice([v("Google US English", "en-US", false), v("Microsoft David")])?.name).toBe("Microsoft David");
  });

  it("only picks English voices", () => {
    expect(pickVoice([v("Thomas", "fr-FR"), v("Monica", "es-ES")])).toBeNull();
    expect(pickVoice([v("Android voice", "en_US")])?.name).toBe("Android voice");
  });

  it("prefers the clear voices, and skips the joke ones on Macs", () => {
    expect(pickVoice([v("Bubbles"), v("Albert"), v("Samantha")])?.name).toBe("Samantha");
    expect(pickVoice([v("Zarvox"), v("Bells")])).toBeNull();
    expect(pickVoice([v("Microsoft David Desktop"), v("Microsoft Zira Desktop")])?.name).toBe("Microsoft Zira Desktop");
  });
});
