// "Set the dial" games: how strict should an AI alarm be today?

import type { TuneGame } from "../types";
import { base, day } from "../author";

export const TUNE: TuneGame[] = [
  {
    ...base("essay-alarm", "school", "The Essay Alarm", "A detector guesses which essays AI wrote. It's often unsure.", "Your school is testing a detector that guesses if AI wrote an essay. You set how sure it must be.", "21.4", "A detector's score is a guess, not proof. Accusing someone who did the work is a serious mistake, so talk to people first."),
    kind: "tune", bad: "AI-written essays", good: "students' own essays", missed: "copied essay slipped by", falseAlarm: "honest student was accused", missCost: 1, falseCost: 3,
    days: [
      day("A normal week of essays. Accusing an honest student is three times worse than missing a copied essay.", 8, 68, 30),
      day("Many students this week are still learning English. Detectors often rate their simple sentences as suspicious.", 6, 68, 42),
      day("Handwritten in class. Hardly anyone could have used AI.", 2, 66, 26),
      day("Students found an app that makes AI writing look more human. Copied essays score lower now.", 9, 54, 28),
      day("Lab reports. They all follow the same pattern, so honest ones look suspicious too.", 6, 74, 48),
    ],
  },
  {
    ...base("comment-filter", "friends", "The Comment Filter", "Hide mean comments without hiding jokes.", "You run the comments on your club's videos, and an AI scores each one for meanness.", "2.4", "Words mean different things between friends and strangers. A filter only sees the words."),
    kind: "tune", bad: "mean comments", good: "friendly comments", missed: "mean comment got through", falseAlarm: "friendly comment was hidden", missCost: 2, falseCost: 1,
    days: [
      day("An ordinary day. A mean comment getting through is twice as bad as hiding a friendly one.", 9, 68, 30),
      day("Game night! Friends are teasing each other: \"you're so dead,\" \"destroyed you.\" Friendly comments sound rough.", 5, 72, 48),
      day("Trolls found your video. Lots of nasty comments, and they aren't hiding it.", 18, 78, 32),
      day("The trolls got sneaky. They spell insults with symbols, so mean comments score lower.", 12, 50, 26),
      day("A birthday video. Almost everything is sweet.", 3, 66, 20),
    ],
  },
  {
    ...base("spam-filter", "online", "Spam Patrol", "Catch the scams, but don't lose the real mail.", "You set the spam filter for the whole neighborhood's email.", "7.3", "Every filter makes two kinds of mistakes. Fixing one kind makes the other worse."),
    kind: "tune", bad: "scam emails", good: "real emails", missed: "scam reached an inbox", falseAlarm: "real email got blocked", missCost: 1, falseCost: 1,
    days: [
      day("A regular Monday. Both mistakes are equally bad here.", 12, 70, 30),
      day("Big holiday sales. Real store emails are full of \"HURRY!\" and \"FREE!\", so they look more like scams.", 10, 72, 46),
      day("Scammers are using AI to write polite, clean emails. Scams look less suspicious than usual.", 14, 52, 28),
      day("Quiet Sunday. Very few scams going around.", 4, 68, 28),
      day("A clumsy scam wave: tons of messages, terrible spelling.", 20, 82, 34),
    ],
  },
  {
    ...base("rumor-alarm", "online", "Rumor Alarm", "Decide when a post gets a \"check this\" label.", "You run a news app, and an AI scores posts for how likely they are to be false.", "4.2", "Too few labels and rumors fly. Too many and people stop reading labels."),
    kind: "tune", bad: "false posts", good: "true posts", missed: "rumor spread", falseAlarm: "true post was labeled false", missCost: 2, falseCost: 1,
    days: [
      day("A slow news day. A rumor spreading is twice as bad as labeling a true post.", 8, 68, 30),
      day("Strange but true: a goat got onto the subway. True posts sound made up today.", 5, 72, 50),
      day("Election day. Lots of false posts, some of them very carefully written.", 16, 60, 34),
      day("Someone is posting AI pictures of a storm. They look fake once you know.", 13, 80, 32),
      day("Science news. Real findings use careful words and score low.", 5, 64, 18),
    ],
  },
  {
    ...base("card-guard", "shop", "Card Guard", "Stop thieves without freezing honest shoppers.", "You work at a bank. An AI scores every card payment for how strange it looks.", "9.3", "\"Unusual\" isn't the same as \"bad.\" People travel, move and buy odd gifts."),
    kind: "tune", bad: "stolen-card payments", good: "normal payments", missed: "thief's payment went through", falseAlarm: "honest card was frozen", missCost: 3, falseCost: 1,
    days: [
      day("A normal day. Letting a thief through is three times worse than freezing an honest card.", 5, 72, 28),
      day("Summer vacation. Families are paying in cities they've never been to, so normal payments look strange.", 4, 74, 48),
      day("A store was hacked, and thieves are trying many stolen cards at once.", 15, 74, 30),
      day("Thieves are testing cards with tiny $1 payments. Those look ordinary.", 10, 50, 24),
      day("The week before the holidays. Odd gifts, big carts, late-night shopping.", 6, 76, 46),
    ],
  },
  {
    ...base("skin-check", "health", "Second Look", "Which spots should a doctor see?", "You set an AI that scores photos of skin spots. Anything over the line goes to a doctor.", "22.1", "When a miss is dangerous, it's worth having many false alarms. The doctor makes the final call."),
    kind: "tune", bad: "spots that need care", good: "harmless spots", missed: "serious spot was missed", falseAlarm: "extra doctor visit", missCost: 6, falseCost: 1,
    days: [
      day("Regular check-ups. Missing something serious is six times worse than an extra visit.", 5, 68, 30),
      day("The photos came from old phones in dim rooms. Serious spots look less clear.", 6, 52, 30),
      day("Beach town clinic. More people here have spots that need care.", 11, 68, 34),
      day("Teen check-ups. Almost all harmless, mostly freckles.", 2, 66, 22),
      day("The AI had few photos of darker skin in training, so serious spots score lower than they should for today's patients.", 7, 46, 28),
    ],
  },
  {
    ...base("fall-alarm", "health", "The Fall Alarm", "Call for help when someone falls, not when they sit.", "Your grandparent's building has AI sensors that listen for falls. You set the alarm.", "7.3", "Too many false alarms and people switch it off. Then it can't help anyone."),
    kind: "tune", bad: "real falls", good: "everyday bumps", missed: "fall got no help", falseAlarm: "pointless alarm", missCost: 5, falseCost: 1,
    days: [
      day("A quiet day. Missing a fall is five times worse than a pointless alarm.", 3, 74, 28),
      day("Dance class in the lounge. Lots of thumping that isn't falling.", 2, 78, 52),
      day("Icy morning by the front door. More falls than usual, and they're loud.", 7, 78, 32),
      day("New thick carpet. Falls sound softer now.", 4, 48, 20),
      day("Grandchildren visit and jump off everything.", 2, 80, 54),
    ],
  },
  {
    ...base("pool-watch", "health", "Pool Watch", "An AI watches the water with the lifeguards.", "You set the AI camera that alerts the lifeguards when a swimmer may be in trouble.", "22.4", "The AI is an extra pair of eyes. The lifeguard still watches, and still jumps in."),
    kind: "tune", bad: "swimmers in trouble", good: "swimmers having fun", missed: "swimmer needed help sooner", falseAlarm: "lifeguard ran for nothing", missCost: 8, falseCost: 1,
    days: [
      day("Lap swimming, calm water. A miss is eight times worse than a false alarm.", 2, 72, 24),
      day("Pool party! Splashing, diving, and kids playing dead.", 3, 74, 46),
      day("Bright sun on the water. The camera has trouble seeing.", 3, 52, 32),
      day("Beginner lessons. More swimmers get into trouble than usual.", 7, 66, 32),
      day("Breath-holding contest. It looks exactly like trouble.", 2, 78, 56),
    ],
  },
  {
    ...base("brake-test", "travel", "Brake or Go", "Decide when a self-driving car should hit the brakes.", "You tune the brakes of a self-driving shuttle. The AI scores each shape ahead for danger.", "15.2", "Braking for everything isn't safe either. The car has to know what matters."),
    kind: "tune", bad: "real dangers", good: "harmless shapes", missed: "close call", falseAlarm: "hard stop for nothing", missCost: 6, falseCost: 1,
    days: [
      day("Sunny streets. A close call is six times worse than stopping for nothing.", 4, 76, 26),
      day("A windy day. Plastic bags and leaves blow across the road.", 3, 78, 50),
      day("Fog. The cameras can't see people clearly until they're close.", 5, 48, 26),
      day("School is getting out. Kids are near the road everywhere.", 10, 72, 34),
      day("An empty highway at noon. Mostly shadows.", 2, 78, 30),
    ],
  },
  {
    ...base("bag-scan", "travel", "Bag Check", "Which bags should a person open?", "You run the X-ray line at the airport. An AI scores each bag, and high scores get opened by hand.", "7.3", "A dial setting that's perfect on Monday can be wrong on Friday. Keep checking."),
    kind: "tune", bad: "bags with banned items", good: "ordinary bags", missed: "banned item got on", falseAlarm: "bag opened for nothing", missCost: 5, falseCost: 1,
    days: [
      day("A normal morning. Missing a banned item is five times worse than opening a bag for nothing.", 4, 74, 28),
      day("A robotics team is flying to a contest. Wires and batteries everywhere!", 3, 78, 54),
      day("Beach season. Many people forgot about the sunscreen size limit.", 12, 68, 32),
      day("Big winter coats and boots hide things in the picture.", 5, 50, 32),
      day("Business travelers. Tiny bags, neatly packed.", 2, 70, 18),
    ],
  },
  {
    ...base("fire-watch", "nature", "Fire Watch", "Spot smoke early, but ignore the fog.", "You watch a forest with AI cameras that score each picture for smoke.", "7.3", "Send the crew too late and a small fire grows. Send them for fog too often and they're worn out when it's real."),
    kind: "tune", bad: "real smoke", good: "fog, dust and clouds", missed: "fire had time to grow", falseAlarm: "crew drove out for nothing", missCost: 5, falseCost: 1,
    days: [
      day("Clear skies. A missed fire is five times worse than a wasted trip.", 3, 74, 24),
      day("Foggy morning. Fog looks a lot like smoke.", 3, 76, 52),
      day("Hot, dry and windy. More fires start on days like this.", 9, 72, 34),
      day("The fires are far away today, just thin gray lines.", 5, 48, 22),
      day("Farmers are plowing. Dust clouds everywhere.", 2, 80, 50),
    ],
  },
  {
    ...base("poacher-alarm", "nature", "The Midnight Sound", "Hear a chainsaw in a noisy forest.", "Microphones in a rainforest listen for illegal logging. You decide what wakes the rangers.", "24.2", "AI can listen all night. Teaching it what a normal night sounds like is half the work."),
    kind: "tune", bad: "chainsaws and trucks", good: "forest sounds", missed: "trees were cut down", falseAlarm: "rangers woke up for a bug", missCost: 4, falseCost: 1,
    days: [
      day("A still night. Losing trees is four times worse than waking the rangers.", 4, 74, 26),
      day("Cicadas! These insects buzz almost like a saw.", 3, 78, 54),
      day("Heavy rain covers the sound of the saws.", 5, 46, 24),
      day("Loggers were seen nearby. Expect a busy night.", 11, 72, 32),
      day("Dry and calm. A few monkeys arguing.", 3, 72, 22),
    ],
  },
  {
    ...base("toy-inspector", "work", "Toy Inspector", "Pull broken toys off the line.", "You run the last check at a toy factory. An AI camera scores each toy for flaws.", "2.2", "What counts as \"too strict\" depends on what a mistake costs, and who pays for it."),
    kind: "tune", bad: "broken toys", good: "good toys", missed: "broken toy got shipped", falseAlarm: "good toy was thrown out", missCost: 3, falseCost: 1,
    days: [
      day("Wooden blocks. Shipping a broken toy is three times worse than wasting a good one.", 6, 72, 26),
      day("Tie-dye bears! Every one looks different, so good ones look like mistakes.", 4, 76, 52),
      day("A machine is acting up. Lots of cracked wheels.", 16, 74, 30),
      day("Clear plastic boats. Cracks are nearly invisible.", 8, 48, 26),
      day("The machine is fixed, and the toys look great.", 3, 74, 22),
    ],
  },
  {
    ...base("pipe-listener", "work", "The Leak Listener", "Find leaking pipes by sound, before the street floods.", "You fix water pipes. An AI listens underground and scores each sound for leaks.", "9.3", "Digging up a street for nothing costs a lot. So does ignoring a drip. The dial is where you choose."),
    kind: "tune", bad: "real leaks", good: "normal noises", missed: "leak kept running", falseAlarm: "street dug up for nothing", missCost: 1, falseCost: 2,
    days: [
      day("Quiet streets. Digging for nothing is twice as bad as leaving a small leak for later.", 8, 72, 28),
      day("Roadwork next door. The ground is full of noise.", 6, 74, 50),
      day("A hard freeze last night. Pipes are cracking all over.", 17, 74, 32),
      day("Tiny leaks today. They whisper.", 9, 52, 24),
      day("Everyone's running sprinklers. Flowing water sounds a bit like leaking water.", 5, 76, 46),
    ],
  },
];
