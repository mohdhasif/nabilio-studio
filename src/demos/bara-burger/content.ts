import type { BurgerVariant } from "./components/BurgerArt";

/**
 * Bara Burger Co. — a FICTIONAL smash-burger shop created by Nabilio Studio as a portfolio
 * demonstration. Menu, prices and locations are invented. All artwork is drawn in SVG.
 * Do not add real reviews, ratings, certifications or awards.
 */

export const BASE = "/demos/bara-burger";

export const brand = {
  name: "Bara",
  fullName: "Bara Burger Co.",
  phone: "03-0000 0000",
  locations: [
    { name: "Bara Contoh", address: "No. 0, Jalan Contoh, 00000 Kuala Lumpur" },
    { name: "Bara Demo", address: "No. 0, Jalan Demo, 00000 Petaling Jaya" },
  ],
  hours: "Daily, 11:30 am – 11:00 pm",
};

export const nav = [
  { label: "The Stack", href: "#stack" },
  { label: "Lineup", href: "#lineup" },
  { label: "Combo", href: "#combo" },
  { label: "Find us", href: "#find" },
];

export type Burger = { name: string; description: string; price: string; variant: BurgerVariant; tag?: string };

export const lineup: Burger[] = [
  {
    name: "Bara Double",
    description: "Two smashed patties, double cheese, lettuce, tomato, Bara sauce.",
    price: "RM 24.90",
    variant: { patties: 2 },
    tag: "House",
  },
  {
    name: "Sambal Smash",
    description: "Double patty, cheese, sambal mayo, crisp lettuce. Properly spicy.",
    price: "RM 22.90",
    variant: { patties: 2, tomato: false, sauce: "sambal" },
    tag: "Hot",
  },
  {
    name: "Classic Single",
    description: "One patty, cheese, lettuce, tomato, Bara sauce. The one that started it.",
    price: "RM 16.90",
    variant: { patties: 1 },
  },
  {
    name: "Triple Threat",
    description: "Three patties, three slices of cheese, nothing to get in the way.",
    price: "RM 29.90",
    variant: { patties: 3, lettuce: false, tomato: false },
  },
];

export const sides = [
  { name: "Shoestring fries", price: "RM 7.90" },
  { name: "Cheese-flood fries", price: "RM 12.90" },
  { name: "Onion rings", price: "RM 9.90" },
  { name: "Thick shake (vanilla, chocolate, gula melaka)", price: "RM 13.90" },
];
