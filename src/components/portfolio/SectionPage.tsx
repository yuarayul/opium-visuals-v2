import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageShell } from "@/components/portfolio/PageShell";
import { Project } from "@/components/portfolio/Project";
import { SectionNav } from "@/components/portfolio/SectionNav";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { Ticker } from "@/components/portfolio/Ticker";
import { projects } from "@/data/projects";
import type { Section } from "@/data/sections";

/** Shared layout for the brand, event, and album identities pages. */
export function SectionPage({ section }: { section: Section }) {
  // Case studies first, then supporting pieces.
  const items = projects
    .filter((item) => item.section === section.key)
    .sort((a, b) => Number(Boolean(b.caseStudy)) - Number(Boolean(a.caseStudy)));

  return (
    <PageShell>
      <main>
        <section className="grid border-b-2 border-ink-black md:grid-cols-[1.4fr_1fr]" aria-labelledby="section-title">
          <div className="border-b-2 border-ink-black px-4 py-12 sm:px-8 md:border-b-0 md:border-r-2 md:px-12 md:py-20">
            <p className="mb-5 text-sm font-black text-ink-black">{section.label}</p>
            <h1 id="section-title" className="max-w-5xl text-5xl font-black leading-[0.9] sm:text-7xl md:text-8xl">
              {section.title}
            </h1>
            <p className="mt-8 max-w-2xl text-base font-bold normal-case leading-relaxed sm:text-lg">{section.description}</p>
            <a
              href={`/contact?type=${section.contactType}`}
              className="mt-10 inline-flex items-center gap-2 border-2 border-ink-black bg-ink-black px-6 py-4 text-sm font-black text-brutalist-pink transition-colors hover:bg-off-white hover:text-ink-black"
            >
              {section.ctaLabel} <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="px-4 py-10 sm:px-8 md:px-12 md:py-20">
            <h2 className="text-sm font-black text-ink-black">WHAT&apos;S INCLUDED</h2>
            <ul className="mt-6 space-y-3">
              {section.includes.map((entry) => (
                <li key={entry} className="border-b-2 border-ink-black pb-3 text-base font-black sm:text-lg">
                  {entry}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs font-bold opacity-80">EVERY PROJECT IS SCOPED TO WHAT YOU NEED. ASK FOR A QUOTE.</p>
          </div>
        </section>

        <SectionNav current={section.key} />

        <section id="work" className="flex scroll-mt-24 flex-col" aria-label={section.title}>
          {items.length > 0 ? (
            items.map((item) => <Project key={item.id} item={item} />)
          ) : (
            <div className="flex min-h-[40vh] flex-col items-start justify-between gap-10 border-b-2 border-ink-black p-6 md:flex-row md:items-end md:p-12">
              <p className="max-w-3xl text-4xl font-black leading-[0.95] sm:text-6xl">NEW CASE STUDIES ARE ON THE WAY.</p>
              <Link to="/" hash="work" className="border-b-2 border-ink-black py-2 text-xl font-black transition-colors hover:text-ink-black">
                SEE ALL WORK
              </Link>
            </div>
          )}
        </section>

        <Ticker text={section.ticker} label={section.title} />
      </main>
      <SiteFooter />
    </PageShell>
  );
}
