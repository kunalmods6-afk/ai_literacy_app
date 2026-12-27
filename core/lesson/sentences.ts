// Splits text into sentences, so the Listen button can read and highlight one at a time.

export interface Sentence {
  text: string;
  /** Where it sits in the original text. */
  start: number;
  end: number;
}

/** Short forms that end in a dot without ending the sentence: "Dr.", "e.g.", "U.S." */
const SHORT_FORM = /(?:^|[\s("“])(?:Mr|Mrs|Ms|Dr|St|vs|etc|No|(?:[A-Za-z]\.)+[A-Za-z])\.$/;

export function splitSentences(text: string): Sentence[] {
  const out: Sentence[] = [];
  let start = 0;
  const push = (end: number) => {
    const raw = text.slice(start, end);
    const lead = raw.length - raw.trimStart().length;
    const trimmed = raw.trim();
    if (trimmed) out.push({ text: trimmed, start: start + lead, end: start + lead + trimmed.length });
    start = end;
  };
  // An ending mark, any closing quotes or brackets, then a space (or the end of the text).
  for (const m of text.matchAll(/[.!?…]+["'”’)\]]*(?=\s|$)/g)) {
    const end = m.index + m[0].length;
    const next = text.slice(end).trimStart()[0];
    const goesOn = next !== undefined && next === next.toLowerCase() && next !== next.toUpperCase();
    if (goesOn || SHORT_FORM.test(text.slice(start, end))) continue;
    push(end);
  }
  push(text.length);
  return out;
}

/**
 * What to say out loud for a sentence. Emoji and symbols become spaces, so the voice doesn't read
 * "grinning face". The minus sign (−) becomes a plain hyphen, because some voices may skip the
 * other one and turn "−35" into "35". The length never changes, so a position in this text is the
 * same position on screen.
 */
export function speakable(text: string): string {
  return text.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}✓✕›‹→]/gu, (s) => " ".repeat(s.length)).replace(/−(?=\d)/g, "-");
}
