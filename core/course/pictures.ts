// Which pictures a lesson's activity shows, on top of the one each reading step has.

import type { Activity } from "./types";

export function activityPictures(activity: Activity): string[] {
  const rounds = activity.kind === "predict" ? activity.rounds : activity.kind === "sim" ? activity.questions : [];
  return rounds.flatMap((r) => r.picture ?? []);
}
