import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { CaseCard } from "@/components/portfolio/CaseCard";
import { CaseGridFiller } from "@/components/portfolio/CaseGridFiller";
import { PageShell } from "@/components/portfolio/PageShell";
import { Project } from "@/components/portfolio/Project";
import { SectionNav } from "@/components/portfolio/SectionNav";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { Ticker } from "@/components/portfolio/Ticker";
import { profile } from "@/data/profile";
import { featuredProjects, projects } from "@/data/projects";
import { sections, type SectionKey } from "@/data/sections";

const SITE_TITLE = "0piumvisuals — Brand, Event & Album Identity Design";
const SITE_DESCRIPTION =
  "Brand, event and album identities by Nairobi-based designer Yuar Ayul Kurosaki and studio 0piumvisuals. Open to remote roles and new projects.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const audienceImages: Record<SectionKey, string> = {
  event: "/eventidentity2.webp",
  brand: "/brandidentity1.webp",
  album: "/albumdirection1.webp",
};

function HomePage() {
  return (
    <PageShell>
      <main>
        {/* Hero: who, what, and the two paths in. */}
        <section className="border-b-2 border-ink-black px-4 pb-12 pt-10 sm:px-8 md:px-12 md:pb-20 md:pt-16" aria-labelledby="hero-title">
          <p className="mb-6 text-sm font-black text-ink-black">
            {profile.studio} — {profile.location} / REMOTE
          </p>
          <h1 id="hero-title" className="max-w-6xl text-5xl font-black leading-[0.88] sm:text-7xl md:text-8xl lg:text-9xl">
            IDENTITIES FOR MUSIC, EVENTS &amp; THE BRANDS AROUND THEM.
          </h1>
          <div className="mt-10 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
            <p className="max-w-2xl text-base font-bold leading-relaxed sm:text-lg">
              I&apos;M {profile.name}, A BRAND AND VISUAL IDENTITY DESIGNER. FOUR YEARS IN GRAPHIC DESIGN, THE LAST TWO FOCUSED ON IDENTITY,
              FOR CLIENTS IN KENYA AND THE UK. OPIUM VISUALS IS MY STUDIO.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 border-2 border-ink-black bg-ink-black px-6 py-4 text-sm font-black text-brutalist-pink transition-colors hover:bg-off-white hover:text-ink-black"
              >
                START A PROJECT <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center justify-center gap-2 border-2 border-ink-black px-6 py-4 text-sm font-black transition-colors hover:bg-ink-black hover:text-brutalist-pink"
              >
                HIRING? SEE MY RESUME <ArrowDownRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* One door per audience. */}
        <section aria-labelledby="paths-title">
          <h2 id="paths-title" className="border-b-2 border-ink-black px-4 py-5 text-sm font-black text-ink-black sm:px-8 md:px-12">
            WHAT ARE YOU WORKING ON?
          </h2>
          <div className="grid border-b-2 border-ink-black md:grid-cols-3">
            {sections.map((section) => (
              <Link
                key={section.key}
                to={section.path}
                className="case-card group flex flex-col border-b-2 border-ink-black p-4 transition-colors duration-500 last:border-b-0 hover:bg-ink-black sm:p-6 md:border-b-0 md:border-r-2 md:last:border-r-0"
              >
                <p className="text-xs font-black text-ink-black transition-colors group-hover:text-brutalist-pink">FOR {section.audience}</p>
                <h3 className="mt-2 text-3xl font-black leading-none sm:text-4xl">{section.title}</h3>
                <div className="case-card-image mt-5 aspect-[4/3] overflow-hidden border-2 border-ink-black bg-off-white">
                  <img loading="lazy" decoding="async" src={audienceImages[section.key]} alt="" className="h-full w-full object-cover" />
                </div>
                <p className="mt-5 text-sm font-bold leading-snug">{section.description}</p>
                <span className="mt-5 text-sm font-black underline underline-offset-4">SEE THE WORK →</span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="featured-title">
          <div className="flex items-end justify-between border-b-2 border-ink-black px-4 py-6 sm:px-8 md:px-12 md:py-10">
            <h2 id="featured-title" className="text-4xl font-black sm:text-6xl">CASE STUDIES</h2>
            <span className="text-sm font-black">0{featuredProjects.length}</span>
          </div>
          <div className="grid md:grid-cols-2">
            {featuredProjects.map((item) => (
              <CaseCard key={item.id} item={item} />
            ))}
            <CaseGridFiller count={featuredProjects.length} />
          </div>
        </section>

        <Ticker text="EVENT VISUALS DIRECTION • ALBUM VISUALS DIRECTION • BRAND IDENTITY DIRECTION" label="Creative disciplines" />

        <section id="work" className="flex scroll-mt-24 flex-col" aria-label="All work">
          <h2 className="border-b-2 border-ink-black px-4 py-6 text-4xl font-black sm:px-8 sm:text-6xl md:px-12 md:py-10">ALL WORK</h2>
          <SectionNav />
          {projects.map((item) => (
            <Project key={item.id} item={item} />
          ))}
        </section>
        <Ticker text="AVAILABLE FOR PROJECTS • OPEN TO REMOTE ROLES • NAIROBI TO EVERYWHERE" label="Availability" />
      </main>
      <SiteFooter />
    </PageShell>
  );
}
