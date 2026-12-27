"use client";

// Teach it to see: draw examples, watch a real neural network practice on them, then test it with
// new drawings. The learning is in core/lab/ (doodle.ts, net.ts, teach.ts). Drawings stay in this
// page's memory: they are never saved or sent anywhere.

import { useState } from "react";
import { useAnimator } from "@/components/motion/useAnimator";
import { GRID, inkLength, toGrid, type Doodle } from "@/core/lab/doodle";
import { guess, practice, type Net } from "@/core/lab/net";
import { SETS, THINGS, sampleDoodle, type ThingId } from "@/core/lab/samples";
import { NEURONS, planLesson } from "@/core/lab/teach";
import { seededRandom } from "@/core/lesson/shuffle";
import { finishChallenge } from "@/services/progress/localLabStore";
import { DrawPad, MiniDoodle, NumberGrid } from "./Doodles";
import { Card } from "./parts";

const FEWEST = 3;
const MOST = 12;
/** Less ink than this is an accidental tap, not a drawing. */
const TAP = 0.25;

interface Topic {
  id: string;
  names: string[];
  /** "a cat", for "Draw a cat". */
  ones: string[];
  things: ThingId[];
}
const TOPICS: Topic[] = [
  ...SETS.map((s) => ({ id: s.id, names: s.things.map((t) => THINGS[t].name), ones: s.things.map((t) => THINGS[t].one), things: s.things })),
  { id: "own", names: ["A", "B"], ones: ["thing A", "thing B"], things: [] },
];
// The little pictures on the topic buttons. Fixed, so the server and the browser draw the same ones.
const ICONS = Object.fromEntries(TOPICS.map((t) => [t.id, t.things.map((thing, i) => sampleDoodle(thing, seededRandom(40 + i)))]));

const grids = new WeakMap<Doodle, Float32Array>();
/** toGrid, but only worked out once for each finished drawing. */
function gridOf(d: Doodle): Float32Array {
  const known = grids.get(d) ?? toGrid(d);
  grids.set(d, known);
  return known;
}

interface Brain {
  net: Net;
  /** Practice drawings seen so far, out of how many. */
  seen: number;
  of: number;
}
interface Verdict {
  /** What the student says it was. null = something it was never taught. */
  truth: number | null;
  guessed: number;
  sure: number;
}

export default function DrawLab() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [allPiles, setAllPiles] = useState<Record<string, Doodle[][]>>({});
  const piles = allPiles[topic.id] ?? topic.names.map(() => []);
  const [turn, setTurn] = useState(0);
  const [ink, setInk] = useState<Doodle>([]);
  const [stage, setStage] = useState<"teach" | "practice" | "test">("teach");
  const [brain, setBrain] = useState<Brain | null>(null);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const { play, stop } = useAnimator();

  const drawn = inkLength(ink) >= TAP;
  const ready = piles.every((p) => p.length >= FEWEST);
  /** The drawing to show as numbers: the one on the pad, or else the last one added. */
  const sample = drawn ? ink : (piles[turn][piles[turn].length - 1] ?? piles.flat()[0]);
  const trained = brain !== null && brain.seen === brain.of;
  // While testing: the drawing as numbers, and what the network makes of it, updated as you draw.
  const sees = drawn ? toGrid(ink) : null;
  const now = trained && sees ? guess(brain.net, sees) : null;

  function choose(next: Topic) {
    stop();
    setTopic(next);
    setTurn(0);
    setInk([]);
    setBrain(null);
    setVerdict(null);
    setScore({ right: 0, total: 0 });
    setStage("teach");
  }

  function keep(next: Doodle[][]) {
    setAllPiles({ ...allPiles, [topic.id]: next });
    // Next up: whichever pile has the fewest drawings.
    const sizes = next.map((p) => p.length);
    setTurn(sizes.indexOf(Math.min(...sizes)));
  }
  const withDrawing = (pile: number) => piles.map((p, i) => (i === pile ? [...p, ink].slice(-MOST) : p));
  function add() {
    keep(withDrawing(turn));
    setInk([]);
  }
  function addSamples() {
    keep(piles.map((p, i) => [...p, ...Array.from({ length: Math.max(0, 5 - p.length) }, () => sampleDoodle(topic.things[i], Math.random))]));
  }

  function train(from: Doodle[][]) {
    const { net, plan } = planLesson(from, Math.random);
    setStage("practice");
    setInk([]);
    setVerdict(null);
    let seen = 0;
    play((ms) => {
      // Slow at first, because that's when the neurons change the most.
      const part = Math.min(1, ms / 3200);
      const upTo = Math.floor(plan.length * part ** 1.9);
      practice(net, plan.slice(seen, upTo));
      seen = upTo;
      setBrain({ net, seen, of: plan.length });
      return part === 1;
    });
  }

  function answer(truth: number | null) {
    if (!now) return;
    setVerdict({ truth, guessed: now.best, sure: now.chances[now.best] });
    if (truth === null) finishChallenge("draw", "surprise");
    else {
      setScore((s) => ({ right: s.right + (now.best === truth ? 1 : 0), total: s.total + 1 }));
      if (score.total + 1 >= 5) finishChallenge("draw", "tested");
    }
  }
  function another() {
    setVerdict(null);
    setInk([]);
  }
  function fix(pile: number) {
    const next = withDrawing(pile);
    keep(next);
    finishChallenge("draw", "fixed");
    train(next);
  }
  function drawForMe() {
    setVerdict(null);
    const all = Object.keys(THINGS) as ThingId[];
    const known = topic.things.length > 0 && Math.random() < 0.75 ? topic.things : all;
    setInk(sampleDoodle(known[Math.floor(Math.random() * known.length)], Math.random));
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[26.5rem_minmax(0,1fr)]">
      {/* Left: the pad, or the neurons while it practices. */}
      <div className="unit-panel flex flex-col gap-4 rounded-3xl p-4 sm:p-5">
        {stage === "practice" ? (
          <>
            <PanelTitle aside={`${NEURONS} neurons`}>{trained ? "This is what it learned to look for" : "Learning what to look for…"}</PanelTitle>
            <div className="grid flex-1 grid-cols-4 content-center gap-2.5">
              {brain && Array.from({ length: NEURONS }, (_, h) => <NumberGrid key={h} values={brain.net.w1} from={h * GRID * GRID} positive="--dog" negative="--cat" stamp={brain.seen} className="w-full rounded-xl" />)}
            </div>
            <p className="text-sm leading-snug text-muted">
              Each tile is one neuron. <Swatch color="var(--dog)" /> Blue squares: it wants a line there. <Swatch color="var(--cat)" /> Orange: it wants no line there.
            </p>
          </>
        ) : (
          <>
            {stage === "teach" ? (
              <PanelTitle aside={piles[turn].length < FEWEST ? `${piles[turn].length} of ${FEWEST}` : `${piles[turn].length} drawings`}>Draw {topic.ones[turn]}</PanelTitle>
            ) : (
              <PanelTitle aside={score.total > 0 ? `${score.right} of ${score.total} right` : undefined}>Now draw something new</PanelTitle>
            )}
            <DrawPad
              doodle={ink}
              onChange={(d) => {
                setInk(d);
                setVerdict(null);
              }}
              label={stage === "teach" ? `Drawing pad for ${topic.ones[turn]}` : "Drawing pad for testing the AI"}
              hint={stage === "teach" ? "Draw here" : `Draw ${listOr(topic.ones)}. Or something it has never seen.`}
            />
            <div className="flex items-center gap-2.5">
              <button type="button" onClick={() => setInk([])} disabled={ink.length === 0} className="btn-secondary px-5 py-2.5 disabled:opacity-50">
                Clear
              </button>
              {stage === "teach" ? (
                <button type="button" onClick={add} disabled={!drawn || piles[turn].length >= MOST} className={`${ready ? "btn-secondary disabled:opacity-50" : "btn-primary"} flex-1 px-5 py-2.5`}>
                  Add to the {topic.names[turn]} pile
                </button>
              ) : (
                <button type="button" onClick={drawForMe} className="btn-secondary flex-1 px-5 py-2.5">
                  Draw one for me
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Right: what it learns from, or what it thinks. */}
      {stage === "test" ? (
        <div className="flex flex-col gap-4">
          <Card>
            <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-5 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <figure>
                <div className="overflow-hidden rounded-xl ring-1 ring-line">{sees ? <NumberGrid values={sees} positive="--ink" className="w-full" /> : <div className="aspect-square bg-surface-raised" />}</div>
                <figcaption className="mt-2 text-[0.8125rem] leading-snug text-muted">What it sees: 256 numbers</figcaption>
              </figure>
              <figure>
                <div className="grid grid-cols-6 gap-2">
                  {Array.from({ length: NEURONS }, (_, h) => {
                    const strength = now ? Math.max(0, now.fired[h]) / Math.max(0.01, ...now.fired) : 0;
                    return (
                      <div key={h} className="overflow-hidden rounded-lg ring-[var(--unit)] transition-opacity duration-150" style={{ opacity: now ? 0.22 + 0.78 * strength : 0.4, boxShadow: strength > 0.45 ? "0 0 0 2px var(--unit)" : "0 0 0 1px var(--line)" }}>
                        <NumberGrid values={brain!.net.w1} from={h * GRID * GRID} positive="--dog" negative="--cat" stamp={brain!.seen} className="w-full" />
                      </div>
                    );
                  })}
                </div>
                <figcaption className="mt-2 text-[0.8125rem] leading-snug text-muted">Its {NEURONS} neurons. The clear ones fired for this drawing.</figcaption>
              </figure>
            </div>
            <ul className="mt-5 space-y-2.5 border-t border-line pt-5" aria-label="Its guess" aria-live="polite">
              {topic.names.map((name, i) => {
                const chance = now ? now.chances[i] : 0;
                const top = now?.best === i;
                return (
                  <li key={name} className="grid grid-cols-[4.5rem_minmax(0,1fr)_3.25rem] items-center gap-3">
                    <span className={top ? "font-semibold" : "text-muted"}>{name}</span>
                    <span className="h-5 overflow-hidden rounded-full bg-fill">
                      <span className="block h-full origin-left rounded-full transition-transform duration-150" style={{ background: top ? "var(--unit)" : "var(--line-strong)", transform: `scaleX(${chance})` }} />
                    </span>
                    <span className={`text-right tabular-nums ${top ? "font-semibold" : "text-muted"}`}>{now ? `${Math.round(chance * 100)}%` : "–"}</span>
                  </li>
                );
              })}
            </ul>
          </Card>

          <Card className="flex-1">
            {verdict ? (
              <div role="status" className="flex h-full flex-col justify-between gap-4">
                <Outcome verdict={verdict} topic={topic} />
                <div className="flex flex-wrap gap-2.5">
                  {verdict.truth !== null && verdict.truth !== verdict.guessed ? (
                    <>
                      <button type="button" onClick={() => fix(verdict.truth!)} className="btn-primary px-6 py-2.5">
                        Add it and practice again
                      </button>
                      <button type="button" onClick={another} className="btn-secondary px-6 py-2.5">
                        Draw another
                      </button>
                    </>
                  ) : (
                    <button type="button" onClick={another} className="btn-primary px-6 py-2.5">
                      Draw another
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className={now ? "" : "opacity-60"}>
                <h2 className="text-lg">What did you really draw?</h2>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {topic.ones.map((one, i) => (
                    <button key={one} type="button" disabled={!now} onClick={() => answer(i)} className="option px-5 py-2.5 font-medium">
                      {one[0].toUpperCase() + one.slice(1)}
                    </button>
                  ))}
                  <button type="button" disabled={!now} onClick={() => answer(null)} className="option px-5 py-2.5 font-medium">
                    Something else
                  </button>
                </div>
              </div>
            )}
          </Card>
          <button type="button" onClick={() => (another(), setStage("teach"))} className="self-start px-1 text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline">
            ‹ Give it more examples, or teach it something else
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div role="group" aria-label="What to teach it" className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={t.id === topic.id}
                aria-label={t.id === "own" ? "Your own idea" : listOr(t.names)}
                onClick={() => t.id !== topic.id && choose(t)}
                className={`option flex h-16 items-center justify-center px-1 ${t.id === "own" ? "col-span-2 sm:col-span-1" : ""} ${t.id === topic.id ? "option--on" : ""}`}
              >
                {t.id === "own" ? (
                  <span className="leading-tight font-medium sm:text-[0.8125rem]">Your own idea</span>
                ) : (
                  <span className="flex justify-center gap-1.5">
                    {ICONS[t.id].map((d, i) => (
                      <MiniDoodle key={i} doodle={d} className={t.things.length > 2 ? "h-6 w-6 sm:h-7 sm:w-7" : "h-8 w-8 sm:h-9 sm:w-9"} />
                    ))}
                  </span>
                )}
              </button>
            ))}
          </div>

          <Card className="flex flex-1 flex-col">
            {topic.id === "own" && piles.every((p) => p.length === 0) && (
              <p className="mb-4 rounded-2xl bg-fill px-4 py-3 text-[0.9375rem] leading-snug">Think of two things, like a cup and a shoe. One is A, the other is B. The AI never needs to know their names.</p>
            )}
            <ul className="space-y-4">
              {topic.names.map((name, i) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => setTurn(i)}
                    aria-pressed={turn === i}
                    disabled={stage === "practice"}
                    className={`flex w-full items-baseline justify-between rounded-lg text-left ${turn === i && stage === "teach" ? "" : "text-muted hover:text-ink"}`}
                  >
                    <span className="font-semibold">{name}</span>
                    <span className="text-sm">{turn === i && stage === "teach" ? "Drawing this one now" : stage === "teach" ? "Draw this one" : ""}</span>
                  </button>
                  <ul className="mt-2 flex min-h-13 flex-wrap gap-1.5" aria-label={`${name} drawings`}>
                    {piles[i].map((d, k) => {
                      const right = stage === "practice" && brain ? guess(brain.net, gridOf(d)).best === i : null;
                      return (
                        <li key={k}>
                          <button
                            type="button"
                            disabled={stage === "practice"}
                            onClick={() => keep(piles.map((p, j) => (j === i ? p.filter((_, n) => n !== k) : p)))}
                            aria-label={`Remove ${name} drawing ${k + 1}`}
                            title={stage === "teach" ? "Remove" : undefined}
                            className={`block h-13 w-13 rounded-xl border-[1.5px] transition-colors ${
                              right === null ? "border-line bg-surface hover:border-warn" : right ? "border-success bg-success-soft" : "border-warn bg-warn-soft"
                            }`}
                          >
                            <MiniDoodle doodle={d} className="mx-auto h-10 w-10" />
                          </button>
                        </li>
                      );
                    })}
                    {Array.from({ length: Math.max(0, FEWEST - piles[i].length) }, (_, k) => (
                      <li key={`empty-${k}`} className="h-13 w-13 rounded-xl border-[1.5px] border-dashed border-line-strong" aria-hidden />
                    ))}
                  </ul>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-1 items-center gap-5 border-t border-line pt-5">
              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl ring-1 ring-line">{sample ? <NumberGrid values={gridOf(sample)} positive="--unit" className="h-full w-full" /> : <div className="h-full bg-surface-raised" />}</div>
              <p className="max-w-sm leading-snug text-muted">
                {stage === "practice" ? (
                  <>
                    <span className="font-semibold text-ink">Over and over:</span> it guesses, checks the answer, and nudges every weight a tiny bit. Nobody writes a rule like &ldquo;cats have ears.&rdquo;
                  </>
                ) : (
                  <>
                    <span className="font-semibold text-ink">This is all it gets.</span> Not a picture, just 256 numbers: close to 1 where there&apos;s a line, 0 where it&apos;s empty.
                  </>
                )}
              </p>
            </div>

            <div className="mt-5 border-t border-line pt-4">
              {stage === "practice" ? (
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-48 flex-1" role="status">
                    <p className="text-sm text-muted">
                      {trained ? "Done. It looked at " : "Practicing on "}
                      <span className="font-semibold text-ink tabular-nums">{(brain?.seen ?? 0).toLocaleString("en-US")}</span> tilted and stretched copies{trained ? "." : "…"}
                    </p>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-fill-strong" aria-hidden>
                      <div className="h-full origin-left rounded-full bg-[var(--unit)]" style={{ transform: `scaleX(${brain ? brain.seen / brain.of : 0})` }} />
                    </div>
                  </div>
                  <button type="button" disabled={!trained} onClick={() => setStage("test")} className="btn-primary px-7 py-3 text-lg">
                    Test it
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {topic.things.length > 0 ? (
                    <button type="button" onClick={addSamples} disabled={piles.every((p) => p.length >= 5)} className="btn-secondary px-5 py-2.5 disabled:opacity-50">
                      Use sample drawings
                    </button>
                  ) : (
                    <span />
                  )}
                  <button type="button" onClick={() => train(piles)} disabled={!ready} className="btn-primary px-7 py-3 text-lg">
                    {ready ? "Train it" : `Needs ${FEWEST} of each`}
                  </button>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

const listOr = (words: string[]) => (words.length < 3 ? words.join(" or ") : `${words.slice(0, -1).join(", ")} or ${words[words.length - 1]}`);

function PanelTitle({ children, aside }: { children: React.ReactNode; aside?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 className="text-xl">{children}</h2>
      {aside && <p className="text-sm font-medium text-muted tabular-nums">{aside}</p>}
    </div>
  );
}

const Swatch = ({ color }: { color: string }) => <span className="mr-0.5 inline-block h-2.5 w-2.5 rounded-sm" style={{ background: color }} aria-hidden />;

function Outcome({ verdict, topic }: { verdict: Verdict; topic: Topic }) {
  const sure = `${Math.round(verdict.sure * 100)}%`;
  const name = topic.names[verdict.guessed];
  if (verdict.truth === null)
    return (
      <div>
        <h2 className="text-lg">It called that &ldquo;{name}&rdquo;, {sure} sure</h2>
        <p className="mt-1 leading-snug text-muted">It only knows {topic.names.length} answers, so it has to pick one of them. It has no way to say &ldquo;I&apos;ve never seen this.&rdquo;</p>
      </div>
    );
  return verdict.truth === verdict.guessed ? (
    <div>
      <h2 className="text-lg text-success">It got it right</h2>
      <p className="mt-1 leading-snug text-muted">It was {sure} sure. Try to fool it: draw one that&apos;s tiny, sideways or missing a part.</p>
    </div>
  ) : (
    <div>
      <h2 className="text-lg text-warn">You fooled it</h2>
      <p className="mt-1 leading-snug text-muted">
        It was {sure} sure, and wrong. It has never seen {topic.ones[verdict.truth]} like this one. Add your drawing to its examples so it can learn from it.
      </p>
    </div>
  );
}
