import type { LucideIcon } from "lucide-react";
import { AirVent, Armchair, Car, CarFront, Coffee, Hamburger, Shirt, UtensilsCrossed } from "lucide-react";

export type PortfolioCategory =
  "Automotive" | "Home Services" | "Food & Beverage" | "Architecture & Interiors" | "Retail & Fashion";

export type ConceptProject = {
  slug: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  highlights: string[];
  /** Working demo URL (internal path such as "/demos/…" or a full URL); null shows "Live demo coming soon". */
  demoUrl: string | null;
  /** Icon shown in the generated preview mock-up (no stock imagery). */
  icon: LucideIcon;
};

export const CONCEPT_LABEL = "Concept Project — Demonstration Only";

export const portfolioCategories: PortfolioCategory[] = [
  "Automotive",
  "Home Services",
  "Food & Beverage",
  "Architecture & Interiors",
  "Retail & Fashion",
];

/**
 * Demonstration projects created to show design and development capability.
 * These are NOT client projects — keep the concept label visible wherever they appear.
 */
export const conceptProjects: ConceptProject[] = [
  {
    slug: "automotive-service-centre",
    title: "Automotive Service Centre",
    category: "Automotive",
    description:
      "Torquevale Motorworks, a fictional car service workshop. A multi-page website with a clear service menu and a structured WhatsApp quotation enquiry that captures the car, mileage and symptoms up front.",
    highlights: [
      "Service menu with clear descriptions",
      "WhatsApp quotation enquiry form",
      "Workshop hours and location",
    ],
    demoUrl: "/demos/torquevale",
    icon: Car,
  },
  {
    slug: "aircond-services",
    title: "Aircond Service Company",
    category: "Home Services",
    description:
      "CoolNest Aircond Services, a fictional air-conditioning company. A mobile-first website covering cleaning, chemical wash, repair and installation, with a structured WhatsApp quotation enquiry.",
    highlights: ["Clear service breakdowns", "WhatsApp quotation enquiry form", "Trust-building company profile"],
    demoUrl: "/demos/coolnest",
    icon: AirVent,
  },
  {
    slug: "specialty-coffee-cafe",
    title: "Specialty Coffee Café",
    category: "Food & Beverage",
    description:
      "Maison Brew, a fictional specialty coffee café. An editorial-style website presenting the menu, story and location in a warm, easy-to-browse layout.",
    highlights: ["Filterable menu with sample prices", "Featured drinks and brand story", "Location and opening hours"],
    demoUrl: "/demos/maison-brew",
    icon: Coffee,
  },
  {
    slug: "architecture-interior-studio",
    title: "Architecture & Interior Studio",
    category: "Architecture & Interiors",
    description:
      "Halaman Studio, a fictional architecture and interior studio. A cinematic single-page website with scroll-driven storytelling: a hero photo that opens up as you scroll, a pinned sideways project gallery and stacking service cards.",
    highlights: ["Scroll-driven hero and text reveals", "Pinned horizontal project gallery", "Reduced-motion friendly"],
    demoUrl: "/demos/halaman",
    icon: Armchair,
  },
  {
    slug: "italian-restaurant",
    title: "Italian Restaurant",
    category: "Food & Beverage",
    description:
      "Osteria Lumi, a fictional Italian restaurant. A moody, cinematic page that walks you into the dining room as you scroll, with a menu explorer that swaps the dish photo as you browse each course.",
    highlights: ["Scroll 'walk-in' hero", "Interactive menu with photo swap", "Private dining reveal"],
    demoUrl: "/demos/osteria-lumi",
    icon: UtensilsCrossed,
  },
  {
    slug: "car-detailing-studio",
    title: "Car Detailing Studio",
    category: "Automotive",
    description:
      "Noir Auto Studio, a fictional detailing studio. The car emerges from darkness under a spotlight as you scroll, followed by packages and a draggable before/after comparison.",
    highlights: ["Spotlight reveal and light sweep", "Before/after comparison slider", "Package pricing"],
    demoUrl: "/demos/noir-auto",
    icon: CarFront,
  },
  {
    slug: "smash-burger-shop",
    title: "Smash Burger Shop",
    category: "Food & Beverage",
    description:
      "Bara Burger Co., a fictional burger shop. A bold, loud page with a hand-drawn burger that explodes layer by layer on scroll, a menu lineup and a combo box that opens as you reach it.",
    highlights: ["Exploding burger on scroll", "Custom SVG illustrations", "Menu lineup with prices"],
    demoUrl: "/demos/bara-burger",
    icon: Hamburger,
  },
  {
    slug: "streetwear-try-the-look",
    title: "Streetwear Shop",
    category: "Retail & Fashion",
    description:
      "Benang, a fictional streetwear label. An interactive 'try the look' shop: browse outfits on illustrated models, see every piece with a bundle price, and change colours live.",
    highlights: ["Look carousel", "Live colour customiser", "Bundle pricing and demo bag"],
    demoUrl: "/demos/benang",
    icon: Shirt,
  },
];
