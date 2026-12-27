// "Train it" games: spend a limited number of example packs so the AI works for everybody.
// Each game has one tempting choice with share 0: data that never comes up in real life.

import type { TrainGame } from "../types";
import { base, group } from "../author";

export const TRAIN: TrainGame[] = [
  {
    ...base("lunch-scanner", "school", "Lunch Line Scanner", "Teach a camera to ring up lunch.", "The cafeteria wants a camera that knows what's on every tray.", "6.5", "Practice on what will really show up, and give the tricky things extra."),
    kind: "train", ai: "lunch scanner", unit: "photos",
    groups: [
      group("Pizza", "Easy to spot, and everyone buys it.", 45, 2.5),
      group("Salads", "No two look the same.", 20, 6),
      group("Soup", "Every soup is a circle.", 15, 5),
      group("Food from home", "Could be anything, from dumplings to leftovers.", 20, 7),
      group("Perfect menu photos", "Free and beautiful. Nobody's lunch looks like this.", 0, 4),
    ],
  },
  {
    ...base("handwriting-reader", "school", "Handwriting Reader", "Teach AI to read everyone's writing, even the messy ones.", "Teachers want an AI that turns handwritten work into typed text.", "16.5", "If only neat writing goes in, only neat writers get a tool that works."),
    kind: "train", ai: "handwriting reader", unit: "pages",
    groups: [
      group("Neat printing", "Clear letters, easy to learn.", 40, 2.5),
      group("Cursive", "The letters hold hands.", 20, 5),
      group("Left-handed smudges", "Ink gets dragged across the page.", 15, 5.5),
      group("Fast, messy notes", "Is that an a or a 9?", 25, 7),
      group("Computer fonts that look handwritten", "Millions of pages, but too perfect to be real.", 0, 4),
    ],
  },
  {
    ...base("voice-helper", "friends", "Voice Helper", "Build a voice assistant that hears the whole friend group.", "Your friends want a voice assistant that understands all of them.", "2.3", "An AI understands the voices it practiced with. The others end up repeating themselves."),
    kind: "train", ai: "voice helper", unit: "recordings",
    groups: [
      group("Adults from TV", "Lots of these, and very clear.", 35, 2.5),
      group("Kids' voices", "Higher, quicker and full of new words.", 30, 5),
      group("Different accents", "Many ways to say the same word.", 25, 6),
      group("People who stutter", "They need the AI to wait and listen.", 10, 5),
      group("Movie robots", "Fun! None of your friends talk like this.", 0, 4),
    ],
  },
  {
    ...base("pet-album", "friends", "The Pet Album", "Sort 5,000 photos so every pet gets found.", "You're building an album that finds everyone's pet by name.", "8.4", "The rare pets need more examples than their numbers suggest, because each one is harder to learn."),
    kind: "train", ai: "pet finder", unit: "photos",
    groups: [
      group("Dogs", "Half the photos. They pose nicely.", 50, 3),
      group("Cats", "Often just a tail leaving the picture.", 30, 4),
      group("Black pets at night", "Two eyes and a shadow.", 12, 6.5),
      group("Hamsters and lizards", "Small, and usually hiding.", 8, 5.5),
      group("Cartoon animals", "Cute, but nobody owns one.", 0, 4),
    ],
  },
  {
    ...base("caption-maker", "online", "Caption Maker", "Write captions that deaf viewers can count on.", "You're training an AI to caption videos for people who can't hear them.", "25.2", "Test with the people who depend on the tool. For them it isn't a bonus, it's the whole video."),
    kind: "train", ai: "caption maker", unit: "clips",
    groups: [
      group("Clear talking", "One person, quiet room.", 40, 2.5),
      group("Several people at once", "Who said that?", 25, 6),
      group("Loud music behind", "Words hide under the beat.", 20, 6),
      group("Science and place names", "Rare words that matter a lot.", 15, 5),
      group("Audiobook recordings", "Studio quality. Online videos never sound like this.", 0, 4),
    ],
  },
  {
    ...base("self-checkout", "shop", "Self-Checkout", "Teach the camera which fruit is which.", "A grocery store wants a checkout camera that knows fruit without a sticker.", "6.3", "Training data should look like the real job: bags, bruises, bad light and all."),
    kind: "train", ai: "checkout camera", unit: "photos",
    groups: [
      group("Apples and bananas", "What most people buy.", 45, 2.5),
      group("Fruit in plastic bags", "Shiny and blurry.", 30, 5.5),
      group("Bruised or odd shapes", "Real fruit isn't perfect.", 15, 5),
      group("Dragon fruit, yuca and okra", "Rare here, but a weekly buy for some families.", 10, 6),
      group("Fruit from TV ads", "Glossy, and sprayed with fake dew.", 0, 4),
    ],
  },
  {
    ...base("thrift-tagger", "shop", "Thrift Store Tagger", "Teach AI to sort 1,000 donated bags.", "A thrift store needs an AI that can tell what each donation is.", "6.2", "Labels teach the AI what to look for. Rare things with good labels are worth the effort."),
    kind: "train", ai: "donation sorter", unit: "labeled photos",
    groups: [
      group("T-shirts", "Piles and piles of them.", 50, 2),
      group("Kids' clothes", "Same shapes, smaller sizes. Easy to mix up.", 20, 5.5),
      group("Clothes from other cultures", "Saris, kilts, kimonos. Easy to mislabel.", 12, 6.5),
      group("Folded or inside out", "How things really arrive.", 18, 5),
      group("Fashion show photos", "Stunning. Nobody donated these.", 0, 4),
    ],
  },
  {
    ...base("rash-spotter", "health", "The Rash Helper", "Train a helper that works on every skin tone.", "A clinic wants an AI that helps nurses recognize rashes.", "16.4", "Health tools trained mostly on light skin have worked worse on dark skin. Balanced data is how you fix that."),
    kind: "train", ai: "rash helper", unit: "photos",
    groups: [
      group("Light skin", "Medical books are full of these photos.", 35, 3),
      group("Medium skin", "Some photos around.", 30, 4.5),
      group("Dark skin", "Rashes look different here, and few photos exist.", 25, 6.5),
      group("Babies", "Tiny, wiggly patients.", 10, 5),
      group("Drawings from a textbook", "Tidy and clear. Real skin isn't.", 0, 4),
    ],
  },
  {
    ...base("sign-reader", "travel", "Street Sign Reader", "Teach a car to read signs in any weather.", "You train the part of a car that reads street signs.", "15.3", "Easy examples stop helping quickly. The snowy, broken and blocked ones are where the learning is."),
    kind: "train", ai: "sign reader", unit: "photos",
    groups: [
      group("Clean signs in sunshine", "The easy ones.", 55, 2),
      group("Signs at night", "Headlights make them glare.", 20, 5),
      group("Snow or branches in the way", "Half a stop sign still means stop.", 15, 6.5),
      group("Signs with stickers or graffiti", "Small changes can fool an AI.", 10, 5.5),
      group("Signs from a racing video game", "Exciting. Not on any real street.", 0, 4),
    ],
  },
  {
    ...base("bike-counter", "travel", "Bike Lane Counter", "Count everyone, so the city builds for everyone.", "The city will build lanes where your AI counts the most riders.", "16.1", "If the AI can't see a group, the city can't either. Being missed in the data has real results."),
    kind: "train", ai: "rider counter", unit: "clips",
    groups: [
      group("Bikes", "Most of the traffic.", 50, 2.5),
      group("Scooters and skateboards", "Quick, and close to the ground.", 25, 4.5),
      group("Wheelchairs and handcycles", "Fewer riders, and they need the lane the most.", 10, 5.5),
      group("Riders in the rain", "Ponchos hide everything.", 15, 5.5),
      group("Bike race videos", "Exciting. Your street has no racers.", 0, 4),
    ],
  },
  {
    ...base("bird-ears", "nature", "Bird Ears", "Teach AI to name birds by their songs.", "You're helping scientists count birds by listening.", "24.2", "Common birds teach the AI quickly. The rare one is the one scientists most need to hear."),
    kind: "train", ai: "bird listener", unit: "recordings",
    groups: [
      group("Robins and sparrows", "They never stop singing.", 50, 2.5),
      group("Owls", "Night only, and very soft.", 15, 5),
      group("Three birds at once", "What dawn really sounds like.", 25, 6.5),
      group("The rare wood thrush", "You have few recordings, and scientists need the count.", 10, 5.5),
      group("Phone ringtones of birds", "Loud, clear and not a bird.", 0, 4),
    ],
  },
  {
    ...base("leaf-doctor", "nature", "Leaf Doctor", "Teach AI to spot sick plants on real farms.", "Farmers want to photograph a leaf and find out what's wrong with it.", "7.2", "An AI trained on lab photos can end up learning the background. Train where it will work."),
    kind: "train", ai: "leaf doctor", unit: "photos",
    groups: [
      group("Healthy leaves", "Green is green.", 45, 2),
      group("Early spots", "Tiny, but the best time to catch it.", 25, 6.5),
      group("Bug bites", "Easy to mix up with disease.", 20, 5),
      group("Muddy, windy field photos", "How farmers really take pictures.", 10, 5.5),
      group("Single leaves on white paper", "Easy to collect. The AI may just learn \"white paper.\"", 0, 4),
    ],
  },
  {
    ...base("recycle-robot", "nature", "Recycling Robot", "Train a robot to sort the trash nobody rinsed.", "You train the robot arm at a recycling center.", "19.2", "The real world is squashed and sticky. Clean examples make an AI that's only good at clean things."),
    kind: "train", ai: "recycling robot", unit: "photos",
    groups: [
      group("Bottles and cans", "Most of the belt.", 45, 2.5),
      group("Crushed things", "Was that a can?", 25, 5.5),
      group("Greasy boxes", "These can spoil a whole batch.", 20, 5),
      group("Batteries", "Rare, and they can start a fire.", 10, 5),
      group("New packaging from a store shelf", "So clean. So useless here.", 0, 4),
    ],
  },
  {
    ...base("translate-desk", "work", "The Translation Desk", "Help a hospital desk talk to everyone who walks in.", "You're training a translator for a hospital's welcome desk.", "25.3", "Translation is weakest for languages with the least data online, and those speakers may need it most."),
    kind: "train", ai: "translator", unit: "sentence pairs",
    groups: [
      group("Spanish", "Lots of examples to learn from.", 45, 2.5),
      group("Vietnamese", "Fewer examples, and tone changes meaning.", 25, 4.5),
      group("Haitian Creole", "Not much of it online.", 15, 6),
      group("Medical words", "Small mistakes matter here.", 15, 5.5),
      group("Old poems", "Lovely. Nobody checks in with a poem.", 0, 4),
    ],
  },
];
