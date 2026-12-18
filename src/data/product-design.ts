/**
 * Product design work shown on the /product-design page, in order.
 *
 * Text in [SQUARE BRACKETS] is an empty slot that still needs filling in. The page shows it as a dashed box
 * so it's easy to spot. Replace the text (and drop the brackets) once it's written, and the box goes away.
 */
export type ProductImage = {
  src: string;
  alt: string;
  /** Short label shown under the image. */
  caption?: string;
};

export type ProductSlot = {
  /** Heading of an empty slot, e.g. FINAL PRODUCTION FILES. */
  title: string;
  /** What should go here. */
  note: string;
};

export type ProductProject = {
  slug: string;
  brand: string;
  product: string;
  client: string;
  year: string;
  location: string;
  scope: string;
  format: string;
  summary: string;
  /** The main display image: the tube with its flat front and back artwork and colours. 4:5, 1600 x 2000. */
  cover: ProductImage;
  /** Photos of the finished product out in the world. 2:3 portrait, 800 x 1200. */
  photos: ProductImage[];
  /** Flat digital artwork. */
  artwork: ProductImage[];
  /** Empty slots for digital files still to be added. */
  fileSlots: ProductSlot[];
  brief: string;
  approach: string;
  outcome: string;
};

export const productProjects: ProductProject[] = [
  {
    slug: "sanura",
    brand: "SANURA",
    product: "NOURISHING HAND CREAM TUBE",
    client: "SANURA BEAUTY",
    year: "2026",
    location: "NAIROBI, KENYA",
    scope: "VISUAL IDENTITY & PACKAGING ARTWORK",
    format: "ALUMINIUM SQUEEZE TUBE",
    summary:
      "The visual identity and packaging layout for Sanura Beauty's nourishing hand cream, printed straight onto an aluminium tube. A tall, swelling wordmark runs the length of the tube, with a moon-face emblem up top and the Chocolat / Gourmand scent line underneath. I prepared the print-ready front and back artwork and took it all the way to production.",
    cover: {
      src: "/product-design/sanura/main-display.webp",
      alt: "The Sanura nourishing hand cream tube beside its flat front and back print artwork and its colour swatches, on black",
    },
    photos: [
      {
        src: "/product-design/sanura/sanura-photo-01.webp",
        alt: "A Sanura tube held in a hand with painted nails, the blue wordmark running down the cream tube",
      },
      {
        src: "/product-design/sanura/sanura-photo-02.webp",
        alt: "A rolled-up Sanura tube held in one hand, with its metal key and blue cap",
      },
      {
        src: "/product-design/sanura/sanura-photo-03.webp",
        alt: "A Sanura tube lying on a marble counter in front of a blue Sanura shopping bag",
      },
      {
        src: "/product-design/sanura/sanura-photo-04.webp",
        alt: "A Sanura Chocolat / Gourmand tube laid flat on a bright geometric print, with its metal key",
      },
      {
        src: "/product-design/sanura/sanura-photo-05.webp",
        alt: "A Sanura 40 ml hand cream tube held up against a grey background",
      },
      {
        src: "/product-design/sanura/sanura-photo-06.webp",
        alt: "A Sanura tube held up inside a shop, with shelves of products and a neon artwork behind it",
      },
    ],
    artwork: [
      {
        src: "/product-design/sanura/dieline.webp",
        alt: "The tube's flat dieline, 88 mm wide and 140 mm tall, with 125 mm of printable body under three 5 mm crimp bands",
        caption: "DIELINE • 88 × 140 MM FLAT",
      },
      {
        src: "/product-design/sanura/artwork-front.webp",
        alt: "Sanura tube front artwork: moon-face emblem, NOURISHING HAND CREAM, the tall Sanura wordmark, Chocolat / Gourmand, 40 ML",
        caption: "FRONT • PRINT ARTWORK, 40 ML",
      },
      {
        src: "/product-design/sanura/artwork-back.webp",
        alt: "Sanura tube back artwork: description, directions, ingredients, size, maker details and a QR code",
        caption: "BACK • PRINT ARTWORK, 40 ML",
      },
    ],
    fileSlots: [],
    brief:
      "Sanura Beauty came to me with a nourishing hand cream, a few reference tubes and no logo yet. The client didn't want a clinical look and wanted the lettering itself to pop. The brand would stay with simple, everyday products, with a deodorant and a sunscreen planned for later, so the job grew from a tube into a brand direction and logo as well.",
    approach:
      "I started with the brand direction: a tall, swelling wordmark that carries the personality on its own, a small moon-face emblem, and a calm palette of slate blue and warm cream in place of clinical white. The client drafted the label copy by hand, from the product name and scent down to directions and ingredients, and I set it into a front and back layout. Everything was built on the tube's dieline: 88 mm across when flat, 140 mm tall, with 125 mm of printable body under the crimp at the top.",
    outcome:
      "The front and back artwork went to print as press-ready files for a 40 ml aluminium tube, and the finished tube is now in customers' hands. The same look also appears on a 100 ml body lotion, and the identity is ready to stretch to the deodorant and sunscreen still to come.",
  },
];
