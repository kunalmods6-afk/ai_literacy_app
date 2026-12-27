"use client";

// Reads text on the page out loud, one sentence at a time, and highlights the sentence and the word
// being spoken. It uses a voice installed on the computer, so nothing is sent anywhere. Only one
// thing is read at a time. The button for it is Listen.tsx.

import { useSyncExternalStore } from "react";
import { speakable, splitSentences } from "@/core/lesson/sentences";
import { pickVoice } from "@/core/lesson/voices";

const listeners = new Set<() => void>();
let playing: string | null = null;
let voice: SpeechSynthesisVoice | null = null;
// Kept so the browser doesn't throw away sentences that are still waiting to be spoken.
let queue: SpeechSynthesisUtterance[] = [];

const tell = () => listeners.forEach((l) => l());
const speech = () => (typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null);

function findVoice() {
  voice = pickVoice(speech()?.getVoices() ?? []);
  tell();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    // Chrome loads its list of voices a moment after the page. (Old Safari can't tell us, but has them ready.)
    speech()?.addEventListener?.("voiceschanged", findVoice);
    findVoice();
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) speech()?.removeEventListener?.("voiceschanged", findVoice);
  };
}

/** False on the server, and on computers with no English voice of their own. */
export const useCanListen = () => useSyncExternalStore(subscribe, () => voice !== null, () => false);
export const useIsPlaying = (id: string) => useSyncExternalStore(subscribe, () => playing === id, () => false);

/** The letters from `start` to `end` of an element, however many tags they're spread across. */
function lettersOf(el: Element, start: number, end: number): Range | null {
  const texts = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let passed = 0;
  let started = false;
  while (texts.nextNode()) {
    const node = texts.currentNode as Text;
    const upTo = passed + node.length;
    if (!started && start < upTo) {
      range.setStart(node, start - passed);
      started = true;
    }
    if (started && end <= upTo) {
      range.setEnd(node, end - passed);
      return range;
    }
    passed = upTo;
  }
  return null;
}

/** Colors some letters without changing the page (styles: `::highlight(...)` in globals.css). */
function highlight(name: "reading" | "reading-word", range: Range | null) {
  if (typeof Highlight === "undefined" || !CSS.highlights) return;
  if (!range) return void CSS.highlights.delete(name);
  const mark = new Highlight(range);
  mark.priority = name === "reading-word" ? 1 : 0;
  CSS.highlights.set(name, mark);
}

/** Scrolls so the sentence being read is on screen. */
function follow(range: Range | null) {
  const box = range?.getBoundingClientRect();
  if (!box || (box.top > 96 && box.bottom < window.innerHeight - 24)) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollBy({ top: box.top - window.innerHeight * 0.3, behavior: calm ? "auto" : "smooth" });
}

/** Stops the reading. With an id, only if that's the one being read. */
export function stopReading(id?: string) {
  if (playing === null || (id !== undefined && id !== playing)) return;
  playing = null;
  queue = [];
  speech()?.cancel();
  highlight("reading", null);
  highlight("reading-word", null);
  tell();
}

/** Reads everything marked `data-read` in an area (leaving out areas inside it that have their own button). */
export function startReading(id: string, area: Element) {
  const player = speech();
  if (!player || !voice) return;
  stopReading();
  const sentences = [...area.querySelectorAll<HTMLElement>("[data-read]")]
    .filter((el) => el.closest("[data-read-area]") === area && !el.querySelector("[data-read]") && el.getClientRects().length > 0)
    .flatMap((el) => splitSentences(el.textContent ?? "").map((s) => ({ el, ...s })));
  if (sentences.length === 0) return;

  const thisQueue = sentences.map(({ el, text, start, end }) => {
    const line = new SpeechSynthesisUtterance(speakable(text));
    line.voice = voice;
    line.lang = voice!.lang;
    line.rate = 0.95;
    line.onstart = () => {
      if (queue !== thisQueue) return;
      const letters = lettersOf(el, start, end);
      highlight("reading", letters);
      highlight("reading-word", null);
      follow(letters);
    };
    line.onboundary = (e) => {
      if (queue !== thisQueue || e.name !== "word") return;
      const length = e.charLength || /^\S*/.exec(text.slice(e.charIndex))![0].length;
      highlight("reading-word", lettersOf(el, start + e.charIndex, start + e.charIndex + length));
    };
    line.onend = () => {
      if (queue === thisQueue && line === thisQueue.at(-1)) stopReading(id);
    };
    line.onerror = () => {
      if (queue === thisQueue) stopReading(id);
    };
    return line;
  });
  queue = thisQueue;
  playing = id;
  queue.forEach((line) => player.speak(line));
  tell();
}
