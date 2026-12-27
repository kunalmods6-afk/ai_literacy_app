"use client";

// A reading step's paragraphs. AI words get a dotted underline: tap one and a small card says what
// it means. The card is the browser's own popover, so Escape or a tap anywhere else closes it.

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import Listen from "./Listen";
import { stopReading } from "./speech";
import type { TapWord } from "./StepExtras";

/** Puts the card just under its word, or above it when the word is low on the screen. */
function place(card: HTMLElement, word: HTMLElement) {
  const page = document.documentElement;
  const at = word.getBoundingClientRect();
  const middle = at.left + at.width / 2;
  const width = Math.min(336, page.clientWidth - 24);
  const left = Math.min(Math.max(12, middle - width / 2), page.clientWidth - width - 12);
  const above = at.bottom > page.clientHeight * 0.65;
  Object.assign(card.style, {
    width: `${width}px`,
    left: `${left + window.scrollX}px`,
    top: above ? "auto" : `${at.bottom + window.scrollY + 8}px`,
    bottom: above ? `${page.clientHeight - at.top - window.scrollY + 8}px` : "auto",
    transformOrigin: `${middle - left}px ${above ? "100%" : "0"}`,
  });
}

export default function ReadingText({ paragraphs, words, firstParagraph = 0 }: { paragraphs: readonly string[]; words: TapWord[]; /** Where these paragraphs start, when a picture splits the step's text in two. */ firstParagraph?: number }) {
  const base = useId();
  const [open, setOpen] = useState<string | null>(null);
  const mine = words
    .map((w) => ({ ...w, paragraph: w.paragraph - firstParagraph, card: `${base}-${w.term}` }))
    .filter((w) => w.paragraph >= 0 && w.paragraph < paragraphs.length);

  function withWords(text: string, index: number): ReactNode[] {
    const out: ReactNode[] = [];
    let from = 0;
    for (const w of mine.filter((m) => m.paragraph === index)) {
      out.push(
        text.slice(from, w.start),
        <button key={w.term} type="button" id={`${w.card}-word`} popoverTarget={w.card} data-open={open === w.card || undefined} className="tap-word">
          {text.slice(w.start, w.end)}
        </button>,
      );
      from = w.end;
    }
    return [...out, text.slice(from)];
  }

  return (
    <>
      <div className="space-y-4 text-lg leading-[1.7] lg:text-[1.1875rem]">
        {paragraphs.map((p, i) => (
          <p key={p} data-read>
            {withWords(p, i)}
          </p>
        ))}
      </div>
      {mine.map((w) => (
        <div
          key={w.card}
          id={w.card}
          popover="auto"
          data-read-area
          className="word-card"
          onBeforeToggle={(e) => {
            const word = document.getElementById(`${w.card}-word`);
            if (e.newState === "open" && word) place(e.currentTarget, word);
          }}
          onToggle={(e) => {
            const isOpen = e.newState === "open";
            if (!isOpen) stopReading();
            setOpen((now) => (isOpen ? w.card : now === w.card ? null : now));
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <p data-read className="mt-1.5 text-lg leading-snug font-semibold">
              {w.term}
            </p>
            <Listen to="meaning" />
          </div>
          <p data-read className="mt-1.5 leading-relaxed">
            {w.meaning}
          </p>
          <Link href={w.href} className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline">
            Learn it in Lesson {w.lesson}
          </Link>
        </div>
      ))}
    </>
  );
}
