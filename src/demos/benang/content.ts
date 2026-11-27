/**
 * Benang — a FICTIONAL streetwear label created by Nabilio Studio as a portfolio demonstration
 * of an interactive "try the look" shop. Products, prices and the bag are not real; nothing can
 * be bought. All artwork is drawn in SVG. Do not add real reviews, ratings or customer names.
 */

export const BASE = "/demos/benang";

export type Garment = { name: string; price: number; color: string };
export type Look = {
  id: string;
  name: string;
  skin: string;
  hair: string;
  hairStyle: "short" | "curly";
  top: Garment & { style: "hoodie" | "crew" | "tee" };
  bottom: Garment & { style: "wide" | "cargo" };
  shoes: Garment;
  cap?: Garment;
};

export const looks: Look[] = [
  {
    id: "weekend-grey",
    name: "Weekend Grey",
    skin: "#e2b590",
    hair: "#2b1d14",
    hairStyle: "short",
    top: { name: "Heavyweight Hoodie — Ash", price: 189, color: "#a3a7ab", style: "hoodie" },
    bottom: { name: "Wide-leg Denim — Light Wash", price: 219, color: "#9dbad6", style: "wide" },
    shoes: { name: "Court Sneaker — Chalk", price: 259, color: "#f4f4f2" },
  },
  {
    id: "rust-layer",
    name: "Rust Layer",
    skin: "#8d5a3b",
    hair: "#151110",
    hairStyle: "curly",
    top: { name: "Loopback Crew — Rust", price: 169, color: "#b5452f", style: "crew" },
    bottom: { name: "Utility Cargo — Stone", price: 199, color: "#8f8e89", style: "cargo" },
    shoes: { name: "Low Runner — Black", price: 239, color: "#1f1f1f" },
  },
  {
    id: "olive-easy",
    name: "Olive Easy",
    skin: "#c88d62",
    hair: "#1d140e",
    hairStyle: "short",
    top: { name: "Loopback Crew — Olive", price: 169, color: "#7d8c3a", style: "crew" },
    bottom: { name: "Pleated Trouser — Tobacco", price: 209, color: "#8a5a35", style: "wide" },
    shoes: { name: "Court Sneaker — Chalk", price: 259, color: "#f4f4f2" },
  },
  {
    id: "mono-tee",
    name: "Mono Tee",
    skin: "#5b3a26",
    hair: "#0f0b09",
    hairStyle: "curly",
    top: { name: "Boxy Tee — White", price: 79, color: "#f7f7f5", style: "tee" },
    bottom: { name: "Wide-leg Chino — Sage", price: 189, color: "#a9b69b", style: "wide" },
    shoes: { name: "Low Runner — Grey", price: 239, color: "#9a9a98" },
  },
  {
    id: "night-shift",
    name: "Night Shift",
    skin: "#f1c9a5",
    hair: "#3a2a1c",
    hairStyle: "short",
    top: { name: "Boxy Tee — Black", price: 79, color: "#222222", style: "tee" },
    bottom: { name: "Wide-leg Denim — Indigo", price: 219, color: "#4f6f99", style: "wide" },
    shoes: { name: "Court Sneaker — Chalk", price: 259, color: "#f4f4f2" },
    cap: { name: "Six-panel Cap — Black", price: 69, color: "#1a1a1a" },
  },
];

/** Colour options for the "make it yours" swatches. */
export type Swatch = { name: string; hex: string };
export const swatches: Record<"top" | "bottom" | "shoes", Swatch[]> = {
  top: [
    { name: "Ash", hex: "#a3a7ab" },
    { name: "Rust", hex: "#b5452f" },
    { name: "Olive", hex: "#7d8c3a" },
    { name: "White", hex: "#f7f7f5" },
    { name: "Black", hex: "#222222" },
    { name: "Sand", hex: "#c9a26b" },
  ],
  bottom: [
    { name: "Light wash", hex: "#9dbad6" },
    { name: "Indigo", hex: "#4f6f99" },
    { name: "Stone", hex: "#8f8e89" },
    { name: "Tobacco", hex: "#8a5a35" },
    { name: "Sage", hex: "#a9b69b" },
    { name: "Charcoal", hex: "#2b2b2b" },
  ],
  shoes: [
    { name: "Chalk", hex: "#f4f4f2" },
    { name: "Black", hex: "#1f1f1f" },
    { name: "Grey", hex: "#9a9a98" },
    { name: "Rust", hex: "#b5452f" },
  ],
};

export const BUNDLE_DISCOUNT = 0.1;
export const formatRM = (n: number) => `RM ${n.toFixed(2)}`;
