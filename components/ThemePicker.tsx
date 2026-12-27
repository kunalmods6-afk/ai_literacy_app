"use client";

// Lets a student pick light or dark. The choice is a device setting saved only in this browser
// (key "alzara-theme"), never sent anywhere. A tiny script in app/layout.tsx applies it before
// the first paint so the page doesn't flash the default colors.

import { useSyncExternalStore } from "react";

export const THEME_KEY = "alzara-theme";
export const THEMES = [
  { id: "daylight", label: "Day", swatch: "#ffffff" },
  { id: "ink", label: "Night", swatch: "#131416" },
] as const;

const listeners = new Set<() => void>();
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
const current = () => document.documentElement.dataset.theme ?? "daylight";

/** Switches the page's colors and remembers the choice in this browser. */
function applyTheme(id: string) {
  document.documentElement.dataset.theme = id;
  try {
    window.localStorage.setItem(THEME_KEY, id);
  } catch {
    // Storage blocked: the theme just won't be remembered.
  }
  listeners.forEach((l) => l());
}

export default function ThemePicker() {
  const theme = useSyncExternalStore(subscribe, current, () => "daylight");

  return (
    <div role="radiogroup" aria-label="Site colors" className="inline-flex items-center gap-1 rounded-full border border-line p-1">
      {THEMES.map((t) => (
        <button
          key={t.id}
          role="radio"
          aria-checked={theme === t.id}
          onClick={() => applyTheme(t.id)}
          className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
            theme === t.id ? "bg-primary-soft text-ink" : "text-muted hover:text-ink"
          }`}
        >
          <span className="h-3.5 w-3.5 rounded-full ring-1 ring-line-strong" style={{ background: t.swatch }} aria-hidden />
          {t.label}
        </button>
      ))}
    </div>
  );
}
