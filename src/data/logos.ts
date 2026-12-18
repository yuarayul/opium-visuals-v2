/**
 * Logos shown on the /logos page, in order. Images are 4:5 tiles (1200 x 1500) in public/logos/,
 * each logo shown on its own brand colour.
 */
export type LogoItem = {
  /** Brand or project name. */
  brand: string;
  /** What this piece of the identity is, e.g. LOGOMARK, WORDMARK, MONOGRAM. */
  kind: string;
  image: string;
  alt: string;
  year?: string;
  /** Slug of the related case study at /work/<slug>, if there is one. */
  caseSlug?: string;
};

export const logos: LogoItem[] = [
  {
    brand: "KAASKAZINI",
    kind: "HAND-DRAWN LOGOMARK",
    image: "/logos/kaaskazini-logomark.webp",
    alt: "Kaaskazini logomark: a symmetrical hand-drawn mark that reads as a carved mask built from knobs, faders and speaker cones",
    year: "2026",
    caseSlug: "kaaskazini",
  },
  {
    brand: "RIUA CHIC",
    kind: "RC MONOGRAM",
    image: "/logos/riua-chic-monogram.webp",
    alt: "Riua Chic monogram: the letters R and C locked inside a compass-like sun, in cream on orange",
    year: "2026",
  },
  {
    brand: "MASKANI",
    kind: "LIQUID CHROME WORDMARK",
    image: "/logos/maskani-wordmark.webp",
    alt: "Maskani wordmark: liquid chrome lettering with a jade glow on black",
    year: "2026",
    caseSlug: "maskani",
  },
  {
    brand: "NURU: SOUL-TIE",
    kind: "WORDMARK",
    image: "/logos/nuru-wordmark.webp",
    alt: "Nuru wordmark: flared orange serif letters with a sunburst rising from the N, on deep red",
    year: "2026",
    caseSlug: "nuru-soul-tie",
  },
  {
    brand: "RIUA CHIC",
    kind: "LOCKUP",
    image: "/logos/riua-chic-lockup.webp",
    alt: "Riua Chic lockup: condensed RIUA and CHIC held together by a starburst, in brown on marigold",
    year: "2026",
  },
  {
    brand: "NURU: SOUL-TIE",
    kind: "N MONOGRAM",
    image: "/logos/nuru-monogram.webp",
    alt: "Nuru monogram: the flared N with its sunburst, in orange on deep red",
    year: "2026",
    caseSlug: "nuru-soul-tie",
  },
  {
    brand: "RIUA CHIC",
    kind: "STARBURST SYMBOL",
    image: "/logos/riua-chic-starburst.webp",
    alt: "Riua Chic starburst: the sun drawn as a compass, in cream on ember red",
    year: "2026",
  },
];
