import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { NaFooter, NaHeader } from "@/demos/noir-auto/components/NaChrome";
import { DemoNotice } from "@/demos/shared/DemoNotice";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Noir Auto Studio (Demo) — Car Detailing", template: "%s | Noir Auto Studio (Demo)" },
  description:
    "Portfolio demonstration website for a fictional car detailing studio, designed and developed by Nabilio Studio.",
  robots: { index: false, follow: true },
  openGraph: { siteName: "Nabilio Studio — Demo project" },
};

export default function NoirAutoLayout({ children }: LayoutProps<"/demos/noir-auto">) {
  return (
    <div className={`${archivo.variable} flex flex-1 flex-col bg-na-black text-na-text`}>
      <DemoNotice className="bg-na-panel text-na-muted" strongClassName="text-na-text" iconClassName="text-na-gold">
        Noir Auto Studio is a fictional detailing studio created by Nabilio Studio. Prices and details are not real.
      </DemoNotice>
      <NaHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <NaFooter />
    </div>
  );
}
