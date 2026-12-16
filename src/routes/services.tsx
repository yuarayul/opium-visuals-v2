import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageShell } from "@/components/portfolio/PageShell";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { Ticker } from "@/components/portfolio/Ticker";
import { projects } from "@/data/projects";
import { sections } from "@/data/sections";

const TITLE = "Services — Event, Brand & Album Identity — 0piumvisuals";
const DESCRIPTION =
  "Event identities for organisers, brand identities for brands and album direction for artists, from Nairobi-based studio 0piumvisuals.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const steps: [string, string, string][] = [
  ["01", "BRIEF", "A short call or message thread about what you're making, who it's for, where it needs to live and when."],
  ["02", "DIRECTION", "A visual direction to react to before anything is final, so we agree on the feel early."],
  ["03", "DESIGN", "The full set of pieces, refined together, with rounds of feedback built in."],
  ["04", "DELIVERY", "Print-ready and social-ready files, organised and named, plus motion where the project needs it."],
];

function ServicesPage() {
  return (
    <PageShell>
      <main>
        <header className="border-b-2 border-ink-black px-4 py-10 sm:px-8 md:px-12 md:py-16">
          <p className="mb-5 text-sm font-black text-ink-black">SERVICES</p>
          <h1 className="max-w-6xl text-5xl font-black leading-[0.88] sm:text-7xl md:text-8xl">ONE STUDIO FOR THE NIGHT, THE BRAND AND THE RECORD.</h1>
          <p className="mt-8 max-w-2xl text-base font-bold normal-case leading-relaxed sm:text-lg">
            Pick what fits. Every project is quoted for what you actually need, and we work remotely with clients well beyond Nairobi.
          </p>
        </header>

        {sections.map((section, index) => {
          const examples = projects.filter((item) => item.section === section.key && item.caseStudy);
          return (
            <section key={section.key} className="grid border-b-2 border-ink-black md:grid-cols-[0.25fr_1.2fr_1fr]" aria-labelledby={`service-${section.key}`}>
              <p className="p-6 text-sm font-black md:p-10">0{index + 1}</p>
              <div className="px-6 pb-6 md:border-r-2 md:p-10">
                <p className="text-xs font-black text-ink-black">FOR {section.audience}</p>
                <h2 id={`service-${section.key}`} className="mt-2 text-4xl font-black leading-none sm:text-5xl">
                  {section.title}
                </h2>
                <p className="mt-5 max-w-xl text-base font-bold normal-case leading-relaxed">{section.description}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`/contact?type=${section.contactType}`}
                    className="inline-flex items-center justify-center gap-2 border-2 border-ink-black bg-ink-black px-5 py-3 text-sm font-black text-brutalist-pink transition-colors hover:bg-off-white hover:text-ink-black"
                  >
                    {section.ctaLabel} <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <Link to={section.path} className="inline-flex items-center justify-center border-2 border-ink-black px-5 py-3 text-sm font-black transition-colors hover:bg-ink-black hover:text-brutalist-pink">
                    SEE THE WORK
                  </Link>
                </div>
                {examples.length > 0 && (
                  <p className="mt-6 text-xs font-black opacity-80">
                    SEE:{" "}
                    {examples.map((item, i) => (
                      <span key={item.slug}>
                        {i > 0 && ", "}
                        <Link to="/work/$slug" params={{ slug: item.slug }} className="underline underline-offset-4 hover:text-ink-black">
                          {item.name}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
              </div>
              <div className="border-t-2 border-ink-black p-6 md:border-t-0 md:p-10">
                <h3 className="text-xs font-black text-ink-black">WHAT&apos;S INCLUDED</h3>
                <ul className="mt-4 space-y-3">
                  {section.includes.map((entry) => (
                    <li key={entry} className="border-b-2 border-ink-black pb-3 text-sm font-black sm:text-base">
                      {entry}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}

        <section aria-labelledby="process-title">
          <h2 id="process-title" className="border-b-2 border-ink-black p-6 text-4xl font-black sm:text-6xl md:p-12">
            HOW IT WORKS
          </h2>
          <div className="grid border-b-2 border-ink-black sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([number, title, description]) => (
              <div key={number} className="border-b-2 border-ink-black p-6 last:border-b-0 sm:odd:border-r-2 lg:border-b-0 lg:border-r-2 lg:last:border-r-0 md:p-10">
                <p className="text-sm font-black text-ink-black">{number}</p>
                <h3 className="mt-3 text-2xl font-black sm:text-3xl">{title}</h3>
                <p className="mt-4 text-sm font-bold normal-case leading-relaxed sm:text-base">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex min-h-[36vh] flex-col items-start justify-between gap-10 p-6 md:flex-row md:items-end md:p-12">
          <h2 className="max-w-4xl text-5xl font-black leading-[0.9] sm:text-7xl">NOT SURE WHICH ONE?</h2>
          <Link to="/contact" className="border-b-2 border-ink-black py-2 text-xl font-black transition-colors hover:text-ink-black">
            TELL ME ABOUT IT →
          </Link>
        </section>
        <Ticker text="EVENT IDENTITY • BRAND IDENTITY • ALBUM DIRECTION • MOTION FOR SOCIAL" label="Services" />
      </main>
      <SiteFooter />
    </PageShell>
  );
}
