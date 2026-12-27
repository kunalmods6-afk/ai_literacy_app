import type { Metadata } from "next";
import DailyChallengeView from "@/components/daily/DailyChallengeView";
import { courseOutline, courseShape } from "@/core/course/outline";
import { DAILY_LESSON } from "@/core/daily/links";

export const metadata: Metadata = {
  title: "Daily challenge · Alzara",
};

export default function DailyPage() {
  // A small map from challenge id to its lesson link, so the browser gets only what it needs.
  const lessons = new Map(courseOutline().lessons.map((l) => [l.id, l]));
  const links = Object.fromEntries(
    Object.entries(DAILY_LESSON).flatMap(([challenge, id]) => {
      const l = lessons.get(id);
      return l ? [[challenge, { href: l.href, label: `Lesson ${l.id}: ${l.title}` }]] : [];
    }),
  );
  return <DailyChallengeView links={links} shape={courseShape()} />;
}
