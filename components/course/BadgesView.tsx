"use client";

// The /badges page: every badge as an enamel pin, grouped into earned and still to earn.

import PageBanner from "@/components/PageBanner";
import type { CourseOutline } from "@/core/course/overview";
import { useCourseOverview } from "@/services/progress/useCourseOverview";
import BadgeMedal from "./BadgeMedal";

export default function BadgesView({ outline }: { outline: CourseOutline }) {
  const { badges, ready } = useCourseOverview(outline);
  const earned = ready ? badges.filter((b) => b.earned) : [];
  const locked = ready ? badges.filter((b) => !b.earned) : badges;

  return (
    <div data-unit={6}>
      <PageBanner
        unit={6}
        art="badges"
        title={ready && earned.length > 0 ? `${earned.length} of ${badges.length} badges earned` : "Badges"}
        lead="You earn these by finishing lessons, passing module checks and showing up for the daily challenge. They save in this browser."
      />
      {earned.length > 0 && <Group title="Yours" badges={earned} />}
      <Group title="Still to earn" badges={locked} />
    </div>
  );
}

function Group({ title, badges }: { title: string; badges: ReturnType<typeof useCourseOverview>["badges"] }) {
  if (badges.length === 0) return null;
  return (
    <section className="mt-12">
      <h2 className="text-2xl">{title}</h2>
      <ul className="mt-7 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        {badges.map((b) => (
          <li key={b.id} className="flex flex-col items-start">
            <BadgeMedal id={b.id} earned={b.earned} />
            <span className="mt-4 leading-tight font-semibold">{b.title}</span>
            <span className="mt-1 text-sm leading-snug text-muted">{b.how}</span>
            {!b.earned && b.goal > 1 && (
              <span className="mt-2.5 flex w-28 items-center gap-2 text-xs text-muted tabular-nums">
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-fill-strong">
                  <span className="block h-full rounded-full bg-primary" style={{ width: `${(b.have / b.goal) * 100}%` }} />
                </span>
                {b.have}/{b.goal}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
