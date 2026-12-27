// "Crack the case" games: three cases, six checks to spend, then a verdict on each.

import type { CaseGame } from "../types";
import { base, file } from "../author";

const REAL_FAKE: [string, string] = ["It's real", "It's fake"];
const TRUE_FALSE: [string, string] = ["Holds up", "Doesn't hold up"];
const SAFE_SCAM: [string, string] = ["It's safe", "It's a scam"];

export const CASES: CaseGame[] = [
  {
    ...base("essay-evidence", "school", "The Essay Case", "Did a student use AI? What counts as proof?", "You're on the student honor council. Three essays were reported, and a mistake would hurt someone.", "21.4", "A detector score is never proof by itself. Look at drafts, talk to the person, and be fair."),
    kind: "case",
    cases: [
      file("Ana's essay got a 91% \"AI\" score from a detector. Ana says she wrote it.", [["See her drafts", "Eleven saved versions over six days, with crossed-out ideas."], ["Talk to Ana", "She explains every point, and why she cut one."], ["Run the detector again", "This time it says 34%."], ["Ask her friends", "They say she's nice."]], ["She wrote it", "AI wrote it"], 0, "Drafts and a clear explanation beat a score that changes each time."),
      file("Ben's report quotes three books. A classmate says something's off.", [["Look up the books", "Two of the three don't exist."], ["Talk to Ben", "He can't say where he found the quotes. Then he admits he asked a chatbot for them."], ["Check the spelling", "Perfect. That proves nothing."], ["Check the font", "The same as everyone's."]], ["He did the research", "AI made up sources"], 1, "Books that don't exist are strong evidence. Good spelling isn't."),
      file("Kai's writing suddenly got much better this month. Someone reported it.", [["Talk to Kai's teacher", "Kai has come to writing help every Tuesday since September."], ["Read an in-class essay", "Handwritten in front of the teacher, and just as good."], ["Run a detector", "\"Unsure.\""], ["Read the report", "It only says \"too good to be true.\""]], ["Kai improved", "AI wrote it"], 0, "People get better. That's what school is for."),
    ],
  },
  {
    ...base("really-sam", "friends", "Is That Really Sam?", "Someone sounds exactly like your friend.", "You got three strange messages. Find out who's really behind them.", "4.4", "Voices and photos can be copied. Check using a way you already had to reach the person."),
    kind: "case",
    cases: [
      file("A voice message from Sam: \"I lost my phone, send $50 to this account, hurry!\" It sounds just like Sam.", [["Call Sam's usual number", "Sam picks up. \"What? I'm at practice.\""], ["Listen again for the voice", "It's a perfect match. AI needs only a short clip to copy one."], ["Check the account name", "It belongs to someone you've never heard of."], ["Ask it a question", "No answer, just \"HURRY.\""]], ["It's Sam", "It's a fake"], 1, "Calling the number you already had settles it. A matching voice doesn't."),
      file("A text from a new number: \"Hey it's Sam, got a new phone! Save this number?\"", [["Message Sam in your old group chat", "Sam replies there: \"yep that's me, dropped the old one in a lake.\""], ["See what it asks for", "Nothing. No money, no codes, no links."], ["Search the number online", "No results. That's normal for a new number."], ["Look at the photo", "It's Sam's face. Anyone could copy that."]], ["It's Sam", "It's a fake"], 0, "The real Sam says so in your old group chat, a place you already trust."),
      file("A video call from \"Sam\": \"I need the code that was just texted to you.\" The picture keeps freezing.", [["Ask about yesterday's lunch", "\"Uh, bad connection. The code?\""], ["Look at the code message", "\"Never share this code with anyone.\""], ["Text the real Sam", "\"I'm not calling you??\""], ["Look at the video quality", "Blurry. Real calls get blurry too."]], ["It's Sam", "It's a fake"], 1, "Asking for a login code is the giveaway. Never share one."),
    ],
  },
  {
    ...base("screenshot-case", "friends", "The Screenshot", "A screenshot is starting a fight. Is it real?", "Drama is spreading through your grade. You can check before anyone gets hurt.", "27.2", "Screenshots are easy to fake. Talk to the person before you pass one on."),
    kind: "case",
    cases: [
      file("A screenshot shows Jo calling the whole team \"losers.\"", [["Ask Jo to show the chat", "The real chat has no such message."], ["Look closely at the picture", "The time says 25:14."], ["Find out who shared it first", "An account made yesterday."], ["Count the shares", "Forty already. Shares don't prove anything."]], REAL_FAKE, 1, "There's no 25:14, and the real chat shows nothing."),
      file("A screenshot says the school dance moved to the 14th.", [["Check the school website", "\"New date: the 14th.\""], ["Ask the dance committee", "\"Yes! The gym floor is being fixed.\""], ["Look at the picture", "It looks normal. So would a fake one."], ["Read the comments", "Half say yes, half say no."]], REAL_FAKE, 0, "The school's own site says the same thing."),
      file("A photo shows a classmate cheating with a phone during the math test.", [["Ask the teacher about that day", "Phones were in a locked box. The box is in the photo, too."], ["Look at the background", "The clock has no hands, and the poster's letters are nonsense."], ["Ask who took it", "Nobody will say."], ["Ask how people feel", "Angry. That isn't evidence."]], REAL_FAKE, 1, "Garbled letters and a locked phone box. Someone made this, and it could really hurt a person."),
    ],
  },
  {
    ...base("viral-photos", "online", "Three Viral Photos", "Each has a million views. Which ones are real?", "You check photos for a news site. Three are going viral right now.", "4.1", "Some amazing photos are real, and some ordinary ones are fake. Find where a photo came from."),
    kind: "case",
    cases: [
      file("Photo: a bright pink lake.", [["Look up the place", "Several countries have pink lakes. Salt-loving algae and tiny living things color them."], ["Find the photographer", "They posted 30 more shots from the same day."], ["Zoom in on the shore", "Footprints, trash, a normal shoreline."], ["Read the comments", "\"So fake lol\""]], REAL_FAKE, 0, "It sounds made up, but pink lakes exist, and the photographer has a whole set."),
      file("Photo: a polar bear riding a subway.", [["Search for the oldest copy", "It's from an AI art page, tagged \"made with AI.\""], ["Ask the subway company", "\"No bears. We'd remember.\""], ["Zoom in on the signs", "The letters aren't in any language."], ["Check the views", "2 million. Bears are popular."]], REAL_FAKE, 1, "It started on an AI art page, tagged \"made with AI.\""),
      file("Photo: \"Huge crowd at today's concert!\"", [["Search for the same picture", "It's from a different concert, six years ago."], ["Check today's weather there", "It rained all day. The photo is sunny."], ["Zoom in on faces", "All normal. It's a real photo."], ["Count the crowd", "Very big."]], ["Shows today's concert", "Not today's concert"], 1, "A real photo with a false caption. No AI needed to fool people."),
    ],
  },
  {
    ...base("breaking-news", "online", "Breaking News?", "Check three headlines before they spread.", "Three headlines just hit your phone. Your family group chat is about to share them.", "4.2", "Look for a second source that found out by itself, not one that copied the first."),
    kind: "case",
    cases: [
      file("\"City to close ALL libraries forever,\" says CityNewsNow24.", [["Look at the city's website", "Libraries are closed Monday, for a holiday."], ["Look up CityNewsNow24", "It was made last week and names no writers."], ["Search other news", "Nobody else is reporting it."], ["Look at the design", "It looks very professional."]], TRUE_FALSE, 1, "One holiday turned into \"forever.\" The site has no real writers."),
      file("\"Scientists teach bees to roll tiny balls.\"", [["Find the study", "It's in a real science journal, with video."], ["Search other news", "Several big papers talked to the scientists."], ["Ask a chatbot", "It says yes, but gives no source."], ["Think: does it sound silly?", "Very. That isn't evidence."]], TRUE_FALSE, 0, "Silly but true. Bumblebees really did roll little balls in a study."),
      file("\"Famous actor says: quit school at 12.\" There's a video.", [["Find the full interview", "The actor said \"DON'T quit school.\" It was cut."], ["Check the actor's own page", "\"That clip is edited. Stay in school!\""], ["Watch the mouth", "It jumps in one place."], ["Check the likes", "300,000."]], TRUE_FALSE, 1, "Someone cut out one word. The full interview says the opposite."),
    ],
  },
  {
    ...base("too-perfect-star", "online", "The Perfect Influencer", "Is this account a person?", "Three popular accounts, and at least one isn't a person at all. Look into them.", "29.1", "AI \"people\" can have fans and ads. You deserve to know who, or what, is talking to you."),
    kind: "case",
    cases: [
      file("@luna.everywhere posts from a different country every day. Perfect photos, 800,000 followers.", [["Read the whole profile", "At the very bottom: \"virtual creator.\""], ["Compare her photos", "Her earrings change shape within the same post."], ["Look for other people's photos of her", "None. Nobody has ever met her."], ["Read the comments", "\"You're so real\""]], ["A real person", "Made with AI"], 1, "It said so, in tiny letters at the bottom."),
      file("@grandpa_joe_skates, 71, does skateboard tricks. Comments say \"obviously AI.\"", [["Look for a live event", "He skated at a city park in front of a crowd."], ["Look for local news", "A TV crew filmed him last spring."], ["Watch his old videos", "Three years of falls and slow progress."], ["Count the \"fake\" comments", "Hundreds. They're wrong."]], ["A real person", "Made with AI"], 0, "Other people filmed him in real life. Now real people get called fake, too."),
      file("@study.with.max answers every message in one second, all day and night.", [["Message at 4 a.m.", "A cheerful answer in one second."], ["Ask \"Are you a bot?\"", "\"Great question! I'm Max, powered by AI.\""], ["Look at the profile photo", "A normal-looking guy. The photo proves nothing."], ["Ask the same thing twice", "Two answers with nearly the same words."]], ["A real person", "Run by AI"], 1, "Nobody answers in one second at 4 a.m. And if you ask, it says it's AI."),
    ],
  },
  {
    ...base("too-good-deals", "shop", "Too Good to Be True", "Three amazing deals. Which one is honest?", "You've saved up $60, and three stores want it.", "27.3", "AI makes fake stores look real in minutes. Check the address and the way they want to be paid."),
    kind: "case",
    cases: [
      file("A new game console for $49 at \"MegaTechh-Outlet.\"", [["Read the web address closely", "\"Tech\" has two h's. It's copying a real store."], ["See how they take payment", "Gift cards only."], ["Look for a phone number", "There isn't one."], ["Look at the design", "Beautiful. AI can build that in minutes."]], SAFE_SCAM, 1, "A misspelled name and gift cards only. That's a fake store."),
      file("Half-price headphones at a big store you know, sent by email.", [["Go to the store's site yourself", "The same sale is on the front page."], ["Check the sender's address", "It ends in the store's real name."], ["Read the return rules", "30 days, clear and normal."], ["Ask why it's cheap", "A newer model came out."]], SAFE_SCAM, 0, "The store's own site has the same deal on its front page."),
      file("A used bike for $40, \"like new.\" The seller is in a hurry.", [["Ask to see it in person", "\"Can't. Pay first and I'll ship it.\""], ["Search for the photo", "It's from a bike company's catalog."], ["Ask for a photo with today's date", "They stop answering."], ["Read the description", "Very well written."]], SAFE_SCAM, 1, "A catalog photo and \"pay first.\" There's no bike."),
    ],
  },
  {
    ...base("miracle-gadget", "shop", "\"Powered by AI\"", "Is there any AI inside?", "Everything in this store says \"AI.\" You decide which ones mean it.", "29.1", "\"AI\" sells things. Ask what it learned from and what it does that a simple gadget can't."),
    kind: "case",
    cases: [
      file("An \"AI toaster\" that \"knows your perfect toast.\"", [["Read the manual", "It has a timer with six settings."], ["Open the app", "There's no app."], ["Ask what it learned from", "\"It's... very smart.\""], ["Look at the box", "\"AI\" appears nine times."]], ["Really uses AI", "Just a sticker"], 1, "A timer with six settings is a toaster."),
      file("A bird feeder camera that \"names every visitor.\"", [["Ask what it learned from", "Thousands of labeled bird photos."], ["Show it five birds", "It gets four and says \"not sure\" on the fifth."], ["Read the reviews", "People share lists of birds it found."], ["Look at the box", "A nice bird."]], ["Really uses AI", "Just a sticker"], 0, "It learned from examples, and it can say when it isn't sure."),
      file("An \"AI pencil\" that \"writes better essays.\"", [["Take it apart", "Wood and graphite."], ["Try it", "Your essay is exactly as good as you are."], ["Read the tiny print", "\"AI stands for Awesome Ink.\""], ["Check the price", "$24."]], ["Really uses AI", "Just a sticker"], 1, "It's a pencil. A $24 pencil."),
    ],
  },
  {
    ...base("health-hacks", "health", "Health Hacks", "Three videos promise quick fixes.", "Your cousin sends you health videos all day. Check them before anyone tries one.", "22.5", "Fake doctors are easy to make with AI. Look for real medical groups, and ask a doctor or nurse."),
    kind: "case",
    cases: [
      file("\"Dr. Glow\" says a purple drink cures colds in an hour. He wears a white coat.", [["Look up Dr. Glow", "No doctor by that name exists. The video is AI-made."], ["Look up cures for colds", "Doctors agree: no drink cures a cold. Rest helps."], ["Read the link below", "Buy the purple drink, $39."], ["Look at the coat", "Very white."]], TRUE_FALSE, 1, "A made-up doctor selling a drink. A coat isn't a license."),
      file("\"Washing your hands for 20 seconds helps stop germs.\"", [["Check a health agency", "The CDC says the same: at least 20 seconds with soap."], ["Ask the school nurse", "\"Yes! Please tell everyone.\""], ["See if they're selling something", "Nothing."], ["Check the views", "Only 212."]], TRUE_FALSE, 0, "Boring, true, and nobody's getting rich from it."),
      file("\"This AI app finds any illness from a selfie.\"", [["Look for tests by doctors", "None. The company won't share any."], ["Read the terms", "\"For entertainment only.\" It also keeps your photo."], ["Send the same selfie twice", "First \"healthy,\" then \"see a doctor.\""], ["Look at the reviews", "Five stars, all from the same day."]], TRUE_FALSE, 1, "Two answers for one face, and the tiny print says it's a toy."),
    ],
  },
  {
    ...base("dream-rental", "travel", "The Dream Beach House", "Is the vacation home really there?", "Your family found three places to stay. Check them before anyone pays.", "13.2", "AI can make a photo of a house that doesn't exist. A map, a call and a safe way to pay will tell you more."),
    kind: "case",
    cases: [
      file("A beach palace for $30 a night. \"Pay me directly, not on the site!\"", [["Look at the address on a map", "It's a parking lot."], ["Look closely at the photos", "The stairs go into a wall."], ["Ask to pay on the website", "\"Site is broken, send money direct.\""], ["Read the description", "\"Paradise\" appears 11 times."]], SAFE_SCAM, 1, "There's a parking lot at that address. And paying outside the site means no protection."),
      file("A plain cabin with bad photos and 140 reviews.", [["Read the reviews", "Real details: \"shower is tiny, stars are amazing.\""], ["Look at a map", "There's a cabin right there."], ["Call the owner", "They pick up, and there's a rooster in the background."], ["Judge the photos", "Dark and crooked."]], SAFE_SCAM, 0, "Bad photos, honest place. The reviews and the map agree."),
      file("An email says: \"Your booking has a problem. Enter your card again.\"", [["Open the booking site yourself", "Your booking is fine. No problem shown."], ["Check the sender", "bookings@secure-help-77.example"], ["Call the place", "\"We didn't send that.\""], ["See if it knows your name", "It does. Leaked lists include names."]], SAFE_SCAM, 1, "The real site shows no problem. The email was after the card number."),
    ],
  },
  {
    ...base("animal-clips", "nature", "Wild Clips", "Real animals or AI animals?", "You're picking videos for a nature channel, and only real animals are allowed.", "4.1", "Nature is weird enough to look fake. A good source beats a good guess."),
    kind: "case",
    cases: [
      file("A video of an octopus changing color and shape in a second.", [["Ask a marine biologist", "\"They do that all the time. It's skin cells and muscles.\""], ["Find the source", "A research boat, with the date and location."], ["Watch frame by frame", "The rocks and water stay steady."], ["Read the comments", "\"AI is getting too good\""]], REAL_FAKE, 0, "Octopuses really can do this, and a research team filmed it."),
      file("A security camera clip: rabbits bouncing on a trampoline at night.", [["Watch frame by frame", "One rabbit melts into another."], ["Find the source", "An account that posts AI animal clips every day."], ["Check the clock in the corner", "The numbers are nonsense."], ["Ask your aunt", "She's shared it four times."]], REAL_FAKE, 1, "Rabbits don't melt together. Grainy night video hides mistakes well."),
      file("A photo of a bright blue \"rainbow owl.\"", [["Search a bird database", "No such owl."], ["Find the oldest copy", "An AI picture page."], ["Ask a birder", "\"I wish.\""], ["Count the shares", "90,000."]], REAL_FAKE, 1, "No database has it, and it began on an AI page."),
    ],
  },
  {
    ...base("space-signal", "nature", "Signal From Space", "The AI found something. Planet, or glitch?", "You work at a telescope. An AI flagged three stars that may have planets.", "24.4", "AI points at what's interesting. Scientists check it again, in a different way, before they say \"discovery.\""),
    kind: "case",
    cases: [
      file("Star A gets a little dimmer every 12 days, like clockwork.", [["Check more dates", "Nine dips, exactly 12 days apart."], ["Use a second telescope", "It sees the same dips."], ["Look at the shape", "Smooth and even, like something round passing by."], ["Ask the AI if it's sure", "\"97%.\" It can't check itself."]], ["Likely a planet", "Not a planet"], 0, "Regular, smooth, and seen by two telescopes."),
      file("Star B went dark once, for two hours.", [["Check more dates", "It never happened again."], ["Check the telescope log", "A bird sat on the cover. For two hours."], ["Look at nearby stars", "They all went dark at the same moment."], ["Ask the AI if it's sure", "\"88%.\""]], ["Likely a planet", "Not a planet"], 1, "Every star went dark together. The problem was here on Earth."),
      file("Star C dims every 4 days, by almost half.", [["Look at how much it dims", "Far too much. Planets block only a tiny bit of light."], ["Look at the color", "It changes, as if there were two stars."], ["Ask another scientist", "\"Two stars circling each other. It happens a lot.\""], ["Ask the AI if it's sure", "\"91%.\""]], ["Likely a planet", "Not a planet"], 1, "Regular, but far too big a dip. It's two stars, not a planet."),
    ],
  },
  {
    ...base("invoice-inbox", "work", "The Boss Needs It Now", "Three urgent requests, one of them real.", "You're the new assistant at a small company, and the boss is traveling.", "27.1", "Urgent, secret and about money: that mix means stop and check with a person."),
    kind: "case",
    cases: [
      file("Email from the boss: \"Send $900 to a new account today. Don't tell anyone, I'm in a meeting.\"", [["Call the boss", "\"I never sent that!\""], ["Check the sender's address", "One letter in the company name is different."], ["Compare the writing style", "It sounds just like her. AI can copy a style."], ["Check the time", "Sent during work hours."]], ["It's real", "It's a scam"], 1, "The boss never sent it. One phone call can save $900."),
      file("Email from the printer company: \"Your usual bill is ready, $64.\"", [["Compare with last month", "The same amount and the same account."], ["Check the sender's address", "Same as always."], ["Log in to their site yourself", "The bill is there."], ["Look at the logo", "Correct. Logos are easy to copy."]], ["It's real", "It's a scam"], 0, "Same amount, same account, and it's on their site."),
      file("A video call: the boss's face and voice, asking for the company password.", [["Hang up and call her number", "\"I'm on a plane. That wasn't me.\""], ["Ask what you talked about Monday", "\"Let's focus on the password.\""], ["Read the company rules", "\"Nobody will ever ask for your password.\""], ["Judge the video", "It looks great. That's the scary part."]], ["It's real", "It's a scam"], 1, "Even live video can be faked. Calling back on a known number works."),
    ],
  },
  {
    ...base("robot-report", "work", "The AI Did It", "Something went wrong at work. Who, or what, caused it?", "You investigate mistakes. Everyone blames the AI, but is that fair?", "15.5", "\"The AI did it\" is rarely the whole story. People chose the data, the goal and whether to check."),
    kind: "case",
    cases: [
      file("The hotel's AI booked one room for two families.", [["Read the booking log", "The AI marked the room as taken. Someone typed over it."], ["Ask the night clerk", "\"I changed it by hand. The screen was slow.\""], ["Test the AI", "It handles 100 bookings with no errors."], ["Ask the guests", "They're tired."]], ["The AI's mistake", "A person's mistake"], 1, "The log shows a person overrode it. The slow screen needs fixing, too."),
      file("A bakery's AI ordered 900 pounds of flour instead of 90.", [["Read what the baker typed", "\"90.0 lbs.\""], ["Read what the AI read", "\"900 lbs.\" It dropped the dot."], ["Ask if anyone approved it", "Orders go out with no check."], ["Look at the flour", "There's a lot of it."]], ["The AI misread it", "The baker typed it wrong"], 0, "The baker typed it correctly. And someone should have to approve big orders."),
      file("A store's AI stopped sending coupons to one neighborhood.", [["Ask what goal it was given", "\"Send coupons only where people spend the most.\""], ["Ask who picked the goal", "A manager, in a hurry."], ["Check for a glitch", "None. It did exactly what it was told."], ["Ask the shoppers", "They noticed, and they're hurt."]], ["The AI broke", "A person chose a bad goal"], 1, "It worked perfectly toward an unfair goal. People choose the goal."),
    ],
  },
];
