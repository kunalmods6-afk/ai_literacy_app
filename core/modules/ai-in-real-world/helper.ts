// "Design your own AI helper" activity for Module 2.
// Students only pick from options (no typing), so no personal info can be entered.
// evaluateHelper() turns their picks into feedback. It's plain logic, so it's easy to test.

export type JobId = "recognize" | "recommend" | "predict" | "create";
export type ProblemId = "homework" | "studying" | "lunch" | "lost";

export interface Problem {
  id: ProblemId;
  emoji: string;
  title: string;
  /** Feedback for each job choice on this problem. `good` = a sensible fit. */
  jobs: Record<JobId, { good: boolean; text: string }>;
}

export interface Job {
  id: JobId;
  emoji: string;
  label: string;
  detail: string;
}

export interface DataOption {
  id: string;
  emoji: string;
  label: string;
  /** Problems this data actually helps with. */
  usefulFor: ProblemId[];
  /** Personal or sensitive data: always triggers a privacy note. */
  private: boolean;
  /** Feedback shown when picked. */
  note: string;
}

export interface RiskOption {
  id: string;
  emoji: string;
  label: string;
  /** Feedback shown when picked. */
  note: string;
}

export const JOBS: readonly Job[] = [
  { id: "recognize", emoji: "👀", label: "Recognize", detail: "figure out what something is" },
  { id: "recommend", emoji: "👍", label: "Recommend", detail: "suggest what to do or try" },
  { id: "predict", emoji: "🔮", label: "Predict", detail: "guess what will happen" },
  { id: "create", emoji: "✍️", label: "Create", detail: "make text, pictures, or questions" },
];

export const PROBLEMS: readonly Problem[] = [
  {
    id: "homework",
    emoji: "📅",
    title: "Students forget when homework is due",
    jobs: {
      predict: { good: true, text: "Smart! It could predict which assignments you're likely to forget and remind you early." },
      recommend: { good: true, text: "Nice. It could recommend what order to do your homework in, based on due dates." },
      recognize: { good: false, text: "Recognizing doesn't help much here. Nothing needs identifying. You need reminders." },
      create: { good: false, text: "Making new content won't fix forgetting. Predicting or recommending fits better." },
    },
  },
  {
    id: "studying",
    emoji: "📖",
    title: "Studying for tests is hard",
    jobs: {
      create: { good: true, text: "Great fit! It could create practice questions from your class notes." },
      recommend: { good: true, text: "Good idea. It could recommend which topics to review based on what you got wrong." },
      predict: { good: false, text: "Predicting your score doesn't help you learn. Creating practice or recommending topics would." },
      recognize: { good: false, text: "Recognizing things isn't the main need here. Practice questions would help more." },
    },
  },
  {
    id: "lunch",
    emoji: "🍕",
    title: "The lunch line takes forever",
    jobs: {
      predict: { good: true, text: "Exactly. It could predict when the line will be shortest so students can plan." },
      recommend: { good: true, text: "That works. It could recommend a time to go, based on how busy the line usually is." },
      recognize: { good: false, text: "Recognizing food or faces won't make the line faster. Predicting busy times would." },
      create: { good: false, text: "Creating content doesn't speed up a line. Predicting busy times fits better." },
    },
  },
  {
    id: "lost",
    emoji: "🎒",
    title: "Lost-and-found is overflowing",
    jobs: {
      recognize: { good: true, text: "Perfect fit. It could recognize items in photos (\"blue water bottle\") so owners can search." },
      recommend: { good: false, text: "Recommending doesn't match items to owners. Recognizing what's in each photo would." },
      predict: { good: false, text: "Predicting isn't the main need. First the AI has to recognize what each item is." },
      create: { good: false, text: "Making new content won't return lost items. Recognizing them in photos would." },
    },
  },
];

export const DATA_OPTIONS: readonly DataOption[] = [
  {
    id: "due-dates",
    emoji: "🗓️",
    label: "Class schedules and due dates",
    usefulFor: ["homework", "studying"],
    private: false,
    note: "Useful school info that isn't personal.",
  },
  {
    id: "class-notes",
    emoji: "📝",
    label: "Class notes and practice questions",
    usefulFor: ["studying"],
    private: false,
    note: "Great for making practice questions.",
  },
  {
    id: "line-times",
    emoji: "⏱️",
    label: "How long the line takes each day",
    usefulFor: ["lunch"],
    private: false,
    note: "Past wait times are exactly what you need to predict busy times.",
  },
  {
    id: "item-photos",
    emoji: "📸",
    label: "Photos of lost items",
    usefulFor: ["lost"],
    private: false,
    note: "Photos of objects (not people) let the AI recognize items.",
  },
  {
    id: "grades",
    emoji: "🅰️",
    label: "Every student's grades",
    usefulFor: ["studying"],
    private: true,
    note: "Grades could help pick review topics, but they're private. Only use them if students and parents agree, and keep them locked down.",
  },
  {
    id: "messages",
    emoji: "💬",
    label: "Students' private messages",
    usefulFor: [],
    private: true,
    note: "Private messages are personal. A school helper should never need them.",
  },
  {
    id: "location",
    emoji: "📍",
    label: "Where every student is all day (GPS)",
    usefulFor: [],
    private: true,
    note: "Tracking students' locations is a big privacy risk, and none of these helpers need it.",
  },
];

export const RISK_OPTIONS: readonly RiskOption[] = [
  {
    id: "wrong",
    emoji: "🎯",
    label: "It makes wrong guesses",
    note: "Every AI makes mistakes. Plan for a person to double-check important results.",
  },
  {
    id: "unfair",
    emoji: "⚖️",
    label: "It works better for some students than others",
    note: "If its data mostly comes from some students, it may not work well for everyone. Test it with lots of different students.",
  },
  {
    id: "privacy",
    emoji: "🔒",
    label: "Student data gets leaked or misused",
    note: "Collect only the data you need, and keep it protected.",
  },
  {
    id: "over-rely",
    emoji: "😴",
    label: "Students stop thinking for themselves",
    note: "A good helper supports students instead of doing everything for them.",
  },
  {
    id: "nothing",
    emoji: "🙈",
    label: "Nothing could go wrong",
    note: "Every AI can go wrong. Thinking ahead about problems is part of building it responsibly.",
  },
];

export interface HelperDesign {
  problemId: ProblemId;
  jobId: JobId;
  dataIds: string[];
  riskIds: string[];
}

export type NoteKind = "good" | "tip" | "warning";

export interface HelperNote {
  kind: NoteKind;
  text: string;
}

export interface HelperReview {
  job: HelperNote;
  data: HelperNote[];
  risks: HelperNote[];
  /** 0–3: one each for a good job, useful data without needless private data, and thinking about real risks. */
  stars: number;
}

export function evaluateHelper(design: HelperDesign): HelperReview {
  const problem = PROBLEMS.find((p) => p.id === design.problemId);
  if (!problem) throw new Error(`Unknown problem "${design.problemId}"`);

  const jobFeedback = problem.jobs[design.jobId];
  const job: HelperNote = { kind: jobFeedback.good ? "good" : "tip", text: jobFeedback.text };

  const pickedData = DATA_OPTIONS.filter((d) => design.dataIds.includes(d.id));
  const data: HelperNote[] = pickedData.map((d) => {
    const useful = d.usefulFor.includes(problem.id);
    if (d.private) return { kind: "warning", text: `${d.label}: ${d.note}` };
    if (useful) return { kind: "good", text: `${d.label}: ${d.note}` };
    return { kind: "tip", text: `${d.label}: not much use for this problem. Collect only the data you need.` };
  });
  const hasUsefulSafeData = pickedData.some((d) => !d.private && d.usefulFor.includes(problem.id));
  // Private data the problem doesn't even need (like GPS location) costs the data star.
  const collectsNeedlessPrivateData = pickedData.some((d) => d.private && !d.usefulFor.includes(problem.id));
  if (!hasUsefulSafeData) {
    data.push({ kind: "tip", text: "None of this data really helps with your problem. What would the AI need to learn from?" });
  }

  const pickedRisks = RISK_OPTIONS.filter((r) => design.riskIds.includes(r.id));
  const risks: HelperNote[] = pickedRisks.map((r) => ({
    kind: r.id === "nothing" ? "warning" : "good",
    text: `${r.label}: ${r.note}`,
  }));
  const thoughtAboutRisks = pickedRisks.some((r) => r.id !== "nothing");
  if (pickedRisks.length === 0) {
    risks.push({ kind: "tip", text: "Pick at least one thing that could go wrong. Every AI has risks." });
  }

  const dataStar = hasUsefulSafeData && !collectsNeedlessPrivateData;
  const stars = (jobFeedback.good ? 1 : 0) + (dataStar ? 1 : 0) + (thoughtAboutRisks ? 1 : 0);
  return { job, data, risks, stars };
}
