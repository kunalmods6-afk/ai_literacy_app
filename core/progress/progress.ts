// What "progress" means, and the rules for updating and reading it.
// Where progress is saved (browser now, a database later) lives in services/, not here.

import { isModuleId, type ModuleId } from "../modules/registry";

export interface ModuleProgress {
  completed: boolean;
  bestScore: number;
  total: number;
  completedAt: string; // ISO date
}

export type ProgressMap = Partial<Record<ModuleId, ModuleProgress>>;

/** Anything that can save progress: localStorage today, Supabase later. */
export interface ProgressStore {
  load(): ProgressMap;
  save(progress: ProgressMap): void;
}

/** Records a finished module, keeping the best score if it was done before. */
export function recordCompletion(
  progress: ProgressMap,
  moduleId: ModuleId,
  score: number,
  total: number,
  now: Date = new Date(),
): ProgressMap {
  const previous = progress[moduleId];
  const bestScore = previous ? Math.max(previous.bestScore, score) : score;
  return {
    ...progress,
    [moduleId]: { completed: true, bestScore, total, completedAt: now.toISOString() },
  };
}

/**
 * Turns saved text back into progress. Saved data can be old or broken
 * (or edited by a curious student), so anything that doesn't look right is dropped.
 */
export function parseProgress(raw: string | null): ProgressMap {
  if (!raw) return {};
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return {};
  }
  if (typeof data !== "object" || data === null) return {};

  const result: ProgressMap = {};
  for (const [key, value] of Object.entries(data)) {
    if (!isModuleId(key) || !isModuleProgress(value)) continue;
    result[key] = value;
  }
  return result;
}

function isModuleProgress(value: unknown): value is ModuleProgress {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.completed === "boolean" &&
    typeof v.bestScore === "number" &&
    typeof v.total === "number" &&
    typeof v.completedAt === "string"
  );
}
