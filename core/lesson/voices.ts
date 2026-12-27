// Chooses which voice reads lessons aloud. Only voices installed on the computer count: others send
// the text to a company's server to be read, and nothing a student does here should leave the computer.

export interface VoiceInfo {
  name: string;
  /** Like "en-US" (some Android phones write "en_US"). */
  lang: string;
  /** True when the voice runs on this computer. */
  localService: boolean;
  default?: boolean;
}

/** The clearest English voices that come with Windows, Macs, iPhones and Chromebooks, best first. */
const GOOD = ["Samantha", "Ava", "Allison", "Zira", "Chrome OS US English", "Karen", "Daniel", "Mark", "David"];

/** Macs also come with joke voices, and some of them sing. */
const JOKES =
  /^(?:Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Fred|Junior|Kathy|Ralph)\b/;

export function pickVoice<V extends VoiceInfo>(voices: readonly V[]): V | null {
  const english = voices.filter((v) => v.localService && /^en\b|^en_/i.test(v.lang) && !JOKES.test(v.name));
  const score = (v: V) => {
    const rank = GOOD.findIndex((name) => v.name.includes(name));
    return (rank < 0 ? 0 : 20 - rank) + (/enhanced|premium|natural/i.test(v.name) ? 30 : 0) + (/US$/i.test(v.lang) ? 3 : 0) + (v.default ? 2 : 0);
  };
  return english.reduce<V | null>((best, v) => (best && score(best) >= score(v) ? best : v), null);
}
