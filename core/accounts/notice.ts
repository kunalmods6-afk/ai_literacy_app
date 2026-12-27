// The privacy notice parents read before agreeing. Shown on the consent screen and on /privacy,
// so both always say the same thing. DRAFT: an adult advisor must review this before real use.
// If you change what it says, change CONSENT_NOTICE_VERSION in accounts.ts so parents re-agree.

export interface NoticeSection {
  heading: string;
  points: string[];
}

export const NOTICE_DRAFT_WARNING =
  "Draft for review. This notice has not yet been checked by an adult advisor or a lawyer.";

export const SITE_OPERATOR = "[Team name and contact email for the student team that runs Alzara]";

export const PARENT_NOTICE: NoticeSection[] = [
  {
    heading: "What Alzara is",
    points: [
      "A free website with short, hands-on lessons that teach middle schoolers how AI works.",
      `It is run by ${SITE_OPERATOR}.`,
      "Your child can use every lesson without an account. An account only saves their progress so it follows them to other computers.",
    ],
  },
  {
    heading: "What we collect",
    points: [
      "From you: your email address, so you can sign in, manage your child's account, and show that a parent agreed.",
      "Your child may type your email on our sign-up page to ask for your permission. We use it only to send you that one request.",
      "From your child: a username that you and your child choose (we ask that it isn't their real name, and it can only use letters, numbers and _) and a 4-digit PIN. We never ask for their email, birthday, school, photo, or location.",
      "Your child's first name, only if you choose to add it. Only you can add it, after agreeing to this notice; your child is never asked to type it. It is first name only (no last name), used only to greet your child on the site, and stored encrypted so it can't be read without our server's secret key.",
      "While they learn: which lessons they finished, their best quiz scores, and their daily-challenge streak.",
      "We don't store the PIN itself; it is scrambled so even we can't read it.",
    ],
  },
  {
    heading: "How we use it",
    points: [
      "Only to save your child's progress and show it back to them and to you, and, if you added it, to greet your child by first name.",
      "No ads, no selling or sharing data, no tracking across other websites, and no AI chatbots: nothing your child does is sent to an AI service.",
      "Data is stored with our database provider, Supabase, which only stores it for us.",
    ],
  },
  {
    heading: "How long we keep it",
    points: [
      "If you don't agree within 7 days (whether you or your child typed your email), we delete your email.",
      "A child account nobody uses for 1 year is deleted, with all its data, including the first name.",
      "You can delete everything sooner, at any time (see below).",
    ],
  },
  {
    heading: "Students 13 and older",
    points: [
      "Students who are 13 or older can make their own account without a parent. It works the same way: a username they choose, a PIN, their progress, and an optional first name (stored encrypted). We don't ask for their email.",
      "To choose the right path, the sign-up page asks for a birth month and year. It is used only in the browser to pick the next step and is never saved or sent to us.",
      "Students 13 and older can delete their own account at any time on the sign-in page.",
    ],
  },
  {
    heading: "Your choices",
    points: [
      "On the parent page you can see your child's saved progress and first name, change or remove the name, reset their PIN, delete their account, or withdraw your consent.",
      "Withdrawing consent deletes every child account, all saved progress, and your email right away.",
      `Questions? Contact ${SITE_OPERATOR}.`,
    ],
  },
];

export const CONSENT_STATEMENT =
  "I am this child's parent or legal guardian. I have read this notice and I agree to Alzara saving my child's progress as described.";
