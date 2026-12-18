import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageShell } from "@/components/portfolio/PageShell";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { Ticker } from "@/components/portfolio/Ticker";
import { productProjects, type ProductProject } from "@/data/product-design";
import { isPlaceholder } from "@/data/profile";

const TITLE = "Product Design — Packaging — 0piumvisuals";
const DESCRIPTION =
  "Packaging and product design by Nairobi-based studio 0piumvisuals, including the Sanura Beauty hand cream tube, taken from first sketch to production.";

export const Route = createFileRoute("/product-design")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/product-design/sanura/main-display.webp" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductDesignPage,
});

/** "[Some text]" -> "Some text", for showing an empty slot's own description inside its dashed box. */
const unbracket = (value: string) => value.trim().replace(/^\[/, "").replace(/\]$/, "");

/** A dashed box that marks something still to be added. */
function EmptySlot({ title, note, className = "" }: { title: string; note: string; className?: string }) {
  return (
    <div
      className={`flex flex-col justify-center gap-3 border-2 border-dashed border-ink-black bg-brutalist-pink p-6 text-ink-black ${className}`}
    >
      <p className="text-xs font-black">TO COME</p>
      <p className="text-xl font-black leading-none sm:text-2xl">{unbracket(title)}</p>
      <p className="max-w-xs text-sm font-bold normal-case leading-snug">{unbracket(note)}</p>
    </div>
  );
}

function ProjectSection({ project, index }: { project: ProductProject; index: number }) {
  const facts: [string, string][] = [
    ["CLIENT", project.client],
    ["YEAR", project.year],
    ["LOCATION", project.location],
    ["SCOPE", project.scope],
    ["FORMAT", project.format],
  ];
  const story: [string, string][] = [
    ["BRIEF", project.brief],
    ["APPROACH", project.approach],
    ["OUTCOME", project.outcome],
  ];

  return (
    <article id={project.slug} aria-labelledby={`${project.slug}-title`} className="scroll-mt-24">
      <header className="border-b-2 border-ink-black px-4 py-8 sm:px-8 md:px-12 md:py-12">
        <p className="text-xs font-black text-ink-black">
          {String(index + 1).padStart(2, "0")} • {project.product}
        </p>
        <h2 id={`${project.slug}-title`} className="mt-2 text-6xl font-black leading-[0.85] sm:text-8xl">
          {project.brand}
        </h2>
        <p className="mt-6 max-w-3xl text-base font-bold normal-case leading-relaxed sm:text-lg">{project.summary}</p>
      </header>

      <figure className="border-b-2 border-ink-black bg-ink-black px-4 py-8 sm:px-8 md:px-12 md:py-12">
        <img
          src={project.cover.src}
          alt={project.cover.alt}
          width={1600}
          height={2000}
          decoding="async"
          className="mx-auto aspect-[4/5] w-full max-w-2xl object-cover"
        />
      </figure>

      <dl className="grid grid-cols-2 border-b-2 border-ink-black md:grid-cols-5">
        {facts.map(([label, value]) => (
          <div key={label} className="border-b-2 border-r-2 border-ink-black p-4 last:border-r-0 md:border-b-0 sm:p-6">
            <dt className="text-xs font-black text-ink-black">{label}</dt>
            <dd className="mt-1 text-sm font-black leading-tight sm:text-base">{value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby={`${project.slug}-photos`} className="border-b-2 border-ink-black">
        <div className="flex items-end justify-between gap-4 border-b-2 border-ink-black px-4 py-5 sm:px-8 md:px-12">
          <h3 id={`${project.slug}-photos`} className="text-sm font-black text-ink-black">
            AFTER PRODUCTION — IN PEOPLE&apos;S HANDS
          </h3>
          <span className="text-sm font-black">0{project.photos.length}</span>
        </div>
        <ul className="grid grid-cols-2 gap-0.5 bg-ink-black md:grid-cols-3">
          {project.photos.map((photo) => (
            <li key={photo.src} className="bg-brutalist-pink p-3 sm:p-4">
              <div className="case-card-image aspect-[2/3] overflow-hidden border-2 border-ink-black bg-ink-black">
                <img loading="lazy" decoding="async" src={photo.src} alt={photo.alt} width={800} height={1200} className="h-full w-full object-cover" />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby={`${project.slug}-artwork`} className="border-b-2 border-ink-black">
        <div className="border-b-2 border-ink-black px-4 py-5 sm:px-8 md:px-12">
          <h3 id={`${project.slug}-artwork`} className="text-sm font-black text-ink-black">
            THE DIGITAL ARTWORK
          </h3>
        </div>
        <ul className="grid gap-0.5 bg-ink-black md:grid-cols-3">
          {project.artwork.map((art) => (
            <li key={art.src} className="flex flex-col bg-brutalist-pink p-4 sm:p-6">
              <div className="aspect-[1040/1654] overflow-hidden border-2 border-ink-black bg-off-white">
                <img loading="lazy" decoding="async" src={art.src} alt={art.alt} width={1040} height={1654} className="h-full w-full object-contain" />
              </div>
              {art.caption && <p className="mt-4 text-xs font-black text-ink-black">{art.caption}</p>}
            </li>
          ))}
          {project.fileSlots.map((slot) => (
            <li key={slot.title} className="flex bg-brutalist-pink p-4 sm:p-6">
              <EmptySlot title={slot.title} note={slot.note} className="min-h-64 w-full" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby={`${project.slug}-story`} className="border-b-2 border-ink-black">
        <div className="border-b-2 border-ink-black px-4 py-5 sm:px-8 md:px-12">
          <h3 id={`${project.slug}-story`} className="text-sm font-black text-ink-black">
            CASE STUDY
          </h3>
        </div>
        <div className="grid md:grid-cols-3">
          {story.map(([label, text]) => (
            <div key={label} className="border-b-2 border-ink-black p-4 last:border-b-0 sm:p-6 md:border-b-0 md:border-r-2 md:last:border-r-0">
              <p className="text-xs font-black text-ink-black">{label}</p>
              {isPlaceholder(text) ? (
                <EmptySlot title={label} note={text} className="mt-3 min-h-40" />
              ) : (
                <p className="mt-3 text-sm font-bold normal-case leading-relaxed sm:text-base">{text}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

function ProductDesignPage() {
  return (
    <PageShell>
      <main>
        <header className="border-b-2 border-ink-black px-4 py-10 sm:px-8 md:px-12 md:py-16">
          <p className="mb-5 text-sm font-black text-ink-black">PRODUCT DESIGN</p>
          <h1 className="max-w-6xl text-5xl font-black leading-[0.88] sm:text-7xl md:text-8xl">PACKAGING THAT MAKES IT OFF THE SCREEN.</h1>
          <p className="mt-8 max-w-2xl text-base font-bold normal-case leading-relaxed sm:text-lg">
            Packaging designed for the shelf and the hand, with print-ready files that hold up at the factory.
          </p>
        </header>

        {productProjects.map((project, index) => (
          <ProjectSection key={project.slug} project={project} index={index} />
        ))}

        <section className="flex flex-col justify-between gap-8 border-b-2 border-ink-black bg-ink-black p-6 text-off-white md:flex-row md:items-end md:p-12">
          <div>
            <p className="text-xs font-black text-brutalist-pink">NEXT PRODUCT</p>
            <h2 className="mt-3 text-4xl font-black leading-[0.9] lg:text-5xl">GOT A PRODUCT THAT NEEDS PACKAGING?</h2>
            <p className="mt-5 max-w-md text-sm font-bold normal-case leading-snug opacity-90">
              Labels, tubes, boxes and bags, from the first idea to files your printer can run.
            </p>
          </div>
          <a
            href="/contact?type=brand"
            className="inline-flex shrink-0 items-center justify-center gap-2 border-2 border-brutalist-pink bg-brutalist-pink px-6 py-4 text-sm font-black text-ink-black transition-colors hover:border-off-white hover:bg-off-white"
          >
            START A PROJECT <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </section>

        <Ticker text="PACKAGING • LABELS • TUBES • PRINT-READY FILES" label="Product design" />
      </main>
      <SiteFooter />
    </PageShell>
  );
}
