import { Link } from "@tanstack/react-router";

import type { ProjectItem } from "@/data/projects";

/** Compact card used in the featured grid on the home and resume pages. */
export function CaseCard({ item }: { item: ProjectItem }) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: item.slug }}
      className="case-card group flex flex-col border-b-2 border-ink-black p-4 transition-colors duration-500 hover:bg-ink-black focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-off-white sm:p-6 md:odd:border-r-2"
    >
      <div className="case-card-image aspect-[4/5] overflow-hidden border-2 border-ink-black bg-off-white">
        <img loading="lazy" decoding="async" src={item.image} alt={`${item.name}: ${item.title.toLowerCase()}`} className="h-full w-full object-cover" />
      </div>
      <div className="mt-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-black text-ink-black transition-colors group-hover:text-brutalist-pink">{item.title}</p>
          <h3 className="mt-1 text-2xl font-black leading-none sm:text-3xl">{item.name}</h3>
          {item.caseStudy && <p className="mt-3 max-w-md text-sm font-bold leading-snug opacity-90">{item.caseStudy.summary}</p>}
        </div>
        <span className="shrink-0 text-sm font-black underline underline-offset-4">VIEW →</span>
      </div>
    </Link>
  );
}
