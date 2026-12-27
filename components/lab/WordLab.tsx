"use client";

// The word machine: pick what it reads, then watch it write one word at a time, or choose the next
// word yourself. The counting and predicting are in core/lab/words.ts.

import { useMemo, useState } from "react";
import { useAnimator } from "@/components/motion/useAnimator";
import { READINGS } from "@/core/lab/readings";
import { copied, isDone, isEnd, learnWords, lookedAt, nextWords, pickWord, placesSeen } from "@/core/lab/words";
import { finishChallenge } from "@/services/progress/localLabStore";
import { Card, Choices, LabSlider } from "./parts";

const LONGEST = 70;
const WILD = 2.4;

export default function WordLab() {
  const [books, setBooks] = useState<string[]>([READINGS[0].id]);
  const [look, setLook] = useState(1);
  const [surprise, setSurprise] = useState(0.8);
  const [words, setWords] = useState<string[]>([]);
  const [writing, setWriting] = useState(false);
  const { play, stop } = useAnimator();

  const model = useMemo(() => learnWords(READINGS.filter((r) => books.includes(r.id)).map((r) => r.text), look), [books, look]);
  const options = useMemo(() => nextWords(model, words, surprise), [model, words, surprise]);
  const marks = copied(model, words);
  const share = words.length ? Math.round((marks.filter(Boolean).length / words.length) * 100) : 0;
  const context = lookedAt(model, words);
  const places = placesSeen(model, context, 3);
  const full = isDone(words) || words.length >= LONGEST;

  function change(update: () => void) {
    stop();
    setWriting(false);
    update();
  }
  function toggleBook(id: string) {
    const next = books.includes(id) ? books.filter((b) => b !== id) : [...books, id];
    if (next.length === 0) return;
    change(() => {
      setBooks(next);
      setWords([]);
    });
  }

  function write() {
    const page = full ? [] : [...words];
    const from = page.length;
    setWriting(true);
    play((ms) => {
      // One new word about every 85 milliseconds.
      while (page.length < from + 1 + ms / 85 && !stopHere(page)) page.push(pickWord(nextWords(model, page, surprise), Math.random));
      setWords([...page]);
      if (!stopHere(page)) return false;
      setWriting(false);
      if (books.length > 1) finishChallenge("words", "mix");
      if (look === 3 && copied(model, page).filter(Boolean).length >= page.length * 0.4) finishChallenge("words", "copy");
      if (surprise >= WILD) finishChallenge("words", "babble");
      return true;
    });
  }
  const stopHere = (page: string[]) => isDone(page) || page.length >= LONGEST;

  const top = options.filter((o, i) => i === 0 || o.chance >= 0.01).slice(0, 5);
  const reading = surprise < 0.5 ? "Always the likely word" : surprise < 1.1 ? "Mostly likely words" : surprise < WILD ? "Often unlikely words" : "Almost anything goes";

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="unit-panel flex flex-col gap-4 rounded-3xl p-4 sm:p-5">
        <div>
          <p className="text-sm font-semibold">What should it read?</p>
          <div role="group" aria-label="What it reads" className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {READINGS.map((r) => (
              <button key={r.id} type="button" aria-pressed={books.includes(r.id)} onClick={() => toggleBook(r.id)} className={`option rounded-xl px-3 py-2 text-left ${books.includes(r.id) ? "option--on" : ""}`}>
                <span className="block text-[0.9375rem] leading-tight font-semibold">{r.name}</span>
                <span className="mt-0.5 block text-[0.8125rem] leading-tight text-muted">{r.about}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-h-56 flex-1 flex-col rounded-2xl bg-surface p-5 sm:p-6">
          <p className="flex-1 text-xl leading-relaxed sm:text-[1.375rem] sm:leading-relaxed" aria-live="off">
            {words.length === 0 && !writing && <span className="text-muted">Press Write, or pick the first word yourself.</span>}
            {words.map((w, i) => (
              <span key={i}>
                {/* The space goes inside the mark when both words are copied, so the line has no gaps. */}
                {i > 0 && !isEnd(w) && !(marks[i] && marks[i - 1]) && " "}
                <span className={marks[i] ? "bg-[color-mix(in_srgb,var(--unit)_16%,transparent)] box-decoration-clone underline decoration-[var(--unit)] decoration-2 underline-offset-4" : ""}>
                  {i > 0 && !isEnd(w) && marks[i] && marks[i - 1] && " "}
                  {i === 0 || isEnd(words[i - 1]) ? w[0].toUpperCase() + w.slice(1) : w}
                </span>
              </span>
            ))}
            {!full && words.length > 0 && <span className="ml-1.5 inline-block h-[1.1em] w-[3px] translate-y-[0.2em] rounded bg-[var(--unit)]" aria-hidden />}
          </p>
          <p className="mt-4 min-h-5 text-sm text-muted" role="status">
            {words.length >= 7 && !writing && (share > 0 ? `${share}% is copied word for word from the reading (underlined).` : "None of this is copied. These sentences are new.")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button type="button" onClick={writing ? () => change(() => {}) : write} className="btn-primary min-w-36 px-7 py-3 text-lg">
            {writing ? "Stop" : full ? "Write again" : "Write"}
          </button>
          <button type="button" disabled={writing || full} onClick={() => setWords([...words, pickWord(options, Math.random)])} className="btn-secondary px-5 py-3 disabled:opacity-50">
            One word
          </button>
          <button type="button" disabled={words.length === 0} onClick={() => change(() => setWords([]))} className="btn-secondary px-5 py-3 disabled:opacity-50">
            Clear
          </button>
          <p className="ml-auto text-sm text-muted">
            It has read <span className="font-semibold text-ink tabular-nums">{model.read.filter((w) => !isEnd(w)).length.toLocaleString("en-US")}</span> words
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Card className="space-y-4">
          <div>
            <p className="mb-2 font-semibold">How far back it looks</p>
            <Choices
              label="How many words it looks back at"
              options={[
                { value: 1, label: "1 word" },
                { value: 2, label: "2 words" },
                { value: 3, label: "3 words" },
              ]}
              value={look}
              onChange={(v) => change(() => setLook(v))}
            />
          </div>
          <LabSlider label="Surprise" reading={reading} low="Safe" high="Wild" value={surprise} min={0.3} max={2.5} step={0.1} onChange={setSurprise} />
        </Card>

        <Card className="flex-1">
          <h2 className="text-base">
            {words.length === 0 || isEnd(words[words.length - 1]) ? (
              "To start a sentence"
            ) : (
              <>
                After &ldquo;<span className="text-[var(--unit)]">{context.join(" ") || words[words.length - 1]}</span>&rdquo;
              </>
            )}
          </h2>
          <ul className="mt-3 min-h-[11.25rem] space-y-1.5" aria-label="Most likely next words. Pick one to add it.">
            {top.map((o) => (
              <li key={o.word}>
                <button
                  type="button"
                  disabled={writing || full}
                  onClick={() => setWords([...words, o.word])}
                  className="grid w-full grid-cols-[5.5rem_minmax(0,1fr)_2.75rem] items-center gap-3 rounded-lg py-0.5 text-left enabled:hover:bg-fill"
                >
                  <span className="truncate pl-1.5 font-medium">{isEnd(o.word) ? "(the end)" : o.word}</span>
                  <span className="h-4 overflow-hidden rounded-full bg-fill">
                    <span className="block h-full origin-left rounded-full bg-[var(--unit)]" style={{ transform: `scaleX(${Math.max(0.012, o.chance)})` }} />
                  </span>
                  <span className="pr-1.5 text-right text-sm text-muted tabular-nums">{o.chance < 0.01 ? "<1%" : `${Math.round(o.chance * 100)}%`}</span>
                </button>
              </li>
            ))}
            {top.length < 5 && <li className="pl-1.5 text-sm text-muted">Every other word: less than 1% each</li>}
          </ul>
          <div className="mt-4 border-t border-line pt-3">
            <p className="text-sm font-semibold">Where it read that</p>
            <ul className="mt-1.5 min-h-[4.5rem] space-y-1 text-sm leading-snug text-muted">
              {places.map((p, i) => (
                <li key={i} className="truncate">
                  …{p.before.filter((w) => !isEnd(w)).join(" ")} {context[0] !== "." && <span className="text-ink">{context.join(" ")} </span>}
                  <span className="rounded bg-[color-mix(in_srgb,var(--unit)_16%,transparent)] px-1 font-semibold text-ink">{isEnd(p.next) ? "." : p.next}</span> {p.after.filter((w) => !isEnd(w)).join(" ")}…
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
