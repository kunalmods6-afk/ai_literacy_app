// The heading at the top of a page: an optional line saying where you are, the title, a sentence,
// and anything extra (progress, buttons). The drawing sits on a pale tile of its unit's color.

import ModuleArt, { type ArtName } from "@/components/art/ModuleArt";

interface Props {
  unit: number;
  art: ArtName;
  title: string;
  titleId?: string;
  above?: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}

export default function PageBanner({ unit, art, title, titleId, above, lead, children }: Props) {
  return (
    <header data-unit={unit} className="flex items-center justify-between gap-12">
      <div className="min-w-0 flex-1">
        {above && <div className="mb-3 text-muted">{above}</div>}
        <h1 id={titleId} className="max-w-2xl text-4xl sm:text-5xl">
          {title}
        </h1>
        {lead && <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{lead}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
      <span className="unit-panel no-print hidden h-52 w-64 shrink-0 place-items-center rounded-3xl md:grid">
        <ModuleArt name={art} className="h-28 w-28" />
      </span>
    </header>
  );
}
