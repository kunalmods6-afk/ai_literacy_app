// Remembers which lab challenges are done, in this browser only. Like game scores, this is never
// copied to a student's account, and it's wiped when a student signs out. Drawings, mazes and
// writing are never saved at all.

"use client";

import { parseLabProgress, recordChallenge, type LabId } from "@/core/lab/labs";
import { LAB_KEY } from "./localSaved";
import { localStore } from "./localStore";

const store = localStore(LAB_KEY, parseLabProgress);

export const useLabProgress = store.use;

export function finishChallenge(lab: LabId, challenge: string) {
  const before = store.read();
  const after = recordChallenge(before, lab, challenge);
  if (after !== before) store.save(after);
}
