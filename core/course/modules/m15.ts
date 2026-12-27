// Module 15: Robots and Self-Driving Cars. Content only; see core/course/types.ts for the shapes.

import { check, round, scene, step } from "../author";
import type { CourseModuleDef } from "../types";

export const MODULE_15: CourseModuleDef = {
  number: 15,
  title: "Robots and Self-Driving Cars",
  icon: "🚗",
  question: "What happens when AI can move around in the real world?",
  summary: "Sense-think-act, car sensors, weird situations, robots at work, and who's to blame.",
  lessons: [
    {
      id: "15.1",
      number: 1,
      title: "Sense, Think, Act",
      icon: "🤖",
      summary: "Match robot parts to their jobs in the sense-think-act loop.",
      goals: ["describe the sense-think-act loop robots use"],
      steps: [
        step(
          "loop",
          "🔁",
          "The robot loop",
          [
            "Robots repeat a loop many times a second. Sense: use sensors like cameras and touch sensors to notice the world. Think: decide what to do, often using AI. Act: move motors, wheels, or arms.",
            "A robot vacuum senses a wall, thinks \"turn\", and acts by turning its wheels.",
          ],
          check(
            "A robot vacuum's bump sensor touches a chair leg. Which part of the loop is that?",
            "Noticing the world.",
            ["Sense", "Sensing is noticing the world. Next, the robot decides what to do about it."],
            ["Act", "Acting is moving. Noticing is sensing."],
            ["Think", "Thinking comes after sensing."],
          ),
        ),
        step(
          "hard",
          "🧗",
          "The real world is hard",
          [
            "Things that are easy for you, like picking up an egg without breaking it or walking on ice, are very hard for robots. The real world is messy and always changing.",
          ],
          check(
            "Why is folding laundry hard for a robot?",
            "Every shirt is different.",
            ["Clothes are floppy, and every pile is different", "Right. Messy, changing objects are tough for robots."],
            ["Robots don't like doing laundry any more than you", "Robots don't have likes. The task is physically tricky."],
          ),
        ),
      ],
      activityTitle: "Match the robot part",
      activity: {
        kind: "match",
        prompt: "Match each robot part to its job.",
        pairs: [
          { id: "camera", emoji: "📷", left: "Camera", right: "Sense: sees colors and shapes", why: "Cameras capture images of the world." },
          { id: "bump", emoji: "👆", left: "Bump or touch sensor", right: "Sense: feels when it hits something", why: "Touch sensors detect contact." },
          { id: "brain", emoji: "🧠", left: "Computer running AI", right: "Think: decides what to do next", why: "The computer turns sensor data into decisions." },
          { id: "motor", emoji: "⚙️", left: "Motors and wheels", right: "Act: moves the robot", why: "Motors make the robot move." },
          { id: "battery", emoji: "🔋", left: "Battery", right: "Powers everything", why: "No power, no loop." },
        ],
      },
      takeaways: [
        "Robots repeat a sense-think-act loop many times a second.",
        "Sensors notice the world, AI decides, motors act.",
        "Tasks that are easy for people can be very hard for robots.",
      ],
    },
    {
      id: "15.2",
      number: 2,
      title: "How a Self-Driving Car Sees",
      icon: "📡",
      summary: "Compare cameras, radar, and lidar.",
      goals: ["compare what different car sensors are good and bad at"],
      steps: [
        step(
          "sensors",
          "📡",
          "Three kinds of eyes",
          [
            "Cameras see color and can read signs and traffic lights, but struggle in the dark, glare, and heavy rain.",
            "Radar sends radio waves and measures how far away things are and how fast they move. It works in rain and fog, but sees less detail.",
            "Lidar sends laser pulses to build a detailed 3D map of shapes around the car. It can have trouble in heavy rain, snow, or fog.",
          ],
          check(
            "Which sensor can read a traffic light's color?",
            "Which one sees color?",
            ["Camera", "Right. Radar and lidar don't see color."],
            ["Radar", "Radar measures distance and speed, not color."],
            ["Lidar", "Lidar maps shapes, not colors."],
          ),
        ),
        step(
          "combine",
          "🧩",
          "Combining sensors",
          [
            "Many self-driving cars combine several sensors so each one covers the others' weak spots. Combining sensor data is called sensor fusion.",
          ],
          check(
            "Why use more than one kind of sensor?",
            "Each has weak spots.",
            ["Each one covers the others' weaknesses", "Cameras struggle in fog and radar can't read signs. Together they cover more."],
            ["More sensors make the car look cooler", "It's about safety, not looks."],
          ),
        ),
      ],
      activityTitle: "Which sensor helps?",
      activity: {
        kind: "predict",
        prompt: "For each situation, predict which sensor helps most.",
        rounds: [
          round("sign", "🛑", "Reading the words on a road sign.", check("Which sensor?", "Reading needs to see letters.", ["Camera", "Only a camera can see color, and a stop light is all about color."], ["Radar", "Radar can't read words."])),
          round("fog", "🌫️", "Thick fog. Is there a car ahead, and how fast is it going?", check("Which sensor?", "Which one works in fog?", ["Radar", "Right. Radio waves pass through fog well."], ["Camera", "Cameras struggle to see through fog."])),
          round("shape", "🚶", "Building a detailed 3D shape of a person on the sidewalk.", check("Which sensor?", "Laser 3D map.", ["Lidar", "Lidar measures distance with laser light, so it can build a detailed 3D shape."], ["Radar", "Radar gives less detail about shapes."])),
          round("night", "🌙", "A dark road at night with no streetlights, and an object ahead.", check("Which sensors help most?", "Which don't need light?", ["Radar and lidar, which send their own signals", "Right. They don't need daylight."], ["Only the camera, because it sees like people do", "Cameras need light."])),
        ],
      },
      takeaways: [
        "Cameras see color and signs; radar sees distance and speed in bad weather; lidar maps 3D shapes.",
        "Every sensor has weak spots.",
        "Sensor fusion combines them so they cover each other.",
      ],
    },
    {
      id: "15.3",
      number: 3,
      title: "The Weird Stuff",
      icon: "🦘",
      summary: "Predict which unusual situations confuse a robot car.",
      goals: ["predict which unusual situations (edge cases) confuse a robot car"],
      steps: [
        step(
          "edge",
          "🦘",
          "Edge cases",
          [
            "An edge case is a rare, unusual situation. A self-driving car might see millions of normal streets in training, but very few kangaroos, people in dinosaur costumes, or stop signs painted on a T-shirt.",
            "Because AI learns from examples, rare situations it hasn't seen can confuse it.",
          ],
          check(
            "Why are rare situations dangerous for self-driving AI?",
            "How does AI learn?",
            ["It has seen few or no examples of them", "AI learns from examples, so it's weakest where it has the fewest."],
            ["They aren't: rare things are always harmless", "Rare things can be very dangerous on the road."],
          ),
        ),
        step(
          "testing",
          "🧪",
          "Testing for the weird",
          [
            "Companies test cars in simulators with made-up weird situations, and keep safety drivers or remote helpers ready. Still, no one can imagine every possible edge case.",
          ],
          check(
            "Why test self-driving cars in simulators?",
            "Safe and fast.",
            ["To practice dangerous situations safely", "Nobody gets hurt when a simulated car crashes, so it can practice the scary cases."],
            ["Because simulators are the same as real roads", "They're helpful but not identical to real roads."],
          ),
        ),
      ],
      activityTitle: "Will it get confused?",
      activity: {
        kind: "predict",
        prompt: "A self-driving car trained mostly on normal city streets in sunny weather. Predict how it handles each situation.",
        rounds: [
          round("normal", "🚦", "A normal intersection on a sunny day.", check("How does it do?", "Is this like its training?", ["Well, since it trained on this", "Clear roads like this fill its training data, so it has seen this many times."], ["It's very confused by the road", "This is a common situation for it."])),
          round("snow", "❄️", "Snow covers all the lane lines.", check("How does it do?", "Can it see lanes?", ["It may struggle without lane lines", "Right. Snow is a classic challenge."], ["Perfectly, since snow doesn't matter", "Snow hides important clues."])),
          round("costume", "🦖", "A person in a dinosaur costume crosses the street on Halloween.", check("What's the risk?", "Does it look like a typical person?", ["It may not see them as a person right away", "Right. Unusual shapes are edge cases."], ["There's no risk, since it knows every costume", "It can't have seen every costume."])),
          round("officer", "👮", "A police officer waves cars through a red light.", check("What's tricky?", "Rules vs. a person's signals.", ["Hand signals that override the light", "Right. Reading human gestures is hard."], ["Nothing, it can just follow the light", "Following the light here would be wrong."])),
          round("shirt", "👕", "Someone walks by wearing a T-shirt with a big stop sign on it.", check("What might happen?", "A stop sign in a strange place.", ["The car might think it should stop", "Right. Researchers have shown signs in odd places can confuse vision AI."], ["Nothing, since cars ignore all signs", "It's trained to notice stop signs."])),
        ],
      },
      takeaways: [
        "Edge cases are rare, unusual situations.",
        "AI struggles with situations unlike its training examples.",
        "Testing, simulators, and human backups help, but nobody can predict every edge case.",
      ],
    },
    {
      id: "15.4",
      number: 4,
      title: "Robots at Work and Home",
      icon: "🏭",
      summary: "Sort robots by how much a human is involved.",
      goals: ["sort robot jobs by how much human control they involve"],
      steps: [
        step(
          "where",
          "🏭",
          "Robots all around",
          [
            "Robots work in warehouses moving shelves, in factories welding cars, in homes vacuuming floors, and in hospitals helping surgeons.",
            "Some work alone. Some are controlled by a person every second. Many are in between: they work alone but a person watches and can take over.",
          ],
          check(
            "A surgeon moves controls, and a robot arm copies the movements very precisely. Who's in control?",
            "Who decides each movement?",
            ["The surgeon", "Right. The robot is a precise tool the surgeon controls."],
            ["The robot decides everything", "Here, the robot copies the surgeon's movements."],
          ),
        ),
        step(
          "level",
          "🎚️",
          "More risk, more human",
          [
            "The bigger the risk if something goes wrong, the more human involvement usually makes sense.",
          ],
          check(
            "Which robot needs the most human involvement?",
            "Which mistake would be worst?",
            ["A robot that helps with surgery", "Right. Mistakes could seriously hurt a patient."],
            ["A robot that vacuums the floor", "Its mistakes are minor, like missing a crumb."],
          ),
        ),
      ],
      activityTitle: "How much human?",
      activity: {
        kind: "sort",
        prompt: "How is each robot usually controlled?",
        bins: [
          { id: "alone", label: "Works on its own", emoji: "🤖" },
          { id: "watched", label: "On its own, but a human watches", emoji: "👀" },
          { id: "controlled", label: "A human controls it", emoji: "🎮" },
        ],
        items: [
          { id: "vacuum", emoji: "🧹", text: "A robot vacuum cleaning a living room", bin: "alone", why: "Low risk, so it runs on its own." },
          { id: "surgery", emoji: "🩺", text: "A surgical robot arm in an operation", bin: "controlled", why: "The surgeon controls every movement." },
          { id: "warehouse", emoji: "📦", text: "Warehouse robots moving shelves", bin: "watched", why: "They work alone, with staff monitoring for problems." },
          { id: "bomb", emoji: "💣", text: "A robot that checks suspicious packages for police", bin: "controlled", why: "A trained operator drives it remotely, keeping people safe." },
          { id: "mower", emoji: "🌱", text: "A robot lawn mower in a fenced yard", bin: "alone", why: "Low risk in a closed area." },
          { id: "taxi", emoji: "🚕", text: "A robotaxi with remote helpers who can step in", bin: "watched", why: "It drives itself, and humans can help when it gets stuck." },
        ],
      },
      takeaways: [
        "Robots work in warehouses, factories, homes, and hospitals.",
        "Some work alone, some are watched, some are fully controlled by people.",
        "Higher risk usually means more human involvement.",
      ],
    },
    {
      id: "15.5",
      number: 5,
      title: "Who's to Blame?",
      icon: "⚖️",
      summary: "Decide who's responsible when a robot makes a mistake.",
      goals: ["judge who is responsible when a robot or self-driving car makes a mistake"],
      steps: [
        step(
          "blame",
          "🤔",
          "Responsibility is shared",
          [
            "When a robot makes a mistake, responsibility can belong to the company that built it, the people who tested it, the person or business using it, or the people who set the rules.",
            "\"The robot did it\" isn't a full answer. Robots don't make moral choices; people design and deploy them.",
          ],
          check(
            "A delivery robot knocks over a mailbox. Who could share responsibility?",
            "Who built and used it?",
            ["The company that built it and the one using it", "Right. People and companies are responsible."],
            ["Only the robot, because it hit the mailbox", "Robots can't take responsibility. People do."],
          ),
        ),
        step(
          "learn",
          "📚",
          "Learning from mistakes",
          [
            "Good systems record what happened (like a plane's black box), so investigators can find the cause and fix it for every robot, not just one.",
          ],
          check(
            "Why record what a self-driving car saw before a crash?",
            "What can investigators do with it?",
            ["To find the cause and fix it for all cars", "One car's mistake can become a lesson for every car that uses the same system."],
            ["To post the video online for people to watch", "It's for safety investigations."],
          ),
        ),
      ],
      activityTitle: "Who's responsible?",
      activity: {
        kind: "scenario",
        prompt: "These cases are made up. Choose the fairest answer.",
        scenes: [
          scene("sensor", "📡", "A company knew its car's sensor failed in heavy rain, but sold the cars anyway without warning anyone. A car crashes in heavy rain.", "Who is most responsible?", ["The company that knew about the problem", "Right. They knew and didn't fix it or warn people."], ["The rain, because it made the road slippery", "Rain isn't responsible. The company knew the risk."], ["The car, because it was the one driving", "The car can't be responsible."]),
          scene("ignore", "📱", "A driver in a car with lane-keeping assist watches videos on a phone, even though the car tells drivers to keep their eyes on the road. The car drifts and hits a pole.", "Who shares a big part of the responsibility?", ["The driver, who ignored the instructions", "Right. The driver was supposed to watch the road."], ["Only the company that made the car", "The company did warn drivers. The driver ignored it."]),
          scene("robot", "🏭", "A factory robot arm injures a worker because the safety fence was removed to speed things up.", "Who is responsible?", ["The managers who removed the safety fence", "Right. Removing safety protections was a human choice."], ["The robot arm, because it did the moving", "The robot did what it was built to do. People removed the protection."]),
          scene("fix", "🔧", "After a robotaxi gets stuck in a construction zone, what's the best response?", "Choose one.", ["Investigate, then update all of the robotaxis", "Right. Learn from it and fix it for everyone."], ["Blame the construction workers for being there", "The goal is to fix the problem, not blame bystanders."]),
        ],
      },
      takeaways: [
        "When robots make mistakes, people and companies share responsibility.",
        "Knowing about a risk and ignoring it increases responsibility.",
        "Recording what happened helps fix problems for every robot.",
      ],
    },
  ],
};
