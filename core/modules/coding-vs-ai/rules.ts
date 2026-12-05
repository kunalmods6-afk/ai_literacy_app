// "Be the programmer" for Module 4: students write a rule to sort cats from dogs,
// run it on 8 animals, and see it break. The animals are chosen so that EVERY possible
// rule gets at least one wrong (a test checks this), which is the whole point.

export type Label = "cat" | "dog";
export type FeatureId = "pointy-ears" | "small" | "fluffy" | "whiskers";

export const FEATURES: readonly { id: FeatureId; text: string }[] = [
  { id: "pointy-ears", text: "has pointy ears" },
  { id: "small", text: "is small" },
  { id: "fluffy", text: "is fluffy" },
  { id: "whiskers", text: "has whiskers" },
];

export interface Animal {
  id: string;
  name: string;
  /** Placeholder picture until the team adds real photos. */
  emoji: string;
  label: Label;
  features: Record<FeatureId, boolean>;
  /** A short fact that explains why this animal trips up rules. */
  fact: string;
}

export const ANIMALS: readonly Animal[] = [
  {
    id: "tabby",
    name: "Tabby cat",
    emoji: "🐈",
    label: "cat",
    features: { "pointy-ears": true, small: true, fluffy: true, whiskers: true },
    fact: "A typical cat. Most rules get this one right.",
  },
  {
    id: "sphynx",
    name: "Sphynx cat",
    emoji: "🐈",
    label: "cat",
    features: { "pointy-ears": true, small: true, fluffy: false, whiskers: false },
    fact: "A hairless cat breed. It has almost no fur and often no whiskers at all.",
  },
  {
    id: "maine-coon",
    name: "Maine Coon cat",
    emoji: "🐈",
    label: "cat",
    features: { "pointy-ears": true, small: false, fluffy: true, whiskers: true },
    fact: "One of the biggest cat breeds. Some are as large as a medium dog.",
  },
  {
    id: "scottish-fold",
    name: "Scottish Fold cat",
    emoji: "🐈",
    label: "cat",
    features: { "pointy-ears": false, small: true, fluffy: true, whiskers: true },
    fact: "Its ears fold down, so they aren't pointy.",
  },
  {
    id: "husky",
    name: "Husky",
    emoji: "🐕",
    label: "dog",
    features: { "pointy-ears": true, small: false, fluffy: true, whiskers: true },
    fact: "Pointy ears, fluffy fur, and whiskers. Yes, dogs have whiskers too!",
  },
  {
    id: "chihuahua",
    name: "Chihuahua",
    emoji: "🐕",
    label: "dog",
    features: { "pointy-ears": true, small: true, fluffy: false, whiskers: true },
    fact: "A tiny dog with big pointy ears. Smaller than many cats.",
  },
  {
    id: "corgi",
    name: "Corgi",
    emoji: "🐕",
    label: "dog",
    features: { "pointy-ears": true, small: true, fluffy: true, whiskers: true },
    fact: "Short, fluffy, pointy ears, and whiskers. On paper it looks just like a cat.",
  },
  {
    id: "golden",
    name: "Golden retriever",
    emoji: "🐕",
    label: "dog",
    features: { "pointy-ears": false, small: false, fluffy: true, whiskers: true },
    fact: "Floppy ears and a big, fluffy body.",
  },
];

/** "IF it {features joined with AND} → {then}, otherwise → the other label." */
export interface Rule {
  features: FeatureId[];
  then: Label;
}

export const MAX_RULE_FEATURES = 2;

export function otherLabel(label: Label): Label {
  return label === "cat" ? "dog" : "cat";
}

export function applyRule(rule: Rule, animal: Animal): Label {
  if (rule.features.length === 0) throw new Error("A rule needs at least one feature");
  const matches = rule.features.every((f) => animal.features[f]);
  return matches ? rule.then : otherLabel(rule.then);
}

export interface AnimalResult {
  animal: Animal;
  guess: Label;
  correct: boolean;
}

export interface RuleRun {
  rule: Rule;
  results: AnimalResult[];
  correct: number;
  total: number;
}

export function runRule(rule: Rule, animals: readonly Animal[] = ANIMALS): RuleRun {
  const results = animals.map((animal) => {
    const guess = applyRule(rule, animal);
    return { animal, guess, correct: guess === animal.label };
  });
  return { rule, results, correct: results.filter((r) => r.correct).length, total: results.length };
}

/** The rule written out in plain words, like code. */
export function describeRule(rule: Rule): string {
  const conditions = rule.features.map((f) => FEATURES.find((x) => x.id === f)?.text ?? f).join(" AND ");
  return `IF it ${conditions} → ${rule.then.toUpperCase()}, otherwise → ${otherLabel(rule.then).toUpperCase()}`;
}

/** Every rule a student could build (used by the tests to prove that every rule breaks). */
export function allPossibleRules(): Rule[] {
  const ids = FEATURES.map((f) => f.id);
  const combos: FeatureId[][] = [];
  ids.forEach((a, i) => {
    combos.push([a]);
    ids.slice(i + 1).forEach((b) => combos.push([a, b]));
  });
  return combos.flatMap((features) => [
    { features, then: "cat" as const },
    { features, then: "dog" as const },
  ]);
}
