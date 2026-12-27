"use client";

// The button bar at the top of every page. The page you're on is highlighted, so you always know
// where you are and can jump anywhere in one click. On phones it's split in two so every link fits:
// "Home" goes in the top row next to "Sign in", and the rest get a row of their own.

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/modules", label: "Modules", match: (p: string) => p.startsWith("/modules") || p.startsWith("/course") || p.startsWith("/quiz") || p.startsWith("/practice") || p.startsWith("/tour") },
  { href: "/games", label: "Games", match: (p: string) => p.startsWith("/games") },
  { href: "/lab", label: "Lab", match: (p: string) => p.startsWith("/lab") },
  { href: "/daily", label: "Daily", match: (p: string) => p.startsWith("/daily") },
  { href: "/glossary", label: "Glossary", match: (p: string) => p.startsWith("/glossary") },
  { href: "/badges", label: "Badges", match: (p: string) => p.startsWith("/badges") || p.startsWith("/certificate") },
];

const PARTS = { all: LINKS, home: LINKS.slice(0, 1), rest: LINKS.slice(1) };

export default function SiteNav({ part = "all", className = "" }: { part?: keyof typeof PARTS; className?: string }) {
  const path = usePathname() ?? "/";
  return (
    <ul className={`flex items-center gap-0.5 ${className}`}>
      {PARTS[part].map((l) => {
        const here = l.match(path);
        return (
          <li key={l.href} className="shrink-0">
            <Link
              href={l.href}
              aria-current={here ? "page" : undefined}
              className={`block rounded-full px-[0.45rem] py-1.5 text-[0.8125rem] font-medium min-[400px]:px-2 min-[400px]:text-[0.875rem] min-[480px]:px-3 min-[480px]:text-[0.9375rem] sm:px-3.5 ${
                here ? "bg-fill text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
