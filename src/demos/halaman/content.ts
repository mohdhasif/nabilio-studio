import type { StaticImageData } from "next/image";
import breezeBlockFacade from "./images/breeze-block-facade.jpg";
import gardenBedroom from "./images/garden-bedroom.jpg";
import greenDining from "./images/green-dining.jpg";
import heroDuskHouse from "./images/hero-dusk-house.jpg";
import poolVilla from "./images/pool-villa.jpg";
import rattanLiving from "./images/rattan-living.jpg";
import timberHouse from "./images/timber-house.jpg";
import timberLiving from "./images/timber-living.jpg";
import warmLiving from "./images/warm-living.jpg";

/**
 * Halaman Studio — a FICTIONAL architecture & interior studio created by Nabilio Studio as a
 * portfolio demonstration of scroll-driven, "cinematic" web design. Every name, project, figure
 * and contact detail here is invented. Do not add real reviews, awards, client names or results.
 */

export const BASE = "/demos/halaman";

export const brand = {
  name: "Halaman",
  descriptor: "Architecture & Interiors",
  city: "Kuala Lumpur",
  tagline: "Calm, honest homes made for the tropics.",
  // Reserved .example domain and a non-working number: nothing can reach a real business.
  email: "studio@halaman.example",
  phone: "03-0000 0000",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "FAQ", href: "#faq" },
];

/** Stock photography from Unsplash (Unsplash License). Sources: ./images/CREDITS.md */
export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  hero: { src: heroDuskHouse, alt: "A modern two-storey house at dusk, its glass walls glowing under a large tree" },
  facade: { src: breezeBlockFacade, alt: "A white perforated breeze-block screen shading the upper floor of a house" },
} satisfies Record<string, Photo>;

export const marqueeWords = ["Architecture", "Interior Design", "Renovation", "Build Management", "Joinery"];

export const intro =
  "Halaman is an architecture and interior studio shaping calm, honest homes for the tropics — deep shade, moving air, natural light and materials that age well.";

/** Illustrative figures that describe how the studio works, not claimed achievements. */
export const figures = [
  { value: 4, suffix: "", label: "Stages, from first sketch to handover" },
  { value: 1, suffix: "", label: "Team for design and build, one point of contact" },
  { value: 12, suffix: " wk", label: "Typical timeline for a condo interior (illustrative)" },
];

export type Project = {
  title: string;
  type: string;
  location: string;
  year: string;
  photo: Photo;
};

export const projects: Project[] = [
  {
    title: "Villa Kenanga",
    type: "New build residence",
    location: "Seremban",
    year: "2025",
    photo: { src: poolVilla, alt: "A white two-storey villa with a timber soffit overlooking a long swimming pool" },
  },
  {
    title: "Rumah Teduh",
    type: "Interior renovation",
    location: "Bangsar",
    year: "2025",
    photo: {
      src: timberLiving,
      alt: "An open living room with a timber feature wall, a white sofa and a view to the garden",
    },
  },
  {
    title: "Loft Lantai",
    type: "Interior design",
    location: "Mont Kiara",
    year: "2024",
    photo: {
      src: warmLiving,
      alt: "A warm living room with a grey sofa, low timber tables and a high clerestory window",
    },
  },
  {
    title: "Rumah Hijau",
    type: "Kitchen & dining",
    location: "Petaling Jaya",
    year: "2024",
    photo: {
      src: greenDining,
      alt: "A bright dining room with green velvet chairs around a white table and potted palms",
    },
  },
  {
    title: "Rumah Pagar",
    type: "New build residence",
    location: "Shah Alam",
    year: "2023",
    photo: {
      src: timberHouse,
      alt: "A contemporary house with a timber-clad entrance volume and a black boundary wall",
    },
  },
];

export type Service = {
  number: string;
  title: string;
  description: string;
  items: string[];
  photo: Photo;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Architecture",
    description:
      "New homes and extensions planned around climate first: orientation, cross-ventilation, deep eaves and shaded outdoor rooms.",
    items: ["Site study & feasibility", "Concept & schematic design", "Authority submissions", "Technical drawings"],
    photo: { src: timberHouse, alt: "A contemporary house with a timber-clad entrance volume" },
  },
  {
    number: "02",
    title: "Interior Design",
    description:
      "Rooms that feel settled from day one. We plan layout, light, materials and joinery together, so every piece belongs.",
    items: ["Space planning", "Materials & finishes", "Lighting design", "Bespoke joinery & furniture"],
    photo: { src: rattanLiving, alt: "A living room with rattan pendant lights, a grey sofa and indoor plants" },
  },
  {
    number: "03",
    title: "Renovation & Build",
    description:
      "One team from drawings to keys. We manage contractors, schedule and budget, and check quality on site every week.",
    items: ["Contractor tender", "Budget & schedule control", "Weekly site supervision", "Snagging & handover"],
    photo: { src: gardenBedroom, alt: "A calm bedroom with layered bedding, a rattan pendant and a wall of plants" },
  },
];

export const approach = [
  {
    title: "Listen",
    text: "A long first conversation about how you live, what you have, and what the site and budget allow.",
  },
  {
    title: "Sketch",
    text: "Hand sketches and simple 3D models to agree the big moves before any detail is drawn.",
  },
  {
    title: "Detail",
    text: "Drawings, materials and a costed schedule, so you know what is being built and what it costs.",
  },
  {
    title: "Build",
    text: "We stay on site until handover, solving problems early and keeping you informed every week.",
  },
];

export const faqs = [
  {
    q: "Do you take on small renovations?",
    a: "Yes. A single kitchen or bedroom gets the same care as a whole house. We'll tell you honestly if a smaller fix will do.",
  },
  {
    q: "How are your fees structured?",
    a: "Design fees are a fixed amount agreed after the first meeting, split across the four stages. Build costs are quoted separately and itemised.",
  },
  {
    q: "Can you work with my own contractor?",
    a: "Of course. We can provide drawings and site visits only, or manage the whole build — whichever suits you.",
  },
  {
    q: "Which areas do you cover?",
    a: "Mostly the Klang Valley and Negeri Sembilan. For projects further away, we arrange site visits on a set schedule.",
  },
];
