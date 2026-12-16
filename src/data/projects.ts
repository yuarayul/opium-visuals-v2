import type { SectionKey } from "./sections";

/**
 * Case study details. Text in [SQUARE BRACKETS] is a placeholder that shows with a dashed
 * outline on the site. Replace it with your own words before going live.
 */
export type CaseStudy = {
  /** One or two sentences: what the project is and who it was for. */
  summary: string;
  location: string;
  role: string;
  deliverables: string[];
  /** The client's problem or goal, in your words. */
  brief: string;
  /** How you approached it: the idea, references, the type and colour decisions. */
  approach: string;
  /** What happened after: turnout, sell-out, reach, client feedback you have permission to share. */
  outcome: string;
  /** Extra images shown on the case study page, after the cover image. */
  gallery: string[];
  /** Mockups of the work in use (made with scripts/assets/mockups.py). Shown under an "In use" heading. */
  mockups?: { src: string; alt: string }[];
};

export type ProjectItem = {
  id: number;
  /** URL slug. Projects with a case study get a page at /work/<slug>. */
  slug: string;
  /** Discipline label shown above the project name, e.g. EVENT IDENTITY. */
  title: string;
  /** Project or release name. */
  name: string;
  client?: string;
  image: string;
  /** Which identities page this project appears on. Leave out to show it on the home page only. */
  section?: SectionKey;
  year?: string;
  /** Shown in the featured grid on the home page and the resume page. */
  featured?: boolean;
  /** Slug of a related case study, for supporting pieces like a single poster. */
  relatedCase?: string;
  caseStudy?: CaseStudy;
};

export const projects: ProjectItem[] = [
  {
    id: 4,
    slug: "kaaskazini",
    title: "BRAND IDENTITY",
    name: "KAASKAZINI",
    client: "KAASKAZINI, LEEDS",
    image: "/brandidentity1.webp",
    section: "brand",
    year: "2026",
    featured: true,
    caseStudy: {
      summary: "Brand identity for Kaaskazini, an African electronic music night in Leeds, UK.",
      location: "LEEDS, UK (REMOTE FROM NAIROBI)",
      role: "BRAND IDENTITY AND POSTER DESIGN",
      deliverables: ["LOGO MARK IN THREE TREATMENTS", "WORDMARK", "ARTIST POSTERS", "HEADLINE POSTERS FOR TWO EDITIONS"],
      brief: "[ADD THE BRIEF: WHAT KAASKAZINI NEEDED AND WHO THE NIGHT IS FOR, IN 2–3 SENTENCES]",
      approach: "[ADD YOUR APPROACH: WHERE THE MARK CAME FROM, AND WHY THIS TYPE, COLOUR AND IMAGERY]",
      outcome: "[ADD THE OUTCOME: E.G. HOW THE IDENTITY WAS USED ACROSS EDITIONS, OR A RESULT YOU CAN SHARE]",
      gallery: ["/ov2.webp"],
      mockups: [
        { src: "/mockups/kaaskazini-wall.webp", alt: "Mockup: the two Kaaskazini headline posters pasted on a wall" },
        { src: "/mockups/kaaskazini-phone.webp", alt: "Mockup: the DJ Guta artist poster on a phone screen" },
      ],
    },
  },
  {
    id: 2,
    slug: "nuru-soul-tie",
    title: "EVENT IDENTITY",
    name: "NURU: SOUL-TIE",
    client: "NAIROBI STREET KITCHEN",
    image: "/eventidentity2.webp",
    section: "event",
    year: "2026",
    featured: true,
    caseStudy: {
      summary: "Event identity for Nuru: Soul-Tie at Nairobi Street Kitchen in August 2026.",
      location: "NAIROBI, KENYA",
      role: "EVENT IDENTITY DESIGN",
      deliverables: ["NURU LOGO", "MAIN EVENT POSTER", "ARTIST LINE-UP POSTERS"],
      brief: "[ADD THE BRIEF: WHAT THE ORGANISERS WANTED NURU: SOUL-TIE TO FEEL LIKE, IN 2–3 SENTENCES]",
      approach: "[ADD YOUR APPROACH: HOW THE LOGO, POSTER AND ARTIST SERIES WORK AS ONE SYSTEM]",
      outcome: "[ADD THE OUTCOME: E.G. TURNOUT, TICKET SALES OR HOW THE ROLLOUT PERFORMED ON SOCIAL]",
      gallery: [],
      mockups: [
        { src: "/mockups/nuru-wheatpaste.webp", alt: "Mockup: the Nuru main poster and seven artist posters pasted along a wall" },
        { src: "/mockups/nuru-phone.webp", alt: "Mockup: the Nuru: Soul-Tie main poster on a phone screen" },
      ],
    },
  },
  {
    id: 10,
    slug: "chrch",
    title: "ALBUM IDENTITY",
    name: "CHRCH",
    client: "CHRCH",
    image: "/albumdirection1.webp",
    section: "album",
    year: "2025",
    featured: true,
    caseStudy: {
      summary: "Album visual direction for Chrch: cover art, an alternate cover and vinyl artwork.",
      location: "[ADD LOCATION]",
      role: "ALBUM VISUAL DIRECTION",
      deliverables: ["COVER ART", "ALTERNATE COVER", "VINYL ARTWORK"],
      brief: "[ADD THE BRIEF: THE RELEASE, ITS SOUND, AND WHAT THE ARTIST WANTED THE VISUALS TO SAY]",
      approach: "[ADD YOUR APPROACH: THE IMAGE TREATMENT, TEXTURE AND HOW THE COVER CARRIES ONTO VINYL]",
      outcome: "[ADD THE OUTCOME: E.G. RELEASE DATE, WHERE IT WAS RELEASED, OR THE ARTIST'S RESPONSE]",
      gallery: [],
      mockups: [{ src: "/mockups/chrch-sleeve.webp", alt: "Mockup: the Chrch cover as a record sleeve with the vinyl sliding out" }],
    },
  },
  {
    id: 3,
    slug: "fusion-dance",
    title: "EVENT IDENTITY",
    name: "FUSION DANCE",
    client: "FUSION DANCE",
    image: "/eventidentity1.webp",
    section: "event",
    year: "2025",
    featured: true,
    caseStudy: {
      summary: "Event identity for Fusion Dance: key posters, headliner artwork, date graphics and tiered wristbands.",
      location: "[ADD LOCATION]",
      role: "EVENT IDENTITY DESIGN",
      deliverables: ["KEY POSTER", "HEADLINER POSTER", "DATE AND TIME ARTWORK", "REGULAR, VIP AND VVIP WRISTBANDS"],
      brief: "[ADD THE BRIEF: THE EVENT, THE CROWD, AND WHAT THE ORGANISERS ASKED FOR]",
      approach: "[ADD YOUR APPROACH: WHY THE WARPED TYPE AND HOW THE SYSTEM CARRIES FROM POSTER TO WRISTBAND]",
      outcome: "[ADD THE OUTCOME: E.G. TURNOUT OR HOW THE ORGANISERS USED THE ASSETS]",
      gallery: [],
      mockups: [{ src: "/mockups/fusion-dance-wall.webp", alt: "Mockup: the Fusion Dance key, headliner and date posters pasted on a wall" }],
    },
  },
  {
    id: 11,
    slug: "kaaskazini-poster",
    title: "EVENT POSTER",
    name: "KAASKAZINI AT HEADROW HOUSE",
    client: "KAASKAZINI, LEEDS",
    image: "/ov2.webp",
    section: "event",
    year: "2026",
    relatedCase: "kaaskazini",
  },
  {
    id: 12,
    slug: "live-album-experience",
    title: "EVENT POSTER",
    name: "THE LIVE ALBUM EXPERIENCE",
    client: "LIL MAINA",
    image: "/ov3.webp",
    section: "event",
  },
  {
    id: 13,
    slug: "spicy-sundays",
    title: "EVENT POSTER",
    name: "SPICY SUNDAYS",
    image: "/ov4.webp",
    section: "event",
  },
  { id: 6, slug: "black-basket", title: "POSTER DESIGN", name: "TO THE WORLD", client: "BLACK BASKET", image: "/ov6.webp", year: "2026" },
  { id: 7, slug: "kinsiona", title: "ALBUM ART", name: "KINSIONA", client: "BIRRRR", image: "/ov7.webp", section: "album", year: "2026" },
  { id: 8, slug: "proxy", title: "ALBUM ART", name: "PROXY", client: "CTRL", image: "/ov8.webp", section: "album", year: "2026" },
  { id: 9, slug: "ctrl", title: "ALBUM ART", name: "CTRL", client: "CTRL", image: "/ov9.webp", section: "album", year: "2026" },
  { id: 1, slug: "dont-run", title: "POSTER DESIGN", name: "DON'T RUN FROM YOUR PROBLEMS", client: "OPIUM VISUALS", image: "/ov1.webp", year: "2026" },
  { id: 5, slug: "be-weird", title: "POSTER DESIGN", name: "BE WEIRD", client: "OPIUM VISUALS", image: "/ov5.webp", year: "2025" },
];

export const featuredProjects = projects.filter((item) => item.featured && item.caseStudy);

export function getProject(slug: string) {
  return projects.find((item) => item.slug === slug);
}

/** The case study a project links to: its own, or the related one. */
export function caseSlugFor(item: ProjectItem): string | undefined {
  if (item.caseStudy) return item.slug;
  return item.relatedCase;
}
