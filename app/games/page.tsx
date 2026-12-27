import type { Metadata } from "next";
import { Suspense } from "react";
import GamesView from "@/components/games/GamesView";
import { gameCards } from "@/core/games/catalog";

export const metadata: Metadata = {
  title: "Games · Alzara",
  description: "100 short games about AI in real life.",
};

export default function GamesPage() {
  // Suspense because the chosen place comes from the address, which only the browser knows.
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <GamesView games={gameCards()} />
    </Suspense>
  );
}
