import { Link } from "@tanstack/react-router";

import type { ProjectItem } from "@/data/projects";

/** Right-hand borders for a card in a two-column grid, or in one that grows to three columns from lg up. */
const columnBorders = {
  2: "md:odd:border-r-2",
  3: "md:max-lg:odd:border-r-2 lg:[&:not(:nth-child(3n))]:border-r-2",
} as const;

/** Compact card used in the case study grids on the home, resume and case study pages. */
export function CaseCard({ item, columns = 3 }: { item: ProjectItem; columns?: 2 | 3 }) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: item.slug }}
      className={`case-card group flex flex-col border-b-2 border-ink-black p-4 transition-colors duration-500 hover:bg-ink-black focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-off-white sm:p-6 ${columnBorders[columns]}`}
    >
      <div className="case-card-image aspect-[4/5] overflow-hidden border-2 border-ink-black bg-off-white">
        <img loading="lazy" decoding="async" src={item.cardImage ?? item.image} alt={`${item.name}: ${item.title.toLowerCase()}`} className="h-full w-full object-cover" />
      </div>
      <div className="mt-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-black text-ink-black transition-colors group-hover:text-brutalist-pink">{item.title}</p>
          <h3 className="mt-1 text-2xl font-black leading-none sm:text-3xl">{item.name}</h3>
          {item.caseStudy && <p className="mt-3 max-w-md text-sm font-bold normal-case leading-snug opacity-90">{item.caseStudy.summary}</p>}
        </div>
        <span className="shrink-0 text-sm font-black underline underline-offset-4">VIEW →</span>
      </div>
    </Link>
  );
}
