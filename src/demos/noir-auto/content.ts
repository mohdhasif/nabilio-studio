import type { StaticImageData } from "next/image";
import blackSaloonRoad from "./images/black-saloon-road.jpg";
import darkGarage from "./images/dark-garage.jpg";
import greyCoupe from "./images/grey-coupe.jpg";
import rinseSpray from "./images/rinse-spray.jpg";

/**
 * Noir Auto Studio — a FICTIONAL car detailing studio created by Nabilio Studio as a portfolio
 * demonstration. Prices, packages and contact details are invented. The cars pictured are stock
 * photography and are not customer cars. Do not add real reviews, results or client names.
 */

export const BASE = "/demos/noir-auto";

export const brand = {
  name: "Noir",
  fullName: "Noir Auto Studio",
  city: "Kuala Lumpur",
  phone: "012-000 0000",
  email: "studio@noirauto.example",
};

export const nav = [
  { label: "Packages", href: "#packages" },
  { label: "Before / After", href: "#results" },
  { label: "Process", href: "#process" },
];

export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  hero: { src: darkGarage, alt: "A silver sports car under spotlights in a dark garage" },
  rinse: {
    src: rinseSpray,
    alt: "A black sports car being rinsed with a pressure washer, water spraying off the wheel",
  },
  coupe: { src: greyCoupe, alt: "A grey coupé with its headlights on, parked on an empty road at dusk" },
  road: { src: blackSaloonRoad, alt: "A black saloon car driving along a motorway" },
} satisfies Record<string, Photo>;

export const packages = [
  {
    name: "Signature Wash",
    price: "RM 180",
    time: "About 2 hours",
    items: [
      "Snow foam & two-bucket hand wash",
      "Wheels, tyres & arches",
      "Interior vacuum & wipe-down",
      "Spray sealant",
    ],
  },
  {
    name: "Paint Correction",
    price: "From RM 1,200",
    time: "1 – 2 days",
    items: ["Paint depth reading", "Clay & iron decontamination", "Multi-stage machine polish", "Swirl & haze removal"],
    featured: true,
  },
  {
    name: "Ceramic Coating",
    price: "From RM 2,800",
    time: "2 – 3 days",
    items: [
      "Full paint correction first",
      "Ceramic coating on paint & wheels",
      "Glass coating",
      "Aftercare kit & guide",
    ],
  },
];

export const process = [
  { title: "Inspect", text: "We measure the paint and walk around the car with you under studio lights." },
  { title: "Decontaminate", text: "Foam, clay and iron remover lift the grime a normal wash leaves behind." },
  { title: "Correct", text: "Machine polishing removes swirls and haze, panel by panel." },
  { title: "Protect", text: "A sealant or ceramic coating locks in the finish and makes washing easier." },
];
