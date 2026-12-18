import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageShell } from "@/components/portfolio/PageShell";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { Ticker } from "@/components/portfolio/Ticker";
import { logos } from "@/data/logos";

const TITLE = "Logos — Logomarks, Wordmarks & Monograms — 0piumvisuals";
const DESCRIPTION =
  "Logomarks, wordmarks, monograms and lockups for music nights, fashion labels and live-music collectives, by Nairobi-based studio 0piumvisuals.";

export const Route = createFileRoute("/logos")({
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
  component: LogosPage,
});

/** Empty cells left in the last row: two columns from md up, three from lg up. */
const leftOverTwo = logos.length % 2 === 0 ? 0 : 1;
const leftOverThree = logos.length % 3 === 0 ? 0 : 3 - (logos.length % 3);
const ctaSpan = `${leftOverTwo ? "md:col-span-1" : "md:col-span-2"} ${
  leftOverThree === 2 ? "lg:col-span-2" : leftOverThree === 1 ? "lg:col-span-1" : "lg:col-span-3"
}`;

function LogosPage() {
  return (
    <PageShell>
      <main>
        <header className="border-b-2 border-ink-black px-4 py-10 sm:px-8 md:px-12 md:py-16">
          <p className="mb-5 text-sm font-black text-ink-black">LOGOS</p>
          <h1 className="max-w-6xl text-5xl font-black leading-[0.88] sm:text-7xl md:text-8xl">MARKS MADE TO STAND ON THEIR OWN.</h1>
          <p className="mt-8 max-w-2xl text-base font-bold normal-case leading-relaxed sm:text-lg">
            Logomarks, wordmarks, monograms and lockups, each drawn to hold up at the size of a profile picture and on a
            poster wall. Every mark is shown on its own brand colour.
          </p>
        </header>

        <section aria-label="Logos" className="grid gap-0.5 border-b-2 border-ink-black bg-ink-black md:grid-cols-2 lg:grid-cols-3">
          {logos.map((logo) => (
            <figure key={logo.image} className="group flex flex-col bg-brutalist-pink p-4 sm:p-6">
              <div className="case-card-image aspect-[4/5] overflow-hidden border-2 border-ink-black bg-ink-black">
                <img loading="lazy" decoding="async" src={logo.image} alt={logo.alt} width={1200} height={1500} className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-black text-ink-black">
                    {logo.kind}
                    {logo.year ? ` • ${logo.year}` : ""}
                  </p>
                  <h2 className="mt-1 text-2xl font-black leading-none sm:text-3xl">{logo.brand}</h2>
                </div>
                {logo.caseSlug && (
                  <Link
                    to="/work/$slug"
                    params={{ slug: logo.caseSlug }}
                    className="shrink-0 text-sm font-black underline underline-offset-4 transition-colors hover:text-ink-black"
                  >
                    CASE STUDY →
                  </Link>
                )}
              </figcaption>
            </figure>
          ))}

          <div className={`flex flex-col justify-between gap-8 bg-ink-black p-6 text-off-white md:p-12 ${ctaSpan}`}>
            <p className="text-xs font-black text-brutalist-pink">NEXT MARK</p>
            <div>
              <h2 className="text-4xl font-black leading-[0.9] lg:text-5xl">YOUR LOGO COULD BE NEXT.</h2>
              <p className="mt-5 max-w-sm text-sm font-bold normal-case leading-snug opacity-90">
                A primary logo, a secondary lockup and a submark, built to work everywhere your brand shows up.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/contact?type=brand"
                className="inline-flex items-center justify-center gap-2 border-2 border-brutalist-pink bg-brutalist-pink px-6 py-4 text-sm font-black text-ink-black transition-colors hover:border-off-white hover:bg-off-white"
              >
                START A LOGO <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <Ticker text="LOGOMARKS • WORDMARKS • MONOGRAMS • LOCKUPS" label="Logos" />
      </main>
      <SiteFooter />
    </PageShell>
  );
}
