export type SectionKey = "brand" | "event" | "album";

export type Section = {
  key: SectionKey;
  path: "/brand-identities" | "/event-identities" | "/album-identities";
  navLabel: string;
  title: string;
  label: string;
  /** Who this service is for, in a few words. Used on the home page and services page. */
  audience: string;
  description: string;
  /** What a client gets. */
  includes: string[];
  /** Value passed to the contact form's project type, e.g. /contact?type=event */
  contactType: string;
  ctaLabel: string;
  ticker: string;
  metaTitle: string;
  metaDescription: string;
};

export const sections: Section[] = [
  {
    key: "event",
    path: "/event-identities",
    navLabel: "EVENT IDENTITIES",
    title: "EVENT IDENTITIES",
    label: "FOR EVENT ORGANISERS & PROMOTERS",
    audience: "EVENT ORGANISERS",
    description:
      "Campaign worlds built around a moment: key artwork, line-up posters and a rollout that moves from the feed to the venue.",
    includes: [
      "EVENT LOGO OR WORDMARK",
      "KEY ARTWORK / MAIN POSTER",
      "ARTIST & LINE-UP POSTERS",
      "DATE, SET-TIME AND ANNOUNCEMENT GRAPHICS",
      "TICKETS, WRISTBANDS AND ON-SITE PIECES",
      "ANIMATED POSTERS FOR SOCIAL",
    ],
    contactType: "event",
    ctaLabel: "PLAN AN EVENT IDENTITY",
    ticker: "EVENT VISUALS DIRECTION • KEY ARTWORK • LINE-UP POSTERS • ROLLOUTS",
    metaTitle: "Event Identities — 0piumvisuals",
    metaDescription:
      "Event identities, key artwork, line-up posters and social rollouts for music nights and events, by Nairobi-based studio 0piumvisuals.",
  },
  {
    key: "brand",
    path: "/brand-identities",
    navLabel: "BRAND IDENTITIES",
    title: "BRAND IDENTITIES",
    label: "FOR BRANDS, COLLECTIVES & CULTURAL PROJECTS",
    audience: "BRANDS",
    description:
      "Distinct identity systems, from a defining mark and visual language to the details that make a brand recognisable everywhere it shows up.",
    includes: [
      "PRIMARY LOGO, SECONDARY LOCKUP AND SUBMARK",
      "COLOUR AND TYPE SYSTEM",
      "GRAPHIC ELEMENTS AND PATTERNS",
      "SOCIAL, PRINT AND MERCH APPLICATIONS",
      "BRAND GUIDELINES",
    ],
    contactType: "brand",
    ctaLabel: "START A BRAND IDENTITY",
    ticker: "BRAND IDENTITY DIRECTION • VISUAL SYSTEMS • LOGOS • GUIDELINES",
    metaTitle: "Brand Identities — 0piumvisuals",
    metaDescription: "Brand identity systems for brands, collectives and cultural projects by Nairobi-based studio 0piumvisuals.",
  },
  {
    key: "album",
    path: "/album-identities",
    navLabel: "ALBUM IDENTITIES",
    title: "ALBUM IDENTITIES",
    label: "FOR ARTISTS, LABELS & MANAGERS",
    audience: "ARTISTS",
    description: "Cover art and visual direction for artists and releases, with images built to sit alongside the sound.",
    includes: [
      "ALBUM, EP AND SINGLE COVERS",
      "VINYL AND PHYSICAL FORMATS",
      "RELEASE POSTERS AND ANNOUNCEMENTS",
      "ROLLOUT ASSETS FOR SOCIAL AND STREAMING",
      "ANIMATED COVERS",
    ],
    contactType: "album",
    ctaLabel: "DIRECT MY NEXT RELEASE",
    ticker: "ALBUM VISUALS DIRECTION • COVER ART • VINYL • RELEASE VISUALS",
    metaTitle: "Album Identities — 0piumvisuals",
    metaDescription: "Album artwork, vinyl and release visuals for artists and labels by Nairobi-based studio 0piumvisuals.",
  },
];

export function getSection(key: SectionKey): Section {
  const section = sections.find((item) => item.key === key);
  if (!section) throw new Error(`Unknown section: ${key}`);
  return section;
}
