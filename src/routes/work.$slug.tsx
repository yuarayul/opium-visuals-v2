import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";

import { CaseCard } from "@/components/portfolio/CaseCard";
import { PageShell } from "@/components/portfolio/PageShell";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { Txt } from "@/components/portfolio/Txt";
import { isPlaceholder } from "@/data/profile";
import { featuredProjects, getProject } from "@/data/projects";
import { getSection } from "@/data/sections";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project?.caseStudy) throw notFound();
    return { slug: project.slug };
  },
  head: ({ params }) => {
    const project = getProject(params.slug);
    const title = project ? `${project.name} — ${project.title} — 0piumvisuals` : "Case study — 0piumvisuals";
    const description = project?.caseStudy?.summary ?? "Case study by 0piumvisuals.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(project?.caseStudy
          ? [
              { property: "og:image", content: `https://opium-visuals-v2.vercel.app/og/${project.slug}.jpg` },
              { property: "og:image:width", content: "1200" },
              { property: "og:image:height", content: "630" },
              { name: "twitter:image", content: `https://opium-visuals-v2.vercel.app/og/${project.slug}.jpg` },
            ]
          : []),
      ],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { slug } = Route.useLoaderData();
  const project = getProject(slug);
  const study = project?.caseStudy;
  if (!project || !study) return null;

  const section = project.section ? getSection(project.section) : undefined;
  const others = featuredProjects.filter((item) => item.slug !== project.slug).slice(0, 2);

  const facts: [string, string][] = [
    ["CLIENT", project.client ?? "—"],
    ["YEAR", project.year ?? "—"],
    ["LOCATION", isPlaceholder(study.location) ? "—" : study.location],
    ["MY ROLE", study.role],
  ];

  // Brief, approach and outcome that are still [PLACEHOLDERS] are left off the page until they're written.
  const story = ([
    ["THE BRIEF", study.brief],
    ["THE APPROACH", study.approach],
    ["THE OUTCOME", study.outcome],
  ] as [string, string][]).filter(([, text]) => !isPlaceholder(text));

  return (
    <PageShell>
      <main>
        <header className="border-b-2 border-ink-black px-4 py-10 sm:px-8 md:px-12 md:py-16">
          <Link to={section?.path ?? "/"} className="inline-flex items-center gap-2 text-xs font-black text-ink-black hover:text-off-white">
            <ArrowLeft className="size-4" aria-hidden="true" /> {section ? section.title : "ALL WORK"}
          </Link>
          <p className="mt-8 text-sm font-black text-ink-black">{project.title}</p>
          <h1 className="mt-3 max-w-6xl text-6xl font-black leading-[0.85] sm:text-8xl md:text-9xl">{project.name}</h1>
          <p className="mt-8 max-w-3xl text-lg font-bold normal-case leading-relaxed sm:text-xl">
            <Txt>{study.summary}</Txt>
          </p>
        </header>

        <dl className="grid grid-cols-2 border-b-2 border-ink-black md:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label} className="border-b-2 border-r-2 border-ink-black p-4 even:border-r-0 sm:p-6 md:border-b-0 md:even:border-r-2 md:last:border-r-0">
              <dt className="text-xs font-black text-ink-black">{label}</dt>
              <dd className="mt-2 text-sm font-black sm:text-base">
                <Txt>{value}</Txt>
              </dd>
            </div>
          ))}
        </dl>

        <figure className="border-b-2 border-ink-black p-4 sm:p-8 md:p-12">
          <img src={project.image} alt={`${project.name}: ${project.title.toLowerCase()} overview`} className="mx-auto h-auto w-full max-w-5xl border-2 border-ink-black" />
        </figure>

        <section className={`grid border-b-2 border-ink-black ${story.length > 0 ? "md:grid-cols-[1fr_2fr]" : ""}`} aria-label="Project story">
          <div className={`p-6 md:p-12 ${story.length > 0 ? "border-b-2 border-ink-black md:border-b-0 md:border-r-2" : ""}`}>
            <h2 className="text-xs font-black text-ink-black">DELIVERABLES</h2>
            <ul className={`mt-5 ${story.length > 0 ? "space-y-3" : "grid gap-3 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3"}`}>
              {study.deliverables.map((entry) => (
                <li key={entry} className="border-b-2 border-ink-black pb-3 text-base font-black">
                  <Txt>{entry}</Txt>
                </li>
              ))}
            </ul>
          </div>
          {story.length > 0 && (
          <div className="divide-y-2 divide-ink-black">
            {story.map(([label, text]) => (
              <div key={label} className="p-6 md:p-12">
                <h2 className="text-xs font-black text-ink-black">{label}</h2>
                <p className="mt-4 max-w-3xl text-lg font-bold normal-case leading-relaxed sm:text-xl">
                  <Txt>{text}</Txt>
                </p>
              </div>
            ))}
          </div>
          )}
        </section>

        {study.gallery.length > 0 && (
          <section className="grid gap-4 border-b-2 border-ink-black p-4 sm:p-8 md:grid-cols-2 md:p-12" aria-label="More from this project">
            {study.gallery.map((src) => (
              <img key={src} loading="lazy" decoding="async" src={src} alt={`${project.name}: supporting artwork`} className="h-auto w-full border-2 border-ink-black" />
            ))}
          </section>
        )}

        {study.mockups && study.mockups.length > 0 && (
          <section className="border-b-2 border-ink-black bg-ink-black p-4 text-off-white sm:p-8 md:p-12" aria-labelledby="in-use-title">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <h2 id="in-use-title" className="text-3xl font-black text-brutalist-pink sm:text-5xl">
                IN USE
              </h2>
              <p className="text-xs font-black opacity-70">MOCKUPS</p>
            </div>
            <div className={`grid gap-4 ${study.mockups.length > 1 ? "md:grid-cols-[1.6fr_1fr]" : ""}`}>
              {study.mockups.map((mock) => (
                <img key={mock.src} loading="lazy" decoding="async" src={mock.src} alt={mock.alt} className="h-auto w-full" />
              ))}
            </div>
          </section>
        )}

        {study.showcase && study.showcase.pages.length > 0 && (
          <section className="border-b-2 border-ink-black p-4 sm:p-8 md:p-12" aria-labelledby="showcase-title">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 id="showcase-title" className="text-3xl font-black sm:text-5xl">
                  FULL SHOWCASE
                </h2>
                <p className="mt-2 text-xs font-black text-ink-black">{study.showcase.pages.length} PAGES FROM THE IDENTITY DECK</p>
              </div>
              {study.showcase.pdf && (
                <a
                  href={study.showcase.pdf}
                  download=""
                  className="inline-flex items-center justify-center gap-2 border-2 border-ink-black bg-ink-black px-6 py-4 text-sm font-black text-brutalist-pink transition-colors hover:bg-off-white hover:text-ink-black"
                >
                  {study.showcase.pdfLabel ?? "DOWNLOAD THE SHOWCASE (PDF)"} <Download className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
            <ol
              className={`mx-auto grid gap-4 sm:gap-6 ${
                study.showcase.orientation === "portrait" ? "max-w-7xl sm:grid-cols-2 lg:grid-cols-3" : "max-w-6xl"
              }`}
            >
              {study.showcase.pages.map((pg, index) => (
                <li key={pg.src}>
                  <img
                    loading="lazy"
                    decoding="async"
                    src={pg.src}
                    alt={pg.alt}
                    width={study.showcase?.orientation === "portrait" ? 1080 : 1920}
                    height={study.showcase?.orientation === "portrait" ? 1440 : 1080}
                    className="h-auto w-full border-2 border-ink-black bg-ink-black"
                  />
                  <span className="sr-only">Page {index + 1}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="flex flex-col items-start justify-between gap-8 border-b-2 border-ink-black p-6 md:flex-row md:items-end md:p-12">
          <h2 className="max-w-3xl text-4xl font-black leading-[0.9] sm:text-6xl">WANT SOMETHING LIKE THIS?</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`/contact?type=${section?.contactType ?? "other"}`}
              className="inline-flex items-center justify-center gap-2 border-2 border-ink-black bg-ink-black px-6 py-4 text-sm font-black text-brutalist-pink transition-colors hover:bg-off-white hover:text-ink-black"
            >
              {section?.ctaLabel ?? "START A PROJECT"} <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <Link to="/resume" className="inline-flex items-center justify-center border-2 border-ink-black px-6 py-4 text-sm font-black transition-colors hover:bg-ink-black hover:text-brutalist-pink">
              HIRING? SEE MY RESUME
            </Link>
          </div>
        </section>

        {others.length > 0 && (
          <section aria-labelledby="more-title">
            <h2 id="more-title" className="border-b-2 border-ink-black px-4 py-6 text-2xl font-black sm:px-8 sm:text-4xl md:px-12">
              MORE CASE STUDIES
            </h2>
            <div className="grid md:grid-cols-2">
              {others.map((item) => (
                <CaseCard key={item.id} item={item} columns={2} />
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </PageShell>
  );
}
