import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { CaseCard } from "@/components/portfolio/CaseCard";
import { CaseGridFiller } from "@/components/portfolio/CaseGridFiller";
import { PageShell } from "@/components/portfolio/PageShell";
import { SectionNav } from "@/components/portfolio/SectionNav";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { Ticker } from "@/components/portfolio/Ticker";
import { profile } from "@/data/profile";
import { logos } from "@/data/logos";
import { productProjects, type ProductImage } from "@/data/product-design";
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
  brand: "/work/maskani/showcase-01.webp",
  album: "/albumdirection1.webp",
};

/** The two newest brand identities, shown on the first screen. */
const heroWork = ["maskani", "kaaskazini"].flatMap((slug) => featuredProjects.filter((item) => item.slug === slug));

/** Pieces not already shown as a case study above, so the home page doesn't repeat itself. */
const moreWork = projects.filter((item) => !item.caseStudy && !item.relatedCase);

function HomePage() {
  return (
    <PageShell>
      <main>
        {/* Hero: who, what, the best work on the first screen, and the two paths in. */}
        <section
          className="flex flex-col gap-6 border-b-2 border-ink-black px-4 pb-10 pt-8 sm:px-8 md:grid md:grid-cols-[1.15fr_1fr] md:gap-10 md:px-12 md:pb-16 md:pt-14"
          aria-labelledby="hero-title"
        >
          {/* On phones the work sits between the headline and the intro, so it shows on the first screen. */}
          <div className="contents md:flex md:flex-col">
            <p className="order-1 text-sm font-black text-ink-black md:mb-6">
              {profile.studio} — {profile.location} / REMOTE
            </p>
            <h1 id="hero-title" className="order-2 text-5xl font-black leading-[0.88] sm:text-6xl xl:text-7xl">
              IDENTITIES FOR MUSIC, EVENTS &amp; THE BRANDS AROUND THEM.
            </h1>
            <p className="order-4 max-w-xl text-base font-bold normal-case md:mt-8 leading-relaxed sm:text-lg">
              I&apos;m Yuar Ayul Kurosaki, a brand and visual identity designer. Four years in graphic design, the last two focused on identity,
              for clients in Kenya, the UK and the US. Opium Visuals is my studio.
            </p>
            <div className="order-5 flex flex-col gap-3 sm:flex-row md:mt-auto md:pt-8">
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
          <ul className="order-3 grid grid-cols-2 gap-3 self-start sm:gap-4 md:order-none" aria-label="Latest case studies">
            {heroWork.map((item) => (
              <li key={item.slug}>
                <Link to="/work/$slug" params={{ slug: item.slug }} className="group block">
                  <div className="aspect-[4/5] overflow-hidden border-2 border-ink-black bg-ink-black">
                    <img
                      src={item.image}
                      alt={`${item.name}: ${item.title.toLowerCase()}`}
                      fetchPriority="high"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-xs font-black text-ink-black">{item.title}</p>
                  <p className="mt-1 text-lg font-black leading-none group-hover:underline sm:text-xl">{item.name} →</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Logos straight under the hero, so clients see the marks as soon as the site opens. */}
        <section aria-labelledby="home-logos-title" className="border-b-2 border-ink-black">
          <div className="flex items-end justify-between gap-4 border-b-2 border-ink-black px-4 py-5 sm:px-8 md:px-12">
            <h2 id="home-logos-title" className="text-sm font-black text-ink-black">
              LOGOS — MARKS I&apos;VE DRAWN
            </h2>
            <Link to="/logos" className="shrink-0 text-sm font-black underline underline-offset-4 transition-colors hover:text-ink-black">
              SEE ALL LOGOS →
            </Link>
          </div>
          <ul
            className="flex snap-x snap-mandatory gap-0.5 overflow-x-auto bg-ink-black md:grid md:grid-cols-7 md:overflow-visible"
            aria-label="Logos"
          >
            {logos.map((logo) => (
              <li key={logo.image} className="w-40 shrink-0 snap-start bg-brutalist-pink p-3 sm:w-48 md:w-auto">
                <Link to="/logos" className="group block">
                  <div className="aspect-square overflow-hidden border-2 border-ink-black bg-ink-black">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={logo.image}
                      alt={logo.alt}
                      width={1200}
                      height={1500}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 text-[0.65rem] font-black text-ink-black">{logo.kind}</p>
                  <p className="mt-0.5 text-sm font-black leading-tight group-hover:underline">{logo.brand}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Product design: the Sanura tube, from digital artwork to the finished product. */}
        {productProjects[0] && (
          <section aria-labelledby="home-product-title" className="border-b-2 border-ink-black">
            <div className="flex items-end justify-between gap-4 border-b-2 border-ink-black px-4 py-5 sm:px-8 md:px-12">
              <h2 id="home-product-title" className="text-sm font-black text-ink-black">
                PRODUCT DESIGN — {productProjects[0].brand} {productProjects[0].product}
              </h2>
              <Link to="/product-design" className="shrink-0 text-sm font-black underline underline-offset-4 transition-colors hover:text-ink-black">
                SEE PRODUCT DESIGN →
              </Link>
            </div>
            <Link to="/product-design" className="group grid grid-cols-3 gap-0.5 bg-ink-black md:grid-cols-5">
              {[productProjects[0].cover, productProjects[0].photos[4], productProjects[0].photos[3]]
                .filter((image): image is ProductImage => Boolean(image))
                .map((image) => (
                  <div key={image.src} className="bg-brutalist-pink p-3">
                    <div className="aspect-[4/5] overflow-hidden border-2 border-ink-black bg-off-white">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={image.src}
                        alt={image.alt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                ))}
              <div className="hidden flex-col justify-end gap-4 bg-ink-black p-6 text-off-white md:col-span-2 md:flex lg:p-10">
                <p className="text-xs font-black text-brutalist-pink">FROM SCREEN TO SHELF</p>
                <p className="text-3xl font-black leading-[0.9] lg:text-4xl">PACKAGING ARTWORK, TAKEN ALL THE WAY TO PRODUCTION.</p>
                <span className="text-sm font-black underline underline-offset-4 group-hover:text-brutalist-pink">SEE THE TUBE →</span>
              </div>
            </Link>
          </section>
        )}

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
                <p className="mt-5 text-sm font-bold normal-case leading-snug">{section.description}</p>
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((item) => (
              <CaseCard key={item.id} item={item} />
            ))}
            <CaseGridFiller count={featuredProjects.length} />
          </div>
        </section>

        <section id="work" className="flex scroll-mt-24 flex-col" aria-labelledby="more-work-title">
          <div className="flex items-end justify-between border-b-2 border-ink-black px-4 py-6 sm:px-8 md:px-12 md:py-10">
            <h2 id="more-work-title" className="text-4xl font-black sm:text-6xl">MORE WORK</h2>
            <span className="text-sm font-black">POSTERS &amp; COVERS</span>
          </div>
          <SectionNav />
          <ul className="grid grid-cols-2 gap-3 border-b-2 border-ink-black p-4 sm:gap-4 sm:p-8 md:grid-cols-3 md:p-12 lg:grid-cols-4">
            {moreWork.map((item) => (
              <li key={item.id}>
                <figure>
                  <div className="aspect-[4/5] overflow-hidden border-2 border-ink-black bg-off-white">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={item.image}
                      alt={`${item.name}: ${item.title.toLowerCase()}${item.client ? ` for ${item.client}` : ""}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="text-xs font-black text-ink-black">{item.title}</p>
                    <p className="mt-1 text-base font-black leading-tight sm:text-lg">{item.name}</p>
                    {(item.client || item.year) && (
                      <p className="mt-1 text-xs font-bold opacity-80">{[item.client, item.year].filter(Boolean).join(" / ")}</p>
                    )}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
        <Ticker text="AVAILABLE FOR PROJECTS • OPEN TO REMOTE ROLES • NAIROBI TO EVERYWHERE" label="Availability" />
      </main>
      <SiteFooter />
    </PageShell>
  );
}
