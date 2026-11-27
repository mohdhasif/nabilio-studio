import type { Metadata } from "next";
import { Bodoni_Moda } from "next/font/google";
import { OlFooter, OlHeader } from "@/demos/osteria-lumi/components/OlChrome";
import { DemoNotice } from "@/demos/shared/DemoNotice";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Osteria Lumi (Demo) — Italian Restaurant", template: "%s | Osteria Lumi (Demo)" },
  description:
    "Portfolio demonstration website for a fictional Italian restaurant, designed and developed by Nabilio Studio.",
  robots: { index: false, follow: true },
  openGraph: { siteName: "Nabilio Studio — Demo project" },
};

export default function OsteriaLumiLayout({ children }: LayoutProps<"/demos/osteria-lumi">) {
  return (
    <div className={`${bodoni.variable} flex flex-1 flex-col bg-ol-night text-ol-cream`}>
      <DemoNotice
        className="bg-black text-ol-on-night-muted"
        strongClassName="text-ol-cream"
        iconClassName="text-ol-rose"
      >
        Osteria Lumi is a fictional restaurant created by Nabilio Studio. Menu, prices and details are not real.
      </DemoNotice>
      <OlHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <OlFooter />
    </div>
  );
}
