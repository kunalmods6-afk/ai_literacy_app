// The picture for every case in the "Crack the case" games. `say` is the line under it, when the
// picture already shows the rest of the words. Without one, the case's own text goes there.
// Drawn on the server: a game's page gets its own three pictures and nothing else.

import type { ReactNode } from "react";
import type { CaseGame } from "@/core/games/types";
import { Call, Email, Headline, Listing, Message, Phone, Profile, Said, Sheet, Shot, Slip, Starlight, Streets, Voice } from "./frames";

export interface Exhibit {
  show: ReactNode;
  say?: string;
}

const EXHIBITS: Record<string, Exhibit[]> = {
  "essay-evidence": [
    { show: <Sheet title="Essay by Ana" sticker="Detector: 91% AI" bad /> },
    { show: <Sheet title="Report by Ben" quotes /> },
    { show: <Sheet title="Essay by Kai" sticker="Best one yet!" /> },
  ],
  "really-sam": [
    { show: <Voice from="Sam" text="I lost my phone, send $50 to this account, hurry!" />, say: "A voice message. It sounds just like Sam." },
    { show: <Message from="New number" note="Not in your contacts" text="Hey it's Sam, got a new phone! Save this number?" />, say: "A text from a number you don't know." },
    { show: <Call name="“Sam”" text="I need the code that was just texted to you." frozen />, say: "A video call. The picture keeps freezing." },
  ],
  "screenshot-case": [
    { show: <Phone time="25:14" title="Team chat"><Said who="Ty">Good game everyone</Said><Said who="Jo">You&apos;re all losers.</Said></Phone>, say: "This screenshot of Jo's message is going around." },
    { show: <Phone time="4:52" title="School dance"><Said who="Dance committee">We&apos;re moving the dance to the 14th!</Said><Said you>Wait, really?</Said></Phone>, say: "Did the school dance really move?" },
    { show: <Shot scene="classroom" /> },
  ],
  "viral-photos": [
    { show: <Shot scene="lake" />, say: "A bright pink lake." },
    { show: <Shot scene="bear" />, say: "A polar bear riding a subway." },
    { show: <Shot scene="concert" />, say: "“Huge crowd at today's concert!”" },
  ],
  "breaking-news": [
    { show: <Headline site="CityNewsNow24" scene="books">City to close ALL libraries forever</Headline>, say: "Is this one true?" },
    { show: <Headline site="News alert" scene="bees">Scientists teach bees to roll tiny balls</Headline>, say: "It sounds silly. Is it true?" },
    { show: <Shot scene="actor" clip="0:09" /> },
  ],
  "too-perfect-star": [
    { show: <Profile handle="luna.everywhere" note="800,000 followers" photos={["beach", "peaks", "city"]} />, say: "A different country every day, and every photo is perfect." },
    { show: <Profile handle="grandpa_joe_skates" note="Age 71" photos={["ramp", "street", "jump"]}><Said>obviously AI</Said></Profile>, say: "He does skateboard tricks. The comments don't believe it." },
    { show: <Profile handle="study.with.max" note="Always online"><Said you>What&apos;s a fraction?</Said><Said>Great question! It&apos;s a part of a whole.</Said><p className="text-[0.75rem] text-muted">Answered in 1 second</p></Profile>, say: "He answers every message in one second, all day and night." },
  ],
  "too-good-deals": [
    { show: <Listing what="game" title="New game console" price="$49" note="MegaTechh-Outlet" />, say: "A brand new console for $49." },
    { show: <Listing what="headphones" title="Headphones" price="Half price" note="From an email with a store's name on it" />, say: "Half off, at a big store you know." },
    { show: <Listing what="bike" title="Used bike, like new" price="$40" note="Message me now, it's going fast!" />, say: "The seller is in a hurry." },
  ],
  "miracle-gadget": [
    { show: <Listing what="toaster" title="AI Toaster" note="“Knows your perfect toast.”" />, say: "Is there any AI in this toaster?" },
    { show: <Listing what="bird" title="AI bird feeder camera" note="“Names every visitor.”" />, say: "Is there any AI in this camera?" },
    { show: <Listing what="pencil" title="AI Pencil" note="“Writes better essays.”" />, say: "Is there any AI in this pencil?" },
  ],
  "health-hacks": [{ show: <Shot scene="drglow" clip="0:31" /> }, { show: <Shot scene="hands" clip="0:20" /> }, { show: <Shot scene="selfie" clip="0:15" /> }],
  "dream-rental": [
    { show: <Listing scene="palace" title="Beach palace" price="$30 a night" note="“Pay me directly, not on the site!”" />, say: "A palace on the beach for $30\u00a0a\u00a0night." },
    { show: <Listing scene="cabin" title="Cabin in the woods" note="140 reviews" />, say: "A plain cabin with bad photos." },
    { show: <Email from="Booking help" subject="Your booking has a problem" button="Enter card">Enter your card again.</Email>, say: "An email about your vacation booking." },
  ],
  "animal-clips": [
    { show: <Shot scene="octopus" clip="0:12" />, say: "This octopus changes color and shape in a second." },
    { show: <Shot scene="rabbits" clip="0:08" />, say: "Rabbits bouncing on a trampoline, caught by a security camera." },
    { show: <Shot scene="owl" />, say: "A bright blue “rainbow owl.”" },
  ],
  "space-signal": [
    { show: <Starlight dips={[12, 24, 36]} depth={0.1} width={1.6} /> },
    { show: <Starlight dips={[17]} depth={0.98} width={0.5} square /> },
    { show: <Starlight dips={[4, 8, 12, 16, 20, 24, 28, 32, 36]} depth={0.46} width={1.2} /> },
  ],
  "invoice-inbox": [
    { show: <Email from="The boss" subject="Today, please">Send $900 to a new account today. Don&apos;t tell anyone, I&apos;m in a meeting.</Email>, say: "An email from the boss, who is traveling." },
    { show: <Email from="The printer company" subject="Your usual bill is ready">Amount due: $64</Email>, say: "A bill, by email." },
    { show: <Call name="The boss" text="What's the company password?" />, say: "A video call with the boss's face and voice." },
  ],
  "robot-report": [
    { show: <Slip title="Hotel, front desk" rows={[["Room 11", "Family A"], ["Room 12", "Family B, Family C"], ["Room 14", "Empty"]]} look={1} /> },
    { show: <Slip title="Bakery order" rows={[["Sugar", "40 lb"], ["Flour", "900 lb"], ["Butter", "25 lb"]]} look={1} /> },
    { show: <Streets /> },
  ],
};

/** Every case needs a picture. Game pages are made during the build, so a missing one stops it. */
export function exhibitsFor(game: CaseGame): Exhibit[] {
  const list = EXHIBITS[game.id];
  if (list?.length !== game.cases.length) throw new Error(`"${game.id}" needs ${game.cases.length} pictures in components/games/exhibits/index.tsx`);
  return list;
}
