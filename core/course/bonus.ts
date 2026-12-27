// Bonus challenge questions for fast finishers: harder "think it through" questions, one per
// module for now. Not scored or saved. catalog.ts attaches each one to the last learn step of its
// lesson (where LessonStepView shows the "Bonus challenge" card). bonus.test.ts checks them.

import { check } from "./author";
import type { QuickCheck } from "../lesson/types";

export const BONUS: Readonly<Record<string, QuickCheck>> = {
  "2.2": check(
    "An AI that spots cats was trained only on photos taken in daylight. A new photo of a cat is taken at night. What's the best prediction?",
    "Does its training data include anything like this photo?",
    ["It may do worse, because night photos look different", "Right. AI works best on data like its training data."],
    ["It will do exactly as well, because a cat is a cat", "To the AI, a dark photo is very different numbers."],
    ["It will refuse to answer until morning", "It will still guess; the guess is just less reliable."],
  ),
  "3.1": check(
    "Two chatbots trained on the same text are asked the same question and give different answers. Why could that happen?",
    "Do chatbots always pick the single most likely word?",
    ["They pick words with some randomness", "Right. That's also why asking twice can give two answers."],
    ["One of the two chatbots must be broken", "Different answers are normal, not a sign of breaking."],
    ["They looked it up on different websites", "These chatbots write from patterns, not by looking things up."],
  ),
  "4.2": check(
    "A post makes you really angry and you want to share it right away. What does that strong feeling suggest?",
    "Who benefits from posts that make people angry?",
    ["Slow down: posts like that spread fast, true or not", "Right. Strong emotions are a signal to check first."],
    ["It must be true if it can make you feel that angry", "How you feel doesn't tell you if it's true."],
    ["Share it now, then check later whether it's true", "Once it's shared, it's hard to take back."],
  ),
  "5.2": check(
    "A hiring AI never looks at gender, but it learned that people who played certain sports were hired more. Could it still be unfair by gender?",
    "Can one detail stand in for another?",
    ["Yes, if those sports were mostly played by one gender", "Right. This is called a proxy: one detail secretly standing in for another."],
    ["No. If it never sees gender, it can't be unfair by gender", "Other details can carry the same information."],
  ),
  "6.3": check(
    "An AI sorting apples from oranges uses only one feature: \"is it round?\" What will happen?",
    "Are both fruits round?",
    ["It can't tell them apart, since both are round", "Right. Good features are ones that differ between the groups."],
    ["It will sort them perfectly, since round is a clue", "Both are round, so that feature doesn't help."],
  ),
  "7.2": check(
    "A student memorizes the answers to last year's test instead of learning the material. How is that like an AI overfitting?",
    "What happens with new questions?",
    ["Both do badly on anything new", "Right. That's why AI is tested on examples it has never seen."],
    ["It isn't: people and AI learn nothing alike", "It's the same idea: memorizing instead of learning."],
  ),
  "8.4": check(
    "A nearest-neighbor AI guesses a new animal's type from its 3 closest examples. What happens if most examples in its data are dogs?",
    "Who is most likely to be nearby?",
    ["It may guess \"dog\" too often", "Right. Uneven data pulls guesses toward the biggest group."],
    ["It will never guess \"dog\" again", "The opposite: dogs are everywhere in its data."],
  ),
  "9.4": check(
    "An AI finds that people who buy umbrellas also buy more soup. Does buying umbrellas make people want soup?",
    "What might cause both?",
    ["Probably not. Rainy, cold weather may cause both", "Right. A pattern between two things doesn't mean one causes the other."],
    ["Yes, carrying an umbrella makes people want hot soup", "Something else, like weather, probably explains both."],
  ),
  "10.3": check(
    "A racing game AI gets points for hitting checkpoints. It learns to drive in circles hitting the same checkpoint forever. Whose mistake is that?",
    "The AI did exactly what the points rewarded.",
    ["The designers': the reward didn't match their goal", "Right. Designing rewards is harder than it looks."],
    ["The AI's: it was being lazy and avoiding the finish", "It followed the rewards perfectly; the rewards were the problem."],
  ),
  "11.2": check(
    "A neuron decides \"go outside?\" from two inputs: sunny (weight 2) and homework done (weight 1). If you care more about homework, what should change?",
    "Weights show how much an input matters.",
    ["Raise the homework weight above sunny's", "Right. Bigger weight = that input matters more."],
    ["Lower the homework weight all the way to 0", "That would make homework not matter at all."],
  ),
  "12.3": check(
    "In \"The trophy didn't fit in the suitcase because it was too big,\" what does \"it\" mean, and why is this hard for AI?",
    "Which one being big would stop it fitting?",
    ["The trophy. The AI has to use meaning to tell", "Right. That's what attention helps with."],
    ["The suitcase. It's the closest word, so it's easy", "If the suitcase were too big, the trophy would fit!"],
  ),
  "13.3": check(
    "Why do AI image \"giveaway clues\" (like weird hands) become less useful over time?",
    "What happens as image makers improve?",
    ["Newer tools fix them, so checking the source is better", "Right. Clues fade; good checking habits don't."],
    ["They don't: the clues get more useful every single year", "AI images keep getting more realistic."],
  ),
  "14.2": check(
    "Two map apps suggest different \"best\" routes to the same place. Can both be right?",
    "Best for what?",
    ["Yes: one may be the fastest, the other the cheapest", "Right. \"Best\" depends on what you care about."],
    ["No: there can only be one best route to a place", "It depends on the goal: time, distance, tolls, or safety."],
  ),
  "15.3": check(
    "A self-driving car drove well for millions of miles, then got confused by a truck carrying traffic lights. Why?",
    "Had it seen anything like that?",
    ["It had rarely or never seen that in training", "Right. Rare situations are where AI struggles most."],
    ["Traffic lights aren't allowed to ride on trucks", "It's about the AI never seeing it before."],
  ),
  "16.2": check(
    "Can an AI be fair in every way at once, for example equally accurate for every group and approving every group at the same rate?",
    "Different kinds of fair can pull against each other.",
    ["Often not. People have to choose which matters most", "Right. That's why fairness is a human decision, not just math."],
    ["Yes, always. The builders just have to turn it on", "Different fairness goals can conflict."],
  ),
  "17.2": check(
    "Why is your face riskier to share than a password?",
    "Can you change it?",
    ["You can change a password, but not your face", "Right. That's why face data needs extra care."],
    ["It isn't: a face is less risky than a password", "You can't reset a face if it leaks."],
  ),
  "18.1": check(
    "An AI makes a song that sounds like a mix of thousands of songs it learned from. Is it creative the way a person is?",
    "People disagree. What's different about how it was made?",
    ["People disagree: it remixes, but has no experiences", "Right. Good answers to this question explain their reasons."],
    ["Yes: it's exactly the same as a person writing a song", "Most people see some important differences."],
  ),
  "19.3": check(
    "Using AI to check spelling vs using AI to find a new medicine. Which makes the energy use more worth it?",
    "Compare what you get for the energy.",
    ["Finding a medicine: a big benefit for the energy", "Right. Spelling can be checked with much simpler tools."],
    ["Neither one: they're both worth exactly the same", "The benefits are very different."],
  ),
  "20.3": check(
    "Why might an AI that recommends songs have fewer rules than one that helps decide who gets a loan?",
    "What happens if each one is wrong?",
    ["A bad song is low harm; a bad loan can really hurt", "Right. Rules are stricter where the harm is bigger."],
    ["Songs matter more to most people than loans ever do", "The risk of harm is what matters."],
  ),
  "21.5": check(
    "If AI can answer almost any question, why learn facts at all?",
    "How would you know if AI was wrong?",
    ["So you can think, create, and catch AI's mistakes", "Right. Knowledge in your head is what makes you a smart AI user."],
    ["There's no reason to anymore, since AI knows them all", "You need knowledge to check AI and to think for yourself."],
  ),
  "22.1": check(
    "An AI reads scans as well as experts at one big hospital. Should a small clinic in another country trust it right away?",
    "Were its training patients like the clinic's patients?",
    ["Not yet: test it on that clinic's patients first", "Right. Different patients and machines can change how well it works."],
    ["Yes, if it works at one hospital it works everywhere", "AI can do worse on data unlike its training data."],
  ),
  "23.2": check(
    "Why might a recommender keep showing you the same kinds of shows, even if you'd like something new?",
    "It recommends from what you already watched.",
    ["It learns from past choices, so it narrows them", "Right. Searching for new things yourself breaks the loop."],
    ["It knows exactly what you'll want to watch next", "It only guesses from past patterns."],
  ),
  "24.4": check(
    "An AI flags a possible planet from one single dip in a star's brightness. Should astronomers announce it?",
    "What would make it more convincing?",
    ["Not yet: look for the dip to repeat first", "Right. One dip could be noise or the star itself."],
    ["Yes, one dip is enough to prove a planet", "One dip isn't enough evidence."],
  ),
  "25.4": check(
    "A team builds an app for wheelchair users but only tests it with their own (non-wheelchair-using) team. What will they probably miss?",
    "Who knows the real obstacles?",
    ["Problems that only wheelchair users would notice", "Right. Design with people, not just for them."],
    ["Nothing, because good designers think of everything", "Even great designers miss what they don't experience."],
  ),
  "26.3": check(
    "An AI's explanation has five steps, all correct except step 3. Can the final answer still be trusted?",
    "What happens to steps that build on a wrong one?",
    ["Not without checking: later steps build on step 3", "Right. One broken link can break the chain."],
    ["Yes, because 4 out of 5 correct steps is good enough", "A wrong step can make the final answer wrong."],
  ),
  "27.1": check(
    "Why do scammers often say \"act now\" or \"don't tell anyone\"?",
    "What do rushing and secrecy stop you from doing?",
    ["To stop you from thinking or asking someone", "Right. Slowing down and telling an adult beats most scams."],
    ["Because they're very busy and need to go soon", "Urgency and secrecy are tricks."],
  ),
  "28.4": check(
    "Is using a calculator for big math problems the same as never learning math?",
    "Do you still understand what the calculator does?",
    ["No. If you never learned it, you can't spot mistakes", "Right. The same goes for AI: learn first, then use tools wisely."],
    ["Yes. Either way the calculator is what does the math", "Knowing the math first makes the tool safe to use."],
  ),
  "29.3": check(
    "Many experts in the past predicted AI would soon do things it still can't. What lesson does that teach?",
    "Think about hype.",
    ["Be careful with confident predictions about AI", "Right. Look for evidence, not just bold claims."],
    ["Experts are always right in the end, so just wait", "Even experts' predictions often miss."],
  ),
  "30.2": check(
    "Your recycling AI would work a little better if it also knew each user's home address. Should you collect it?",
    "Is a small improvement worth the privacy risk?",
    ["No. A small gain isn't worth the personal data", "Right. Collect only what you truly need."],
    ["Yes. If it works better, it's always worth it", "Privacy matters more than a small accuracy gain."],
  ),
};
