// The heading at the top of a page: an optional line saying where you are, the title, a sentence,
// and anything extra (progress, buttons), with a drawing, all on one pale panel in the unit's color.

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
    <header data-unit={unit} className="page-banner unit-panel grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 rounded-3xl px-6 py-7 sm:grid-rows-[auto_1fr] sm:gap-x-12 sm:px-10 sm:py-9">
      <div className="min-w-0">
        {above && <div className="mb-3 text-muted">{above}</div>}
        <h1 id={titleId} className="max-w-2xl text-4xl sm:text-5xl">
          {title}
        </h1>
      </div>
      <ModuleArt name={art} className="no-print h-16 w-16 sm:row-span-2 sm:h-32 sm:w-32 sm:self-center lg:mr-6" />
      <div className="col-span-2 sm:col-span-1">
        {lead && <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{lead}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </header>
  );
}
