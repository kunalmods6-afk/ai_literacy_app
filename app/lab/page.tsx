import type { Metadata } from "next";
import Link from "next/link";
import LabCount from "@/components/lab/LabCount";
import { PREVIEWS } from "@/components/lab/previews";
import { LABS } from "@/core/lab/labs";

// The AI Lab: four small, real AIs to train. Each shows a different way machines learn.

export const metadata: Metadata = {
  title: "AI Lab · Alzara",
  description: "Four small, real AIs you can train yourself, right in your browser.",
};

export default function LabPage() {
  return (
    <div>
      <h1 className="text-4xl sm:text-5xl">AI Lab</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">Four small AIs you can train yourself. They&apos;re real, and each one learns in a different way.</p>
      <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {LABS.map((lab) => {
          const Preview = PREVIEWS[lab.id];
          return (
            <li key={lab.id} data-unit={lab.unit} className="flex">
              <Link href={`/lab/${lab.id}`} className="card-link flex w-full flex-col overflow-hidden rounded-3xl bg-surface">
                <span className="unit-panel grid h-64 grid-cols-1 place-items-center overflow-hidden px-6" aria-hidden>
                  <span className="block w-full">
                    <Preview />
                  </span>
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="text-2xl font-semibold tracking-tight">{lab.title}</span>
                  <span className="mt-1.5 text-muted">{lab.blurb}</span>
                  <span className="mt-auto flex justify-between gap-3 pt-4 text-sm text-muted">
                    <span>{lab.way}</span>
                    <LabCount lab={lab.id} of={lab.challenges.length} />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-sm text-muted">Everything runs on this computer. Your drawings and mazes are never sent anywhere, and they&apos;re gone when you close the page.</p>
    </div>
  );
}
