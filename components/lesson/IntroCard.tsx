// The opening card of a check, quiz or practice round: the module's drawing on its unit color,
// then what's coming and the start button.

import ModuleArt, { type ArtName } from "@/components/art/ModuleArt";

export default function IntroCard({ art, title, children }: { art: ArtName; title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-surface">
      <div className="unit-panel flex justify-center py-10">
        <ModuleArt name={art} className="h-28 w-28" />
      </div>
      <div className="space-y-5 p-6 sm:p-9">
        <h1 className="text-3xl sm:text-4xl">{title}</h1>
        {children}
      </div>
    </div>
  );
}
