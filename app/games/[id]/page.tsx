import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GameRunner from "@/components/games/GameRunner";
import { exhibitsFor } from "@/components/games/exhibits";
import { getLesson } from "@/core/course/catalog";
import { GAMES, getGame, nextGame } from "@/core/games/catalog";

// One game. Only this game's content, and the pictures for its own cases, are sent to the browser.

export function generateStaticParams() {
  return GAMES.map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: PageProps<"/games/[id]">): Promise<Metadata> {
  const game = getGame((await params).id);
  return game ? { title: `${game.title} · Alzara`, description: game.blurb } : { title: "Alzara" };
}

export default async function GamePage({ params }: PageProps<"/games/[id]">) {
  const game = getGame((await params).id);
  if (!game) notFound();
  const [m, l] = game.lesson.split(".").map(Number);
  const lesson = getLesson(m, l);
  return (
    // The key gives each game a fresh start when you go straight from one to the next.
    <GameRunner
      key={game.id}
      game={game}
      next={nextGame(game.id)}
      lesson={{ href: `/course/${m}/${l}`, label: `Lesson ${game.lesson}: ${lesson?.title ?? ""}` }}
      exhibits={game.kind === "case" ? exhibitsFor(game) : undefined}
    />
  );
}
