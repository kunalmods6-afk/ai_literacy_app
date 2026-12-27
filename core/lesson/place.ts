// Remembers which step a student was on in lessons they haven't finished, so when the bell rings
// halfway through, the lesson opens at the same step next time.

/** Lesson id ("1.2", "7.3") to step number. Step 0 isn't saved; the activity counts as the last step. */
export type Places = Record<string, number>;

/** Only the lessons opened most recently. After this many others, a fresh start is better anyway. */
const KEEP = 10;

/** Saves the step, and moves the lesson to the end: the last one is the one they're working on. */
export function recordPlace(places: Places, lesson: string, step: number): Places {
  const rest = Object.entries(places).filter(([id]) => id !== lesson);
  return Object.fromEntries(step > 0 ? [...rest, [lesson, step]].slice(-KEEP) : rest);
}

/** Lessons they're partway through, the latest first. */
export const openLessons = (places: Places): string[] => Object.keys(places).reverse();

/** Turns saved text back into places, dropping anything that isn't a lesson id and a step. */
export function parsePlaces(raw: string | null): Places {
  if (!raw) return {};
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null || Array.isArray(data)) return {};
    const good = Object.entries(data).filter(([id, step]) => /^\d{1,2}\.\d$/.test(id) && Number.isInteger(step) && step > 0 && step < 20);
    return Object.fromEntries(good.slice(-KEEP));
  } catch {
    return {};
  }
}
