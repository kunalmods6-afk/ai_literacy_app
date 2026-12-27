// "New badge" on a finish screen, with a link to all of them. Shows nothing if there are none.
// The badge for finishing every lesson also says the certificate is ready.

import Link from "next/link";
import type { Badge } from "@/core/course/badges";
import BadgeMedal from "./BadgeMedal";

export default function NewBadges({ badges }: { badges: Badge[] }) {
  if (badges.length === 0) return null;
  const several = badges.length > 1;
  const finishedCourse = badges.some((b) => b.id === "lessons-all");
  return (
    <Link href={finishedCourse ? "/certificate" : "/badges"} className="card-link animate-pop block rounded-3xl bg-surface p-6 text-left sm:p-7">
      {finishedCourse && (
        <span className="mb-5 block border-b border-line pb-5">
          <span className="block text-2xl leading-tight font-semibold tracking-[-0.015em]">You finished the whole course</span>
          <span className="mt-1 block font-medium text-primary">See your certificate ›</span>
        </span>
      )}
      {several && <span className="mb-4 block text-lg font-semibold tracking-[-0.01em]">{badges.length} new badges</span>}
      <span className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {badges.map((b) => (
          <span key={b.id} className="flex items-center gap-4">
            <BadgeMedal id={b.id} className="h-16 w-16" />
            <span>
              {!several && <span className="block text-sm text-muted">New badge</span>}
              <span className={`block leading-tight font-semibold ${several ? "" : "text-xl"}`}>{b.title}</span>
            </span>
          </span>
        ))}
      </span>
    </Link>
  );
}
