import type { StaticImageData } from "next/image";
import diningRoomNight from "./images/dining-room-night.jpg";
import gardenBooths from "./images/garden-booths.jpg";
import pizzaMargherita from "./images/pizza-margherita.jpg";
import privateRoom from "./images/private-room.jpg";
import spaghettiPomodoro from "./images/spaghetti-pomodoro.jpg";
import steakPenne from "./images/steak-penne.jpg";
import tagliatelle from "./images/tagliatelle.jpg";

/**
 * Osteria Lumi — a FICTIONAL Italian restaurant created by Nabilio Studio as a portfolio
 * demonstration. Names, dishes, prices, dates and contact details are invented.
 * Do not add real reviews, ratings, awards or testimonials.
 */

export const BASE = "/demos/osteria-lumi";

export const brand = {
  name: "Lumi",
  fullName: "Osteria Lumi",
  since: "2009",
  street: "Jalan Contoh",
  phone: "03-0000 0000",
  email: "tavola@osterialumi.example",
  address: ["No. 0, Jalan Contoh", "00000 Kuala Lumpur"],
  hours: [
    { days: "Tuesday – Sunday", time: "6:00 pm – 11:00 pm" },
    { days: "Saturday & Sunday lunch", time: "12:00 pm – 3:00 pm" },
    { days: "Monday", time: "Closed" },
  ],
};

export const nav = [
  { label: "Menu", href: "#menu" },
  { label: "Story", href: "#story" },
  { label: "Private dining", href: "#private" },
  { label: "Visit", href: "#visit" },
];

export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  room: { src: diningRoomNight, alt: "A dim dining room at night with warm pendant lamps and wooden tables" },
  table: { src: pizzaMargherita, alt: "A wood-fired margherita pizza with fresh basil on a marble table" },
  private: { src: privateRoom, alt: "A private dining room with white tablecloths, folded napkins and tall windows" },
  garden: {
    src: gardenBooths,
    alt: "A green banquette and white-clothed tables beside a wall of plants and fairy lights",
  },
} satisfies Record<string, Photo>;

export const story =
  "Lumi began in 2009 with a simple idea: honest Italian cooking, a warm room, and a table where the evening is allowed to slow down.";

export type Dish = { name: string; description: string; price: number };
export type MenuSection = { id: string; title: string; subtitle: string; photo: Photo; dishes: Dish[] };

export const menu: MenuSection[] = [
  {
    id: "pizze",
    title: "Pizze",
    subtitle: "Wood-fired, 48-hour dough",
    photo: { src: pizzaMargherita, alt: "Margherita pizza with blistered crust and basil" },
    dishes: [
      { name: "Margherita", description: "San Marzano tomato, fior di latte, basil", price: 38 },
      { name: "Diavola", description: "Spicy beef salami, chilli oil, mozzarella", price: 44 },
      { name: "Funghi e Tartufo", description: "Wild mushrooms, truffle cream, parmesan", price: 52 },
    ],
  },
  {
    id: "pasta",
    title: "Pasta fresca",
    subtitle: "Rolled by hand every afternoon",
    photo: { src: tagliatelle, alt: "Fresh tagliatelle with slow-braised beef ragù" },
    dishes: [
      { name: "Tagliatelle al Ragù", description: "Eight-hour beef ragù, parmesan", price: 48 },
      { name: "Pappardelle ai Funghi", description: "Porcini, thyme, brown butter", price: 46 },
      { name: "Cacio e Pepe", description: "Pecorino, black pepper, tonnarelli", price: 39 },
    ],
  },
  {
    id: "secondi",
    title: "Secondi",
    subtitle: "From the charcoal grill",
    photo: { src: steakPenne, alt: "Sliced grilled steak with herbed fries" },
    dishes: [
      { name: "Tagliata di Manzo", description: "Grilled striploin, rocket, parmesan, fries", price: 98 },
      { name: "Branzino", description: "Whole sea bass, lemon, capers, olive oil", price: 86 },
      { name: "Pollo alla Diavola", description: "Spatchcocked chicken, chilli, rosemary", price: 64 },
    ],
  },
  {
    id: "classici",
    title: "Classici",
    subtitle: "The dishes we never take off",
    photo: { src: spaghettiPomodoro, alt: "Spaghetti with a rich tomato sauce and basil" },
    dishes: [
      { name: "Spaghetti al Pomodoro", description: "Slow tomato sauce, basil, olive oil", price: 34 },
      { name: "Lasagna della Nonna", description: "Beef ragù, béchamel, seven layers", price: 49 },
      { name: "Tiramisù", description: "Mascarpone, espresso, cocoa", price: 26 },
    ],
  },
];

export const formatPrice = (n: number) => `RM ${n}`;
