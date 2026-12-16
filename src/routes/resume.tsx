import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Download } from "lucide-react";

import { CaseCard } from "@/components/portfolio/CaseCard";
import { CaseGridFiller } from "@/components/portfolio/CaseGridFiller";
import { PageShell } from "@/components/portfolio/PageShell";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { Ticker } from "@/components/portfolio/Ticker";
import { Txt } from "@/components/portfolio/Txt";
import { experience, isPlaceholder, profile, quickFacts, skills, strengths } from "@/data/profile";
import { featuredProjects } from "@/data/projects";

const TITLE = "Resume — Yuar Ayul Kurosaki, Brand & Visual Identity Designer";
const DESCRIPTION =
  "Yuar Ayul Kurosaki: brand and visual identity designer in Nairobi (EAT, UTC+3), founder of Opium Visuals. Open to mid–senior remote design roles.";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://opiumvisuals.site/og/resume.jpg" },
      { name: "twitter:image", content: "https://opiumvisuals.site/og/resume.jpg" },
    ],
  }),
  component: ResumePage,
});

const solidButton =
  "inline-flex items-center justify-center gap-2 border-2 border-ink-black bg-ink-black px-6 py-4 text-sm font-black text-brutalist-pink transition-colors hover:bg-off-white hover:text-ink-black";
const outlineButton =
  "inline-flex items-center justify-center gap-2 border-2 border-ink-black px-6 py-4 text-sm font-black transition-colors hover:bg-ink-black hover:text-brutalist-pink";

/** A link button that turns into a visible placeholder when its URL hasn't been filled in. */
function MaybeLink({ href, label, className, download }: { href: string; label: string; className: string; download?: boolean }) {
  if (isPlaceholder(href)) {
    return (
      <span className={`${className} cursor-not-allowed`} aria-disabled="true">
        {label} <Txt>{href}</Txt>
      </span>
    );
  }
  return (
    <a href={href} className={className} {...(download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}>
      {label} {download ? <Download className="size-4" aria-hidden="true" /> : <ArrowUpRight className="size-4" aria-hidden="true" />}
    </a>
  );
}

function ResumePage() {
  return (
    <PageShell>
      <main>
        <header className="border-b-2 border-ink-black px-4 py-10 sm:px-8 md:px-12 md:py-16">
          <p className="mb-5 text-sm font-black text-ink-black">FOR HIRING TEAMS</p>
          <h1 className="max-w-6xl text-6xl font-black leading-[0.85] sm:text-8xl md:text-9xl">{profile.name}</h1>
          <p className="mt-6 text-2xl font-black sm:text-4xl">{profile.role}</p>
          <p className="mt-6 max-w-3xl text-base font-bold leading-relaxed sm:text-lg">
            OPEN TO MID–SENIOR REMOTE ROLES IN BRAND, VISUAL AND IDENTITY DESIGN, FULL-TIME OR CONTRACT. I BUILD IDENTITY SYSTEMS AND CAMPAIGN
            ARTWORK FOR MUSIC, EVENTS AND CULTURE-LED BRANDS, AND I RUN MY OWN STUDIO, OPIUM VISUALS.
          </p>
          <div className="mt-10 flex flex-col flex-wrap gap-3 sm:flex-row">
            <MaybeLink href={profile.cvUrl} label="DOWNLOAD CV" className={solidButton} download />
            <a href={profile.portfolioPdf} className={outlineButton} download>
              PORTFOLIO PDF <Download className="size-4" aria-hidden="true" />
            </a>
            <a href={`mailto:${profile.email}?subject=Design%20role`} className={outlineButton}>
              EMAIL ME <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <MaybeLink href={profile.linkedin} label="LINKEDIN" className={outlineButton} />
          </div>
        </header>

        <dl className="grid border-b-2 border-ink-black md:grid-cols-[1fr_2fr]">
          {quickFacts.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="border-b-2 border-ink-black px-4 pt-5 text-xs font-black text-ink-black sm:px-8 md:border-r-2 md:px-12 md:py-6">{label}</dt>
              <dd className="border-b-2 border-ink-black px-4 pb-5 pt-2 text-base font-black sm:px-8 sm:text-lg md:px-12 md:py-6">
                <Txt>{value}</Txt>
              </dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="strengths-title">
          <div className="flex items-end justify-between border-b-2 border-ink-black p-6 md:p-12">
            <h2 id="strengths-title" className="text-4xl font-black sm:text-6xl">WHAT I BRING</h2>
            <span className="text-sm font-black">01—0{strengths.length}</span>
          </div>
          {strengths.map(([title, description], index) => (
            <article
              key={title}
              className="grid border-b-2 border-ink-black transition-colors duration-300 hover:bg-ink-black hover:text-brutalist-pink md:grid-cols-[0.25fr_1fr_1.5fr]"
            >
              <p className="p-6 text-sm font-black md:p-10">0{index + 1}</p>
              <h3 className="px-6 pb-4 text-2xl font-black md:p-10 md:text-4xl">{title}</h3>
              <p className="max-w-2xl px-6 pb-8 text-base font-bold leading-relaxed md:p-10 md:text-lg">{description}</p>
            </article>
          ))}
        </section>

        <section aria-labelledby="work-title">
          <div className="flex items-end justify-between border-b-2 border-ink-black p-6 md:p-12">
            <h2 id="work-title" className="text-4xl font-black sm:text-6xl">SELECTED WORK</h2>
            <span className="text-sm font-black">CASE STUDIES</span>
          </div>
          <div className="grid md:grid-cols-2">
            {featuredProjects.map((item) => (
              <CaseCard key={item.id} item={item} />
            ))}
            <CaseGridFiller count={featuredProjects.length} />
          </div>
        </section>

        <section className="grid border-b-2 border-ink-black md:grid-cols-2" aria-label="Skills and tools">
          <div className="border-b-2 border-ink-black p-6 md:border-b-0 md:border-r-2 md:p-12">
            <h2 className="text-xs font-black text-ink-black">SKILLS</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li key={skill} className="border-2 border-ink-black px-3 py-2 text-xs font-black sm:text-sm">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-6 md:p-12">
            <h2 className="text-xs font-black text-ink-black">TOOLS</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {profile.tools.map((tool) => (
                <li key={tool} className="border-2 border-ink-black px-3 py-2 text-xs font-black sm:text-sm">
                  <Txt>{tool}</Txt>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="experience-title">
          <h2 id="experience-title" className="border-b-2 border-ink-black p-6 text-4xl font-black sm:text-6xl md:p-12">
            EXPERIENCE
          </h2>
          {experience.map((entry) => (
            <article key={entry.title} className="grid border-b-2 border-ink-black md:grid-cols-[1fr_2fr]">
              <p className="px-6 pt-6 text-sm font-black text-ink-black md:border-r-2 md:p-12">
                <Txt>{entry.period}</Txt>
              </p>
              <div className="p-6 md:p-12">
                <h3 className="text-2xl font-black sm:text-3xl">{entry.title}</h3>
                <p className="mt-1 text-sm font-black opacity-80">{entry.place}</p>
                <p className="mt-4 max-w-2xl text-base font-bold leading-relaxed">{entry.description}</p>
              </div>
            </article>
          ))}
        </section>

        <Ticker text="OPEN TO REMOTE ROLES • BRAND IDENTITY • VISUAL DESIGN • EAT (UTC+3)" label="Availability" />
      </main>
      <SiteFooter />
    </PageShell>
  );
}
