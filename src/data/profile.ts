/**
 * Personal and studio details used across the site.
 *
 * Anything written in [SQUARE BRACKETS] is a placeholder. The site shows it with a dashed
 * outline so it is easy to spot. Replace it (or delete the line) before going live.
 */

export const PLACEHOLDER_PATTERN = /^\[.*\]$/;

export function isPlaceholder(value: string) {
  return PLACEHOLDER_PATTERN.test(value.trim());
}

export const profile = {
  name: "YUAR AYUL KUROSAKI",
  studio: "OPIUM VISUALS",
  role: "BRAND & VISUAL IDENTITY DESIGNER",
  location: "NAIROBI, KENYA",
  timezone: "EAT (UTC+3)",
  email: "yuarfrank@gmail.com",
  instagram: "https://www.instagram.com/opiumvisuals",
  /** Full LinkedIn profile URL, e.g. https://www.linkedin.com/in/your-name */
  linkedin: "[ADD LINKEDIN URL]",
  /** One-page CV in /public, built with scripts/assets/cv.py. */
  cvUrl: "/yuar-ayul-cv.pdf",
  /** Landscape PDF portfolio for job applications (built with scripts/assets/portfolio_pdf.py). */
  portfolioPdf: "/opiumvisuals-portfolio.pdf",
  /** Shown in the header strip and on the resume page. */
  availability: "OPEN TO MID–SENIOR REMOTE ROLES • TAKING PROJECTS FOR 2027",
  /** Year Opium Visuals started, e.g. "2023". */
  studioSince: "2024",
  tools: ["PHOTOSHOP", "ILLUSTRATOR", "AFTER EFFECTS", "AFFINITY", "DAVINCI RESOLVE", "CAPCUT"],
};

export const quickFacts: [label: string, value: string][] = [
  ["BASED IN", `${profile.location} — ${profile.timezone}`],
  ["EXPERIENCE", "4 YEARS IN GRAPHIC DESIGN, THE LAST 2 FOCUSED ON BRAND IDENTITY"],
  ["STUDIO", "FOUNDER OF OPIUM VISUALS, A THREE-DESIGNER STUDIO"],
  ["CLIENTS", "MUSIC NIGHTS, EVENTS, ARTISTS AND BRANDS IN KENYA, THE UK AND THE US"],
  ["WORKING STYLE", "REMOTE-FIRST. EAT OVERLAPS A FULL EUROPEAN WORKING DAY AND US EAST COAST MORNINGS"],
];

export const strengths: [title: string, description: string][] = [
  [
    "IDENTITY SYSTEMS, NOT ONE-OFFS",
    "Marks, wordmarks and the poster, social and print pieces that carry them, built to stay consistent across a whole rollout.",
  ],
  [
    "CAMPAIGN ARTWORK AT VOLUME",
    "Event key art plus full sets of artist and line-up posters that read as one family while every piece still stands alone.",
  ],
  [
    "IMAGE-MAKING CRAFT",
    "A background in hyper-realistic graphite drawing, which shows in the detail, texture and image treatment of the work.",
  ],
  [
    "END-TO-END CLIENT WORK",
    "I run projects at my own studio alongside two other designers, from the brief through to final files, so I'm used to owning the outcome.",
  ],
  [
    "MOTION FOR SOCIAL",
    "Animated posters and short-form ads in After Effects, so identities move on the platforms where audiences actually see them.",
  ],
];

export const skills = [
  "BRAND IDENTITY SYSTEMS",
  "LOGO & WORDMARK DESIGN",
  "EVENT & CAMPAIGN KEY ART",
  "POSTER DESIGN",
  "ALBUM & COVER ART DIRECTION",
  "TYPOGRAPHY",
  "SOCIAL ROLLOUT DESIGN",
  "MOTION GRAPHICS",
  "APPAREL & MERCH GRAPHICS",
];

export const experience: { period: string; title: string; place: string; description: string }[] = [
  {
    period: `${profile.studioSince} — PRESENT`,
    title: "FOUNDER & DESIGN HEAD",
    place: "OPIUM VISUALS, NAIROBI",
    description:
      "Brand, event and album identities for clients in Kenya, the UK and the US, delivered with a team of three designers working across graphic and motion.",
  },
  {
    period: "2025 — PRESENT",
    title: "DESIGN HEAD",
    place: "OPIUM KENYA, NAIROBI",
    description: "All the social media promotional assets the online boutique needs day to day.",
  },
  {
    period: "2026",
    title: "FREELANCE DESIGNER",
    place: "DELETEALTIER",
    description: "Part of the graphic and motion design team.",
  },
  {
    period: "BEFORE DESIGN",
    title: "TRADITIONAL ARTIST",
    place: "HYPER-REALISTIC GRAPHITE",
    description: "Detailed hyper-realistic graphite drawings, the foundation of the image-making in my design work.",
  },
];
