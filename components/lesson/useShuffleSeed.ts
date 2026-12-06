// A random number picked once per page visit, used to shuffle answer options.
// The server always uses 0 so the first render matches; React then switches to the
// browser's random seed (useSyncExternalStore handles that switch without a hydration error).

"use client";

import { useSyncExternalStore } from "react";

let clientSeed: number | null = null;

function getClientSeed(): number {
  if (clientSeed === null) clientSeed = Math.floor(Math.random() * 2 ** 31);
  return clientSeed;
}

const subscribe = () => () => {};

export function useShuffleSeed(): number {
  return useSyncExternalStore(subscribe, getClientSeed, () => 0);
}
