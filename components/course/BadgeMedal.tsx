// A badge drawn as a flat enamel pin. The outline says what kind it is (circle = lessons, square =
// modules, octagon = units, diamond = perfect scores, shield = checks, calendar = streaks) and the
// number or drawing inside says which one. Not earned yet = an empty dashed outline.

import ModuleArt, { type ArtName } from "@/components/art/ModuleArt";

const SHAPES = {
  circle: "M50 4 A46 46 0 1 1 49.9 4 Z",
  square: "M8 8 H92 V92 H8 Z",
  octagon: "M30 4 H70 L96 30 V70 L70 96 H30 L4 70 V30 Z",
  diamond: "M50 1 L99 50 L50 99 L1 50 Z",
  shield: "M50 3 L92 16 V50 Q92 82 50 97 Q8 82 8 50 V16 Z",
  calendar: "M6 14 H94 V94 H6 Z",
} as const;

type Medal = { shape: keyof typeof SHAPES; unit: number; text?: string; art?: ArtName };

const MEDALS: Record<string, Medal> = {
  "first-lesson": { shape: "circle", unit: 1, text: "1" },
  "lessons-10": { shape: "circle", unit: 1, text: "10" },
  "lessons-50": { shape: "circle", unit: 1, text: "50" },
  "lessons-100": { shape: "circle", unit: 1, text: "100" },
  "lessons-all": { shape: "circle", unit: 1, text: "All" },
  "module-1": { shape: "square", unit: 2, text: "1" },
  "modules-10": { shape: "square", unit: 2, text: "10" },
  "modules-all": { shape: "square", unit: 2, text: "30" },
  "unit-1": { shape: "octagon", unit: 1, art: 1 },
  "unit-2": { shape: "octagon", unit: 2, art: 8 },
  "unit-3": { shape: "octagon", unit: 3, art: 11 },
  "unit-4": { shape: "octagon", unit: 4, art: 16 },
  "unit-5": { shape: "octagon", unit: 5, art: 24 },
  "unit-6": { shape: "octagon", unit: 6, art: 29 },
  "perfect-1": { shape: "diamond", unit: 4, text: "1" },
  "perfect-25": { shape: "diamond", unit: 4, text: "25" },
  "check-1": { shape: "shield", unit: 3, text: "1" },
  "check-10": { shape: "shield", unit: 3, text: "10" },
  "check-all": { shape: "shield", unit: 3, text: "All" },
  "streak-3": { shape: "calendar", unit: 6, text: "3" },
  "streak-7": { shape: "calendar", unit: 6, text: "7" },
  capstone: { shape: "octagon", unit: 6, art: 30 },
};

export default function BadgeMedal({ id, earned = true, className = "h-28 w-28" }: { id: string; earned?: boolean; className?: string }) {
  const m = MEDALS[id] ?? { shape: "circle", unit: 1, text: "★" };
  const size = (m.text?.length ?? 0) > 2 ? 30 : 42;
  return (
    <span data-unit={m.unit} className={`relative inline-grid shrink-0 place-items-center ${className}`} aria-hidden>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        <path
          d={SHAPES[m.shape]}
          fill={earned ? "var(--unit)" : "none"}
          stroke={earned ? "none" : "var(--line-strong)"}
          strokeWidth="2.5"
          strokeDasharray={earned ? undefined : "6 5"}
        />
        {m.shape === "calendar" && (
          <path d="M6 14 H94 V34 H6 Z M26 4 V22 M74 4 V22" fill={earned ? "var(--unit-on)" : "none"} stroke={earned ? "var(--unit-on)" : "var(--line-strong)"} strokeWidth={earned ? 5 : 2.5} />
        )}
        {m.text && (
          <text
            x="50"
            y={(m.shape === "calendar" ? 66 : 51) + size * 0.35}
            textAnchor="middle"
            fontSize={size}
            fontWeight="700"
            letterSpacing="-2"
            fill={earned ? "var(--unit-on)" : "var(--muted)"}
          >
            {m.text}
          </text>
        )}
      </svg>
      {m.art !== undefined && (
        <ModuleArt name={m.art} className={`relative h-[54%] w-[54%] ${earned ? "text-[var(--unit-on)] [--art-bg:var(--unit)] [--art2:color-mix(in_srgb,var(--unit-on)_55%,var(--unit))]" : "text-[var(--line-strong)] [--art-bg:var(--page)] [--art2:var(--line)]"}`} />
      )}
    </span>
  );
}
