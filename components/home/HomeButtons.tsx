"use client";

// The home page's buttons. HomeStart is the one main button, which follows the student's progress
// ("Start Lesson 1", then "Continue Lesson 3.2"). HomeLinks is the quiet row into the rest of
// the site.

import Link from "next/link";
import ModuleArt, { type ArtName } from "@/components/art/ModuleArt";
import type { CourseOutline } from "@/core/course/overview";
import { useCourseOverview } from "@/services/progress/useCourseOverview";

export function HomeStart({ outline }: { outline: CourseOutline }) {
  const o = useCourseOverview(outline);
  const lead =
    o.ready && !o.next
      ? { href: "/certificate", label: "See your certificate" }
      : o.ready && o.started && o.next
        ? { href: o.next.href, label: `Continue Lesson ${o.next.id}` }
        : { href: "/modules/what-is-ai", label: "Start Lesson 1" };
  return (
    <Link href={lead.href} className="btn-primary px-7 py-3.5 text-lg">
      {lead.label}
    </Link>
  );
}

export function HomeLinks({ outline, moduleCount, gameCount, labCount }: { outline: CourseOutline; moduleCount: number; gameCount: number; labCount: number }) {
  const o = useCourseOverview(outline);
  const earned = o.badges.filter((b) => b.earned).length;
  const links: { href: string; title: string; sub: string; art: ArtName; unit: number }[] = [
    { href: "/modules", title: "Modules", sub: `All ${moduleCount}`, art: "modules", unit: 1 },
    { href: "/games", title: "Games", sub: `${gameCount} to play`, art: "games", unit: 3 },
    { href: "/lab", title: "AI Lab", sub: `${labCount} to train`, art: "lab", unit: 5 },
    { href: "/daily", title: "Daily", sub: "One a day", art: "daily", unit: 4 },
    { href: "/badges", title: "Badges", sub: o.ready && earned > 0 ? `${earned} earned` : "Collect them", art: "badges", unit: 6 },
  ];
  // Five cards with no gap at the end of a row: 1 + 2 + 2 on phones, 2 + 3 on tablets, all 5 on laptops.
  const span = (i: number) => `${i === 0 ? "col-span-2" : ""} ${i < 2 ? "sm:col-span-3" : "sm:col-span-2"} lg:col-span-1`;
  return (
    <nav aria-label="Go to" className="grid grid-cols-2 gap-3 sm:grid-cols-6 lg:grid-cols-5">
      {links.map((l, i) => (
        <Link key={l.href} href={l.href} data-unit={l.unit} className={`card-link flex items-center gap-3 rounded-3xl bg-surface p-3.5 ${span(i)}`}>
          <span className="unit-panel grid h-11 w-11 shrink-0 place-items-center rounded-xl">
            <ModuleArt name={l.art} className="h-6.5 w-6.5" />
          </span>
          <span className="min-w-0">
            <span className="block font-semibold">{l.title}</span>
            <span className="block text-sm text-muted">{l.sub}</span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
