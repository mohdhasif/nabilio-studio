import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import { HlDemoBanner } from "@/demos/halaman/components/HlDemoBanner";
import { HlFooter } from "@/demos/halaman/components/HlFooter";
import { HlHeader } from "@/demos/halaman/components/HlHeader";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Halaman Studio (Demo) — Architecture & Interiors",
    template: "%s | Halaman Studio (Demo)",
  },
  description:
    "Portfolio demonstration website for a fictional architecture and interior studio, designed and developed by Nabilio Studio.",
  // Fictional business: keep it out of search results so it is never mistaken for a real studio.
  robots: { index: false, follow: true },
  openGraph: { siteName: "Nabilio Studio — Demo project" },
};

export default function HalamanLayout({ children }: LayoutProps<"/demos/halaman">) {
  return (
    <div
      className={`${interTight.variable} ${instrumentSerif.variable} hl-theme flex flex-1 flex-col bg-hl-stone font-hl-display text-hl-ink`}
    >
      <HlDemoBanner />
      <HlHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <HlFooter />
    </div>
  );
}
