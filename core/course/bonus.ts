// Bonus challenge questions for fast finishers: harder "think it through" questions, one per
// module for now. Not scored or saved. catalog.ts attaches each one to the last learn step of its
// lesson (where LessonStepView shows the "Bonus challenge" card). bonus.test.ts checks them.

import { check } from "./author";
import type { QuickCheck } from "../lesson/types";

export const BONUS: Readonly<Record<string, QuickCheck>> = {
  "2.2": check(
    "An AI that spots cats was trained only on photos taken in daylight. A new photo of a cat is taken at night. What's the best prediction?",
    "Does its training data include anything like this photo?",
    ["It may do worse, because night photos look different from everything it learned from", "Right. AI works best on data like its training data."],
    ["It will do exactly as well, because a cat is a cat", "To the AI, a dark photo is very different numbers."],
    ["It will refuse to answer", "It will still guess; the guess is just less reliable."],
  ),
  "3.1": check(
    "Two chatbots trained on the same text are asked the same question and give different answers. Why could that happen?",
    "Do chatbots always pick the single most likely word?",
    ["They pick words with some randomness, so answers can differ", "Right. That's also why asking twice can give two answers."],
    ["One of them is broken", "Different answers are normal, not a sign of breaking."],
    ["They looked the answer up on different websites", "These chatbots write from patterns, not by looking things up."],
  ),
  "4.2": check(
    "A post makes you really angry and you want to share it right away. What does that strong feeling suggest?",
    "Who benefits from posts that make people angry?",
    ["Slow down: posts that cause strong feelings spread fast, true or not", "Right. Strong emotions are a signal to check first."],
    ["It must be true if it makes you that angry", "How you feel doesn't tell you if it's true."],
    ["Share it, then check later", "Once it's shared, it's hard to take back."],
  ),
  "5.2": check(
    "A hiring AI never looks at gender, but it learned that people who played certain sports were hired more. Could it still be unfair by gender?",
    "Can one detail stand in for another?",
    ["Yes. If those sports were mostly played by one gender, the AI can be unfair without seeing gender", "Right. This is called a proxy: one detail secretly standing in for another."],
    ["No. If it doesn't see gender, it can't be unfair", "Other details can carry the same information."],
  ),
  "6.3": check(
    "An AI sorting apples from oranges uses only one feature: \"is it round?\" What will happen?",
    "Are both fruits round?",
    ["It can't tell them apart, because both are round", "Right. Good features are ones that differ between the groups."],
    ["It will sort perfectly", "Both are round, so that feature doesn't help."],
  ),
  "7.2": check(
    "A student memorizes the answers to last year's test instead of learning the material. How is that like an AI overfitting?",
    "What happens with new questions?",
    ["Both do great on what they memorized but badly on anything new", "Right. That's why AI is tested on examples it has never seen."],
    ["It isn't like overfitting at all", "It's the same idea: memorizing instead of learning."],
  ),
  "8.4": check(
    "A nearest-neighbor AI guesses a new animal's type from its 3 closest examples. What happens if most examples in its data are dogs?",
    "Who is most likely to be nearby?",
    ["It may guess \"dog\" too often, because dogs are most of its neighbors", "Right. Uneven data pulls guesses toward the biggest group."],
    ["It will never guess dog", "The opposite: dogs are everywhere in its data."],
  ),
  "9.4": check(
    "An AI finds that people who buy umbrellas also buy more soup. Does buying umbrellas make people want soup?",
    "What might cause both?",
    ["Probably not. Rainy, cold weather might cause both", "Right. A pattern between two things doesn't mean one causes the other."],
    ["Yes, umbrellas make people hungry", "Something else, like weather, probably explains both."],
  ),
  "10.3": check(
    "A racing game AI gets points for hitting checkpoints. It learns to drive in circles hitting the same checkpoint forever. Whose mistake is that?",
    "The AI did exactly what the points rewarded.",
    ["The designers', because the reward didn't match what they really wanted (finishing the race)", "Right. Designing rewards is harder than it looks."],
    ["The AI's, it was being lazy", "It followed the rewards perfectly; the rewards were the problem."],
  ),
  "11.2": check(
    "A neuron decides \"go outside?\" from two inputs: sunny (weight 2) and homework done (weight 1). If you care more about homework, what should change?",
    "Weights show how much an input matters.",
    ["Raise the homework weight above the sunny weight", "Right. Bigger weight = that input matters more."],
    ["Lower the homework weight to 0", "That would make homework not matter at all."],
  ),
  "12.3": check(
    "In \"The trophy didn't fit in the suitcase because it was too big,\" what does \"it\" mean, and why is this hard for AI?",
    "Which one being big would stop it fitting?",
    ["The trophy. The AI has to pay attention to the right earlier word using meaning", "Right. That's what attention helps with."],
    ["The suitcase", "If the suitcase were too big, the trophy would fit!"],
  ),
  "13.3": check(
    "Why do AI image \"giveaway clues\" (like weird hands) become less useful over time?",
    "What happens as image makers improve?",
    ["Newer tools fix them, so checking the source matters more than looking for clues", "Right. Clues fade; good checking habits don't."],
    ["They become more useful every year", "AI images keep getting more realistic."],
  ),
  "14.2": check(
    "Two map apps suggest different \"best\" routes to the same place. Can both be right?",
    "Best for what?",
    ["Yes, if one finds the fastest route and the other the shortest or the cheapest", "Right. \"Best\" depends on what you care about."],
    ["No, there's only one best route", "It depends on the goal: time, distance, tolls, or safety."],
  ),
  "15.3": check(
    "A self-driving car drove well for millions of miles, then got confused by a truck carrying traffic lights. Why?",
    "Had it seen anything like that?",
    ["It had rarely or never seen that unusual situation in training", "Right. Rare situations are where AI struggles most."],
    ["Traffic lights are illegal on trucks", "It's about the AI never seeing it before."],
  ),
  "16.2": check(
    "Can an AI be fair in every way at once, for example equally accurate for every group and approving every group at the same rate?",
    "Different kinds of fair can pull against each other.",
    ["Often not. People have to choose which kind of fairness matters most and explain why", "Right. That's why fairness is a human decision, not just math."],
    ["Yes, always, just flip a switch", "Different fairness goals can conflict."],
  ),
  "17.2": check(
    "Why is your face riskier to share than a password?",
    "Can you change it?",
    ["You can change a password, but you can't change your face", "Right. That's why face data needs extra care."],
    ["Faces are less risky than passwords", "You can't reset a face if it leaks."],
  ),
  "18.1": check(
    "An AI makes a song that sounds like a mix of thousands of songs it learned from. Is it creative the way a person is?",
    "People disagree. What's different about how it was made?",
    ["People disagree: it remixes patterns but doesn't have experiences or intentions like a person", "Right. Good answers to this question explain their reasons."],
    ["It's exactly the same as a person", "Most people see some important differences."],
  ),
  "19.3": check(
    "Using AI to check spelling vs using AI to find a new medicine. Which makes the energy use more worth it?",
    "Compare what you get for the energy.",
    ["Finding a medicine: a big benefit for the energy used", "Right. Spelling can be checked with much simpler tools."],
    ["They're exactly the same", "The benefits are very different."],
  ),
  "20.3": check(
    "Why might an AI that recommends songs have fewer rules than one that helps decide who gets a loan?",
    "What happens if each one is wrong?",
    ["A bad song pick is low harm; a bad loan decision can really hurt someone's life", "Right. Rules are stricter where the harm is bigger."],
    ["Songs are more important than loans", "The risk of harm is what matters."],
  ),
  "21.5": check(
    "If AI can answer almost any question, why learn facts at all?",
    "How would you know if AI was wrong?",
    ["Knowing things lets you think, create, and catch AI's mistakes", "Right. Knowledge in your head is what makes you a smart AI user."],
    ["There's no reason anymore", "You need knowledge to check AI and to think for yourself."],
  ),
  "22.1": check(
    "An AI reads scans as well as experts at one big hospital. Should a small clinic in another country trust it right away?",
    "Were its training patients like the clinic's patients?",
    ["Not right away: test it on that clinic's patients and machines first", "Right. Different patients and machines can change how well it works."],
    ["Yes, it works everywhere", "AI can do worse on data unlike its training data."],
  ),
  "23.2": check(
    "Why might a recommender keep showing you the same kinds of shows, even if you'd like something new?",
    "It recommends from what you already watched.",
    ["It learns from your past choices, so it can narrow your options over time", "Right. Searching for new things yourself breaks the loop."],
    ["It knows exactly what you'll like next", "It only guesses from past patterns."],
  ),
  "24.4": check(
    "An AI flags a possible planet from one single dip in a star's brightness. Should astronomers announce it?",
    "What would make it more convincing?",
    ["Not yet: they should look for the dip to repeat and check other explanations", "Right. One dip could be noise or the star itself."],
    ["Yes, one dip proves a planet", "One dip isn't enough evidence."],
  ),
  "25.4": check(
    "A team builds an app for wheelchair users but only tests it with their own (non-wheelchair-using) team. What will they probably miss?",
    "Who knows the real obstacles?",
    ["Real problems that only wheelchair users would notice", "Right. Design with people, not just for them."],
    ["Nothing, they're good designers", "Even great designers miss what they don't experience."],
  ),
  "26.3": check(
    "An AI's explanation has five steps, all correct except step 3. Can the final answer still be trusted?",
    "What happens to steps that build on a wrong one?",
    ["Not without checking, because later steps may build on the mistake", "Right. One broken link can break the chain."],
    ["Yes, 4 out of 5 is good enough", "A wrong step can make the final answer wrong."],
  ),
  "27.1": check(
    "Why do scammers often say \"act now\" or \"don't tell anyone\"?",
    "What do rushing and secrecy stop you from doing?",
    ["To stop you from thinking it through or asking someone you trust", "Right. Slowing down and telling an adult beats most scams."],
    ["Because they're very busy", "Urgency and secrecy are tricks."],
  ),
  "28.4": check(
    "Is using a calculator for big math problems the same as never learning math?",
    "Do you still understand what the calculator does?",
    ["No. If you understand the math, tools save time; if you never learned it, you can't spot mistakes", "Right. The same goes for AI: learn first, then use tools wisely."],
    ["Yes, exactly the same", "Knowing the math first makes the tool safe to use."],
  ),
  "29.3": check(
    "Many experts in the past predicted AI would soon do things it still can't. What lesson does that teach?",
    "Think about hype.",
    ["Be careful with confident predictions about AI, both hopeful and scary", "Right. Look for evidence, not just bold claims."],
    ["Experts are always right", "Even experts' predictions often miss."],
  ),
  "30.2": check(
    "Your recycling AI would work a little better if it also knew each user's home address. Should you collect it?",
    "Is a small improvement worth the privacy risk?",
    ["No. The small improvement isn't worth collecting personal data", "Right. Collect only what you truly need."],
    ["Yes, better is always worth it", "Privacy matters more than a small accuracy gain."],
  ),
};
