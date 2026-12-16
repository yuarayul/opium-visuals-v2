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
  /** Pages of a full showcase deck, shown under a "Full showcase" heading, with an optional PDF download. */
  showcase?: {
    pages: { src: string; alt: string }[];
    pdf?: string;
    pdfLabel?: string;
    /** Landscape decks (16:9) show one page per row; portrait decks (3:4) show in a grid. */
    orientation?: "landscape" | "portrait";
  };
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
  /** Optional 4:5 image for cards, when the main image is another shape (e.g. a square album cover). */
  cardImage?: string;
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
      summary: "Identity system, poster series and pitch collateral for Kaaskazini, an African electronic music night in Leeds, UK.",
      location: "LEEDS, UK (REMOTE FROM NAIROBI)",
      role: "BRAND IDENTITY AND POSTER DESIGN",
      deliverables: [
        "HAND-DRAWN LOGOMARK, POSITIVE AND REVERSED",
        "CONDENSED WORDMARK AND THREE-COLOUR PALETTE",
        "HEADLINE POSTERS FOR TWO EDITIONS",
        "ARTIST LINE-UP POSTERS",
        "EVENT PROPOSAL DECK FOR VENUE PARTNERS",
      ],
      brief:
        "Kaaskazini, from the Swahili for \u201cnorth\u201d, is an African electronic music night in Leeds, built to make room for more experimental sets and a new wave of DJs. Its sound goes beyond Afrohouse into tribal house, ancestral house, afrotech and gqom, for seasoned listeners across the UK and younger crowds new to the genre, in rooms of 200+. The ask was a logomark and a poster system, starting with a first poster that carried only the name and the icon.",
      approach:
        "The feeling to capture was energised and liberated, like sand leaving your hands into open air: coarse, gritty texture for the heavy pulse of gqom and afrotech, and a smoother release for ancestral and tribal house. I drew three logomark directions by hand and chose a symmetrical mark that reads as a carved tribal mask until you spot the knobs, faders and speaker cones. The type is ultra-condensed capitals in three colours only: black, white and signal orange.",
      outcome:
        "Edition I landed on a red field with DJ decks worn as a headdress, for Headrow House on 06/06/2026. Edition II moved from two black and white drafts to a grainy red and black final with mirrored carved masks and the line-up Guta, Artist Lebo and DJ Alicia, on 19.09.26. The same system carries through the artist posters and an event proposal that pitches the concept, audience and track record to venue partners.",
      gallery: ["/ov2.webp"],
      mockups: [
        { src: "/mockups/kaaskazini-wall.webp", alt: "Mockup: the two Kaaskazini headline posters pasted on a wall" },
        { src: "/mockups/kaaskazini-phone.webp", alt: "Mockup: the DJ Guta artist poster on a phone screen" },
      ],
      showcase: {
        pdf: "/kaaskazini-brand-identity-showcase.pdf",
        pdfLabel: "DOWNLOAD THE SHOWCASE (PDF, 13 MB)",
        pages: [
          { src: "/work/kaaskazini/showcase-01.webp", alt: "Kaaskazini showcase cover: orange condensed wordmark and the hand-drawn mark" },
          { src: "/work/kaaskazini/showcase-02.webp", alt: "The night, the sound and the audience, beside the Edition I poster" },
          { src: "/work/kaaskazini/showcase-03.webp", alt: "The mood: heavy beats, melodic release and the deliverable" },
          { src: "/work/kaaskazini/showcase-04.webp", alt: "Three hand-drawn logomark directions, with the chosen one marked" },
          { src: "/work/kaaskazini/showcase-05.webp", alt: "The logomark in positive and reversed versions" },
          { src: "/work/kaaskazini/showcase-06.webp", alt: "The condensed wordmark and the black, white and orange palette" },
          { src: "/work/kaaskazini/showcase-07.webp", alt: "Two poster directions: raw red and refined terracotta orange" },
          { src: "/work/kaaskazini/showcase-08.webp", alt: "Edition II from two black and white drafts to the red and black final" },
          { src: "/work/kaaskazini/showcase-09.webp", alt: "Edition I and Edition II posters side by side" },
          { src: "/work/kaaskazini/showcase-10.webp", alt: "Poster details: ancestral motifs, line-up type and the venue sign-off" },
          { src: "/work/kaaskazini/showcase-11.webp", alt: "Pages from the event proposal deck for venue partners" },
        ],
      },
    },
  },
  {
    id: 14,
    slug: "maskani",
    title: "BRAND IDENTITY",
    name: "MASKANI",
    client: "MASKANI, TACOMA, WA",
    image: "/work/maskani/showcase-01.webp",
    section: "brand",
    year: "2026",
    featured: true,
    caseStudy: {
      summary: "Identity, social and event collateral for Maskani, a live-music collective with a studio in Tacoma and pop-up nights in other cities.",
      location: "TACOMA, WA, USA",
      role: "BRAND IDENTITY AND SOCIAL DESIGN",
      deliverables: [
        "LIQUID CHROME WORDMARK",
        "M-IN-ARCH ICON AND OUTLINED VERSION",
        "FIVE-COLOUR PALETTE, TYPE AND EFFECTS",
        "INSTAGRAM PROFILE, FEED AND STORIES",
        "TICKETS, CREW PASS AND STICKER",
        "NEON SIGNAGE FOR THE TACOMA STUDIO",
      ],
      brief:
        "Maskani is the Swahili word for home. It is a live-music collective with a studio in Tacoma for testing new sounds, and pop-up nights that carry that room to other cities. The owner is the resident DJ. The identity had to read as a home for people who take music whole.",
      approach:
        "The main signature is a liquid chrome wordmark with a soft glow. The icon puts the M inside an arched Swahili-coast door, because Maskani means home, and an outlined version works on jade, light grounds and photography. Deep night green gives the logo a stage: jade does the work, aqua catches highlights and chrome keeps things crisp. The type is clean and rounded, with heavy rounded headlines for impact and a friendly geometric sans for everything else.",
      outcome:
        "The system carries through every place people meet Maskani. On Instagram the icon becomes the profile picture and highlight covers, while the wordmark and clean colour posts fill the grid. Feed posts and stories keep to one rule: big wordmark, one line, one action. At the door there are black tickets with the glowing wordmark, a crew pass carrying the icon and a jade sticker for the crowd. In the Tacoma studio a neon wordmark sits on the wall, with the room kept dark so the sound is the focus.",
      gallery: [],
      showcase: {
        orientation: "portrait",
        pdf: "/maskani-brand-showcase.pdf",
        pdfLabel: "DOWNLOAD THE SHOWCASE (PDF, 10 MB)",
        pages: [
          { src: "/work/maskani/showcase-01.webp", alt: "Maskani showcase cover: the liquid chrome wordmark glowing on deep green" },
          { src: "/work/maskani/showcase-02.webp", alt: "The idea: the M-in-arch icon beside the story of the collective" },
          { src: "/work/maskani/showcase-03.webp", alt: "The logo suite: wordmark, icon and the outlined version on jade" },
          { src: "/work/maskani/showcase-04.webp", alt: "The palette: jade, night green, midnight, aqua glint and chrome" },
          { src: "/work/maskani/showcase-05.webp", alt: "Type and effects: rounded display type, liquid chrome and soft neon glow" },
          { src: "/work/maskani/showcase-06.webp", alt: "The Instagram profile on a phone, with the icon as profile picture and highlights" },
          { src: "/work/maskani/showcase-07.webp", alt: "A feed post and two stories in the same look" },
          { src: "/work/maskani/showcase-08.webp", alt: "A black ticket for Tacoma, a crew pass with the icon and a jade sticker" },
          { src: "/work/maskani/showcase-09.webp", alt: "The Tacoma studio: a neon wordmark on the wall between two speakers" },
        ],
      },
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
    id: 15,
    slug: "siah",
    title: "ALBUM IDENTITY",
    name: "SIAH",
    client: "BIRRR",
    year: "2025",
    image: "/work/siah/cover.webp",
    cardImage: "/work/siah/card.webp",
    section: "album",
    featured: true,
    caseStudy: {
      summary: "Cover art and CD artwork for Birrr's Afrohouse version of \u201cSiah\u201d by Tayna, release 005 on Birrr Production.",
      location: "NAIROBI, KENYA",
      role: "ALBUM VISUAL DIRECTION",
      deliverables: ["COVER ART", "CD ARTWORK", "SLEEVE AND CD MOCKUPS"],
      brief: "[ADD THE BRIEF: WHAT BIRRR WANTED THE REMIX TO LOOK LIKE NEXT TO THE ORIGINAL]",
      approach: "[ADD YOUR APPROACH: THE TWO-TONE PORTRAIT, THE FOLDED PAPER TEXTURE AND THE TYPE]",
      outcome: "[ADD THE OUTCOME: E.G. RELEASE DATE, WHERE IT CAME OUT, OR THE ARTIST'S RESPONSE]",
      gallery: [],
      mockups: [
        { src: "/work/siah/sleeve-and-cd.webp", alt: "Mockup: the Siah cover as a CD sleeve with the disc sliding out, at two sizes" },
        { src: "/work/siah/cd.webp", alt: "Mockup: the Siah CD, printed with the two-tone portrait on folded paper" },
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
  { id: 7, slug: "kinsiona", title: "ALBUM ART", name: "KINSIONA", client: "BIRRR", image: "/ov7.webp", section: "album", year: "2026" },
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
