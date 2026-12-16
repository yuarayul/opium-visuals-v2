import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { PageShell } from "@/components/portfolio/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/profile";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — 0piumvisuals" },
      { name: "description", content: "Start an event identity, brand identity or album direction project with 0piumvisuals, or get in touch about a design role." },
      { property: "og:title", content: "Contact — 0piumvisuals" },
      { property: "og:description", content: "Tell 0piumvisuals about your next creative project or role." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const projectTypes: [value: string, label: string][] = [
  ["event", "EVENT IDENTITY"],
  ["brand", "BRAND IDENTITY"],
  ["album", "ALBUM / RELEASE DIRECTION"],
  ["role", "A DESIGN ROLE (FULL-TIME OR CONTRACT)"],
  ["other", "SOMETHING ELSE"],
];

const fieldClass =
  "h-auto rounded-none border-0 border-b-2 border-ink-black bg-transparent px-0 py-4 text-lg font-black text-off-white shadow-none placeholder:text-off-white/60 focus-visible:ring-0 focus-visible:border-off-white md:text-xl";

function ContactPage() {
  const [projectType, setProjectType] = useState("");

  // Pre-select the project type when arriving from a "start a project" button, e.g. /contact?type=event
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("type");
    if (requested && projectTypes.some(([value]) => value === requested)) setProjectType(requested);
  }, []);

  const isRole = projectType === "role";

  return (
    <PageShell>
      <main>
        <header className="border-b-2 border-ink-black px-4 py-10 sm:px-8 md:px-12 md:py-16">
          <p className="mb-5 text-sm font-black text-ink-black">TAKING PROJECTS FOR 2027 • OPEN TO REMOTE ROLES</p>
          <h1 className="max-w-6xl text-7xl font-black italic leading-[0.82] sm:text-8xl md:text-[10rem]">
            LET&apos;S
            <br />
            CHAT.
          </h1>
        </header>

        <section className="grid md:grid-cols-[0.8fr_1.5fr]">
          <aside className="border-b-2 border-ink-black p-6 md:border-b-0 md:border-r-2 md:p-12">
            <p className="max-w-md text-lg font-black leading-snug">TELL ME WHAT YOU&apos;RE MAKING, WHERE IT NEEDS TO LIVE, AND WHEN YOU NEED IT.</p>
            <div className="mt-12 space-y-8 text-sm font-black">
              <div>
                <p className="mb-2 text-ink-black">EMAIL</p>
                <a className="contact-link" href={`mailto:${profile.email}`}>
                  {profile.email.toUpperCase()}
                </a>
              </div>
              <div>
                <p className="mb-2 text-ink-black">BASED IN</p>
                <p>
                  {profile.location} — {profile.timezone}
                </p>
              </div>
              <div>
                <p className="mb-3 text-ink-black">SOCIAL</p>
                <a className="contact-link inline-flex items-center gap-1" href={profile.instagram} target="_blank" rel="noopener noreferrer">
                  INSTAGRAM <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
              <div className="border-2 border-ink-black p-5">
                <p className="mb-2 text-ink-black">HIRING?</p>
                <p className="leading-snug">MY RESUME, SKILLS AND CASE STUDIES ARE ALL ON ONE PAGE.</p>
                <Link to="/resume" className="contact-link mt-3 inline-block">
                  SEE MY RESUME →
                </Link>
                <a href={profile.portfolioPdf} download className="contact-link mt-2 block">
                  DOWNLOAD THE PORTFOLIO PDF ↓
                </a>
              </div>
            </div>
          </aside>

          <div className="p-6 md:p-12">
            <form action="https://formspree.io/f/xeaodpqj" method="POST" className="space-y-10">
              <div>
                <label htmlFor="name" className="text-xs font-black text-ink-black">01 / YOUR NAME</label>
                <Input id="name" name="name" autoComplete="name" required placeholder="NAME" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="email" className="text-xs font-black text-ink-black">02 / YOUR EMAIL</label>
                <Input id="email" name="email" type="email" autoComplete="email" required placeholder="EMAIL@ADDRESS.COM" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="project" className="text-xs font-black text-ink-black">03 / WHAT IS IT ABOUT?</label>
                <select
                  id="project"
                  name="project"
                  required
                  value={projectType}
                  onChange={(event) => setProjectType(event.target.value)}
                  className={`${fieldClass} w-full cursor-pointer`}
                >
                  <option value="" disabled className="text-ink-black">
                    CHOOSE ONE
                  </option>
                  {projectTypes.map(([value, label]) => (
                    <option key={value} value={value} className="text-ink-black">
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="timeline" className="text-xs font-black text-ink-black">04 / {isRole ? "COMPANY AND ROLE" : "TIMELINE OR EVENT DATE"}</label>
                <Input
                  id="timeline"
                  name={isRole ? "company_and_role" : "timeline"}
                  placeholder={isRole ? "COMPANY, ROLE TITLE" : "E.G. POSTERS LIVE BY 10 JAN"}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="message" className="text-xs font-black text-ink-black">05 / TELL ME ABOUT IT</label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  placeholder={isRole ? "THE TEAM, THE WORK, AND A LINK TO THE ROLE..." : "THE IDEA, SCOPE, WHERE IT WILL LIVE, BUDGET..."}
                  className={`${fieldClass} min-h-40 resize-y`}
                />
              </div>
              <Button type="submit" variant="brutalist" size="brutalist" className="w-full sm:w-auto">
                SEND MESSAGE <ArrowUpRight aria-hidden="true" />
              </Button>
            </form>
          </div>
        </section>
      </main>
      <footer className="border-t-2 border-ink-black p-6 text-center text-xs font-black opacity-60">© 2026 OPIUM VISUALS. ALL RIGHTS RESERVED.</footer>
    </PageShell>
  );
}
