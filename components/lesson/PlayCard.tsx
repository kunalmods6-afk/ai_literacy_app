// The card on a lesson's finish screen that leads to a game or lab about the same idea. Hidden on the
// one-hour tour, which already has a next stop.

import Link from "next/link";
import ModuleArt from "@/components/art/ModuleArt";
import { useTour } from "@/components/tour/useTour";
import type { PlayCard as Card } from "@/core/course/playNext";

export default function PlayCard({ card }: { card: Card }) {
  const tour = useTour();
  if (tour) return null;
  const lab = card.type === "lab";
  return (
    <Link href={card.href} data-unit={card.unit} className="card-link flex items-center gap-4 rounded-3xl bg-surface p-4 sm:gap-5 sm:p-5">
      <span className="unit-panel grid h-16 w-16 shrink-0 place-items-center rounded-2xl sm:h-20 sm:w-20">
        <ModuleArt name={card.art} className="h-10 w-10 sm:h-12 sm:w-12" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm text-muted">{lab ? "Try this idea in the AI Lab" : "Play a game about this"}</span>
        <span className="mt-0.5 block text-lg leading-snug font-semibold tracking-[-0.01em]">{card.title}</span>
        <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">{card.blurb}</span>
      </span>
      <span className="btn-secondary hidden shrink-0 px-5 py-2.5 text-[0.9375rem] sm:block" aria-hidden>
        {lab ? "Open" : "Play"}
      </span>
    </Link>
  );
}
