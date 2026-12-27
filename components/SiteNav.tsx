"use client";

// The button bar at the top of every page. The page you're on is highlighted, so you always know
// where you are and can jump anywhere in one click. On phones it gets its own row and scrolls
// sideways instead of hiding links.

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/modules", label: "Modules", match: (p: string) => p.startsWith("/modules") || p.startsWith("/course") || p.startsWith("/quiz") || p.startsWith("/practice") },
  { href: "/games", label: "Games", match: (p: string) => p.startsWith("/games") },
  { href: "/daily", label: "Daily", match: (p: string) => p.startsWith("/daily") },
  { href: "/glossary", label: "Glossary", match: (p: string) => p.startsWith("/glossary") },
  { href: "/badges", label: "Badges", match: (p: string) => p.startsWith("/badges") || p.startsWith("/certificate") },
];

export default function SiteNav({ className = "" }: { className?: string }) {
  const path = usePathname() ?? "/";
  return (
    <ul className={`flex items-center gap-0.5 ${className}`}>
      {LINKS.map((l) => {
        const here = l.match(path);
        return (
          <li key={l.href} className="shrink-0">
            <Link
              href={l.href}
              aria-current={here ? "page" : undefined}
              className={`block rounded-full px-[0.45rem] py-1.5 text-[0.8125rem] font-medium min-[400px]:px-2 min-[400px]:text-sm min-[480px]:px-3 min-[480px]:text-[0.9375rem] sm:px-3.5 ${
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
