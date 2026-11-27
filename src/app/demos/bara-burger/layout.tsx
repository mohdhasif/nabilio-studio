import type { Metadata } from "next";
import { Anton } from "next/font/google";
import { brand, nav } from "@/demos/bara-burger/content";
import { DemoCredit, DemoNotice } from "@/demos/shared/DemoNotice";

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Bara Burger Co. (Demo) — Smash Burgers", template: "%s | Bara Burger Co. (Demo)" },
  description:
    "Portfolio demonstration website for a fictional smash-burger shop, designed and developed by Nabilio Studio.",
  robots: { index: false, follow: true },
  openGraph: { siteName: "Nabilio Studio — Demo project" },
};

export default function BaraBurgerLayout({ children }: LayoutProps<"/demos/bara-burger">) {
  return (
    <div className={`${anton.variable} flex flex-1 flex-col bg-bb-char text-bb-cream`}>
      <DemoNotice
        className="bg-black text-bb-on-char-muted"
        strongClassName="text-bb-cream"
        iconClassName="text-bb-mustard"
      >
        Bara Burger Co. is a fictional burger shop created by Nabilio Studio. Menu, prices and locations are not real.
      </DemoNotice>
      <header className="sticky top-0 z-40 bg-bb-red text-white">
        <div className="mx-auto flex h-14 max-w-site items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" className="font-bb-display text-2xl tracking-wide uppercase">
            {brand.fullName}
          </a>
          <nav aria-label="Bara Burger Co.">
            <ul className="flex items-center gap-5 text-sm font-semibold uppercase">
              {nav.map((item) => (
                <li key={item.href} className="hidden md:block">
                  <a href={item.href} className="hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#lineup"
                  className="rounded-full bg-white px-4 py-2 text-bb-red hover:bg-bb-mustard hover:text-bb-char"
                >
                  Order
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="main" className="flex-1">
        {children}
      </main>
      <footer id="find" className="scroll-mt-14 bg-bb-red text-white">
        <div className="mx-auto max-w-site px-5 py-20 sm:px-8">
          <h2 className="font-bb-display text-[clamp(4rem,2rem+9vw,11rem)] leading-[0.85] uppercase">Come hungry.</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {brand.locations.map((l) => (
              <div key={l.name}>
                <h3 className="font-bb-display text-2xl uppercase">{l.name}</h3>
                <p className="mt-2 text-white/90">{l.address}</p>
              </div>
            ))}
            <div>
              <h3 className="font-bb-display text-2xl uppercase">Hours</h3>
              <p className="mt-2 text-white/90">{brand.hours}</p>
              <p className="text-white/90">{brand.phone}</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20">
          <div className="mx-auto flex max-w-site flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:justify-between sm:px-8">
            <p>
              Fictional burger shop for portfolio demonstration only. Locations, prices and phone number are not real.
            </p>
            <DemoCredit className="shrink-0" />
          </div>
        </div>
      </footer>
    </div>
  );
}
