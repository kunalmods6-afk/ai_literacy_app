// Module 22: AI in Health. Content only; see core/course/types.ts for the shapes.
// No medical advice: every health scenario points students to trusted adults and professionals.

import { check, round, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_22: CourseModuleDef = {
  number: 22,
  title: "AI in Health",
  icon: "🩺",
  question: "How can AI help doctors without replacing them?",
  summary: "AI reading scans, private health data, AI in science, doctors in the loop, and health questions.",
  lessons: [
    {
      id: "22.1",
      number: 1,
      title: "AI Reading Scans",
      icon: "🩻",
      summary: "Match medical images to what AI looks for in them.",
      goals: ["describe how AI helps doctors look at medical images"],
      steps: [
        step(
          "scans",
          "🩻",
          "A second pair of eyes",
          [
            "Doctors look at X-rays, eye scans, and skin photos to find problems. AI trained on many labeled images can help by flagging spots that might need a closer look.",
            "This can help doctors work faster and catch things they might miss, especially in places with few specialists.",
          ],
          check(
            "How does AI help with medical scans?",
            "Flags vs. decides.",
            ["It flags areas for the doctor to check more closely", "Right."],
            ["It replaces the doctor completely", "Doctors still review and decide."],
          ),
        ),
        step(
          "limits",
          "⚠️",
          "Same lessons as always",
          [
            "Medical AI has the same issues you've learned: it works best on images like its training data, and it can work worse for groups that were missing from that data. That's why it's tested carefully, and doctors stay in charge.",
          ],
          check(
            "A skin-checking AI trained mostly on light skin. What's the risk?",
            "Who was missing?",
            ["It may miss problems on darker skin", "Right."],
            ["None", "Missing groups usually get more mistakes."],
          ),
        ),
      ],
      activityTitle: "Match the scan",
      activity: {
        kind: "match",
        prompt: "Match each kind of medical image to what AI might help look for.",
        pairs: [
          { id: "xray", emoji: "🩻", left: "Chest X-ray", right: "Signs of lung infections like pneumonia", why: "AI can flag cloudy areas in the lungs." },
          { id: "eye", emoji: "👁️", left: "Photo of the back of the eye", right: "Eye damage caused by diabetes", why: "AI eye screening has been approved for use in some clinics." },
          { id: "skin", emoji: "🔬", left: "Close-up photo of a skin spot", right: "Spots a skin doctor should check", why: "AI can suggest which spots need a closer look." },
          { id: "mammo", emoji: "🩺", left: "Mammogram (breast X-ray)", right: "Early signs of breast cancer", why: "AI can act as a second reader alongside doctors." },
        ],
      },
      takeaways: [
        "AI can flag areas in medical images for doctors to check.",
        "It can help where specialists are hard to reach.",
        "It must be tested on everyone, and doctors stay in charge.",
      ],
    },
    {
      id: "22.2",
      number: 2,
      title: "Health Data Is Extra Private",
      icon: "🔐",
      summary: "Decide what health information to share and what to keep private.",
      goals: ["explain why health and fitness data needs extra care"],
      steps: [
        step(
          "private",
          "🔐",
          "Some of the most private data",
          [
            "Health data includes medical records, but also fitness tracker steps, heart rate, sleep, and period tracking. It can reveal very private things.",
            "Doctors and hospitals have strict privacy rules. Many fitness and health apps don't follow the same rules, so read what they share.",
          ],
          check(
            "Why be careful with health app data?",
            "What could it reveal?",
            ["It can reveal very private information about your body and health", "Right."],
            ["Health data is boring", "It's some of the most sensitive data there is."],
          ),
        ),
        step(
          "who",
          "👨‍👩‍👧",
          "Who should know",
          [
            "Your health information is for you, your family, and your doctors. It's not for strangers online, quiz apps, or chatbots.",
          ],
          check(
            "Who is it okay to share health details with?",
            "People who help care for you.",
            ["Your parents or guardians and your doctor", "Right."],
            ["A random online quiz", "Never share health details with strangers or random apps."],
          ),
        ),
      ],
      activityTitle: "Share or keep private?",
      activity: {
        kind: "sort",
        prompt: "Is it okay to share each thing, or should you keep it private?",
        bins: [
          { id: "share", label: "Okay to share", emoji: "👍" },
          { id: "private", label: "Keep private", emoji: "🔒" },
        ],
        items: [
          { id: "doctor", emoji: "🩺", text: "Telling your doctor about your allergies", bin: "share", why: "Your doctor needs that to keep you safe." },
          { id: "quiz", emoji: "📋", text: "Typing your medical conditions into a \"What's your health score?\" online quiz", bin: "private", why: "Random quizzes can collect and sell your data." },
          { id: "parent", emoji: "👨‍👩‍👧", text: "Telling your parent you've had headaches all week", bin: "share", why: "Trusted adults can help you get care." },
          { id: "post", emoji: "📢", text: "Posting your medicine list publicly", bin: "private", why: "Strangers don't need it." },
          { id: "chatbot", emoji: "🤖", text: "Giving a chatbot your full name plus your health conditions", bin: "private", why: "Chats may be saved. Keep health info and names out of them." },
          { id: "nurse", emoji: "🏫", text: "Telling the school nurse you feel sick", bin: "share", why: "The school nurse is there to help." },
        ],
      },
      takeaways: [
        "Health data, including fitness tracking, is very private.",
        "Many health apps don't follow the same privacy rules as doctors.",
        "Share health details with family and medical professionals, not apps or strangers.",
      ],
    },
    {
      id: "22.3",
      number: 3,
      title: "AI and Science",
      icon: "🧬",
      summary: "See how AI predicted the shapes of proteins.",
      goals: ["explain how AI helped scientists predict protein shapes"],
      steps: [
        step(
          "protein",
          "🧬",
          "Tiny machines in your body",
          [
            "Proteins are tiny machines in your body. Their 3D shape decides what they do. Figuring out a protein's shape in a lab could take months or years.",
            "DeepMind's AI, AlphaFold, learned to predict protein shapes from their building blocks, often very accurately, and its predictions for over 200 million proteins were shared freely with scientists.",
          ],
          check(
            "What did AlphaFold do?",
            "Shapes.",
            ["Predicted the 3D shapes of proteins", "Right."],
            ["Replaced all scientists", "Scientists still test and use the predictions."],
          ),
        ),
        step(
          "nobel",
          "🏅",
          "A Nobel Prize",
          [
            "In 2024, the Nobel Prize in Chemistry went to Demis Hassabis and John Jumper for AlphaFold, and to David Baker for designing new proteins with computers.",
            "Predictions still need lab testing. AI speeds up science; it doesn't skip the checking.",
          ],
          check(
            "Do AI protein predictions still need to be tested?",
            "Science checks.",
            ["Yes, scientists test them in labs", "Right."],
            ["No, AI is always right", "Predictions are a starting point."],
          ),
        ),
      ],
      activityTitle: "AI in the lab",
      activity: {
        kind: "predict",
        prompt: "Predict how AI changes scientific work.",
        rounds: [
          round("speed", "⏱️", "Before AlphaFold, finding one protein's shape could take a lab months or years.", check("What changed?", "Predictions.", ["Scientists can get a likely shape in minutes and focus lab time on testing", "Right."], ["Nothing changed", "It changed how fast scientists can start."])),
          round("medicine", "💊", "Knowing a protein's shape helps scientists design medicines that fit it.", check("How might AI help medicine?", "Shapes → designs.", ["Speed up early steps of finding new medicines", "Right. Medicines still need years of testing."], ["Make medicine testing unnecessary", "Medicines must still be tested for safety."])),
          round("wrong", "🧪", "An AI prediction turns out wrong when tested in a lab.", check("What does that show?", "Why test?", ["Why lab testing still matters", "Right."], ["AI is useless", "Most predictions help a lot; testing catches the misses."])),
          round("share", "🌍", "AlphaFold's predictions were shared freely.", check("Why does that matter?", "Who can use them?", ["Scientists everywhere can use them, not just rich labs", "Right."], ["It doesn't", "Free sharing helps science worldwide."])),
        ],
      },
      takeaways: [
        "AlphaFold predicts protein shapes, speeding up biology research.",
        "It helped win the 2024 Nobel Prize in Chemistry.",
        "AI predictions still need lab testing.",
      ],
    },
    {
      id: "22.4",
      number: 4,
      title: "The Doctor Stays in the Loop",
      icon: "👩‍⚕️",
      summary: "Decide why a human makes the final medical call.",
      goals: ["judge why a human should make the final call in medical decisions"],
      steps: [
        step(
          "loop",
          "🔁",
          "Human in the loop",
          [
            "\"Human in the loop\" means a person reviews and decides, using AI as a helper. In medicine, a doctor knows the patient's history, can ask questions, and is responsible for the decision.",
          ],
          check(
            "Why should a doctor make the final call, even with good AI?",
            "What does the doctor know?",
            ["The doctor knows the whole patient and is responsible", "Right."],
            ["AI is never helpful", "AI can be very helpful as a tool."],
          ),
        ),
        step(
          "overtrust",
          "😴",
          "Don't over-trust",
          [
            "A risk: people can start trusting AI too much and stop checking carefully. Good systems keep the human actively thinking, not just clicking \"agree\".",
          ],
          check(
            "A busy doctor approves every AI suggestion without looking. What's the problem?",
            "Is that really a human check?",
            ["The human check isn't really happening", "Right. The doctor has to actually review."],
            ["No problem, AI is accurate", "Even accurate AI makes some mistakes."],
          ),
        ),
      ],
      activityTitle: "Human in the loop",
      activity: {
        kind: "scenario",
        prompt: "Choose the best response in each made-up medical situation.",
        scenes: [
          scene("flag", "🩻", "AI flags a spot on an X-ray as \"possibly serious\".", "What should happen?", ["The doctor looks closely and decides on next steps", "Right."], ["The patient gets surgery right away based on AI alone", "AI flags; doctors decide."]),
          scene("miss", "🙈", "AI says a scan looks normal, but the patient describes worrying symptoms.", "What should the doctor do?", ["Take the symptoms seriously and investigate further", "Right. AI can miss things; the whole patient matters."], ["Trust the AI and send them home", "Symptoms matter, even if AI says normal."]),
          scene("clicks", "🖱️", "A hospital notices doctors approve AI suggestions in 2 seconds each.", "What should the hospital do?", ["Make sure doctors have time to really review, and train them on AI limits", "Right."], ["Remove the doctors to save time", "That removes the safety check."]),
          scene("explain", "💬", "A patient asks why the AI flagged their scan.", "Best response?", ["The doctor explains what they saw and why they agree or disagree with the AI", "Right. Patients deserve explanations."], ["\"The computer said so.\"", "That's not an explanation."]),
        ],
      },
      takeaways: [
        "In medicine, AI helps and doctors decide.",
        "A human check only works if the human really reviews.",
        "Patients deserve explanations from their doctors.",
      ],
    },
    {
      id: "22.5",
      number: 5,
      title: "Health Questions and Chatbots",
      icon: "❓",
      summary: "Choose safe next steps when you have a health question.",
      goals: ["choose safe next steps for health questions, like talking to a trusted adult or a medical professional"],
      steps: [
        step(
          "chatbot",
          "🤖",
          "Chatbots aren't doctors",
          [
            "Chatbots can explain general health topics, like what vitamins do. But they can make things up, they don't know you, and they can't examine you.",
            "For anything about how YOU feel, talk to a parent or guardian, the school nurse, or a doctor.",
          ],
          check(
            "You've had a stomachache for three days. What's the best step?",
            "Who can actually help?",
            ["Tell a parent or guardian so you can get checked", "Right."],
            ["Ask a chatbot and follow whatever it says", "A chatbot can't examine you or know your history."],
          ),
        ),
        step(
          "emergency",
          "🚨",
          "Emergencies",
          [
            "In an emergency, like trouble breathing or a serious injury, get an adult right away or call emergency services (911 in the U.S.). Don't waste time asking a chatbot.",
          ],
          check(
            "A friend gets badly hurt at the park. What do you do?",
            "Emergency.",
            ["Get an adult immediately or call 911", "Right."],
            ["Ask a chatbot what to do", "Emergencies need real help, fast."],
          ),
        ),
      ],
      activityTitle: "Safe next steps",
      activity: {
        kind: "scenario",
        prompt: "Choose the safest next step in each made-up situation.",
        scenes: [
          scene("vitamin", "🥕", "You're curious what vitamin C does in the body, for a school project.", "Is a chatbot okay here?", ["Yes, for general info, then check a trusted source", "Right. General learning is a fine use."], ["No, never ask about health topics", "General learning is okay; personal medical advice is not."]),
          scene("rash", "🔴", "You have a rash that's spreading.", "Best step?", ["Tell a parent or guardian, and see a doctor if needed", "Right."], ["Ask a chatbot which cream to buy", "A doctor should look at it."]),
          scene("sad", "😔", "You've been feeling really down for weeks.", "Best step?", ["Talk to a trusted adult, like a parent, teacher, or school counselor", "Right. You deserve real support."], ["Only talk to a chatbot about it", "Real people can help in ways a chatbot can't."]),
          scene("breathing", "🚑", "Someone near you suddenly can't breathe.", "Best step?", ["Call 911 and get an adult right away", "Right."], ["Search online first", "Every second counts. Call for help."]),
        ],
      },
      takeaways: [
        "Chatbots can explain general health topics, but they aren't doctors.",
        "For how you feel, talk to a trusted adult, nurse, or doctor.",
        "In emergencies, get an adult or call 911 right away.",
      ],
    },
  ],
};
