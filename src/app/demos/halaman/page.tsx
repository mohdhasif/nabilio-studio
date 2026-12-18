import { ModelScene } from "@/components/interactive/ModelScene";
import type { Metadata } from "next";
import { ApproachSteps } from "@/demos/halaman/components/ApproachSteps";
import { CountUp } from "@/demos/halaman/components/CountUp";
import { Faq } from "@/demos/halaman/components/Faq";
import { HeroZoom } from "@/demos/halaman/components/HeroZoom";
import { Marquee } from "@/demos/halaman/components/Marquee";
import { ParallaxQuote } from "@/demos/halaman/components/ParallaxQuote";
import { ScrollRevealText } from "@/demos/shared/ScrollRevealText";
import { ServicesStack } from "@/demos/halaman/components/ServicesStack";
import { WorkGallery } from "@/demos/halaman/components/WorkGallery";
import { BASE, figures, intro } from "@/demos/halaman/content";

export const metadata: Metadata = {
  title: { absolute: "Halaman Studio (Demo) — Architecture & Interiors" },
  description:
    "Calm, honest homes made for the tropics — a fictional architecture and interior studio website built by Nabilio Studio as a portfolio demonstration of scroll-driven design.",
  alternates: { canonical: BASE },
};

export default function HalamanHome() {
  return (
    <>
      <HeroZoom />
      <Marquee />

      <section aria-labelledby="hl-studio" className="mx-auto max-w-site px-5 py-20 sm:px-8 sm:py-32">
        <div className="model-intro-grid"><div><h2 id="hl-studio" className="text-sm text-hl-muted">
          The studio
        </h2>
        <ScrollRevealText
          text={intro}
          from="#8a8277"
          to="#161513"
          className="mt-6 max-w-5xl text-[clamp(1.75rem,1.1rem+2.6vw,3.5rem)] leading-[1.12] font-medium tracking-[-0.03em]"
        />
        </div><ModelScene kind="house" label="Interactive architectural concept model" /></div>
        <dl className="mt-16 grid gap-10 border-t border-hl-line pt-10 sm:grid-cols-3">
          {figures.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end gap-3">
              <dt className="max-w-[16rem] text-hl-muted">{f.label}</dt>
              <dd className="text-[clamp(3.5rem,2.5rem+4vw,6rem)] leading-none font-medium tracking-[-0.05em]">
                <CountUp value={f.value} suffix={f.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <WorkGallery />
      <ServicesStack />
      <ApproachSteps />
      <ParallaxQuote />
      <Faq />
    </>
  );
}
