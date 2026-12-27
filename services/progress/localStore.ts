// A small helper for things saved only in this browser: it reads the saved text, turns it into
// data, and updates every screen that shows it when it changes (in this tab or another one).

"use client";

import { useSyncExternalStore } from "react";

export interface LocalStore<T> {
  use: () => T;
  read: () => T;
  save: (value: T) => void;
}

export function localStore<T>(key: string, parse: (raw: string | null) => T): LocalStore<T> {
  const empty = parse(null);
  const listeners = new Set<() => void>();
  let cachedRaw: string | null = null;
  let cached = empty;

  function read(): T {
    let raw: string | null = null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      // Storage blocked: act as if nothing was saved.
    }
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cached = parse(raw);
    }
    return cached;
  }
  function subscribe(listener: () => void) {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) listener();
    };
    listeners.add(listener);
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  return {
    use: () => useSyncExternalStore(subscribe, read, () => empty),
    read,
    save(value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Storage full or blocked: it just won't be remembered.
      }
      listeners.forEach((l) => l());
    },
  };
}
