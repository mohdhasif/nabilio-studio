import { ModelScene } from "@/components/interactive/ModelScene";
import type { Metadata } from "next";
import { MenuExplorer } from "@/demos/osteria-lumi/components/MenuExplorer";
import { OlHero } from "@/demos/osteria-lumi/components/OlHero";
import { PrivateDining } from "@/demos/osteria-lumi/components/PrivateDining";
import { BASE, story } from "@/demos/osteria-lumi/content";
import { ScrollRevealText } from "@/demos/shared/ScrollRevealText";

export const metadata: Metadata = {
  title: { absolute: "Osteria Lumi (Demo) — Italian Restaurant" },
  description:
    "Wood-fired pizza, fresh pasta and a warm room — a fictional Italian restaurant website built by Nabilio Studio as a portfolio demonstration.",
  alternates: { canonical: BASE },
};

export default function OsteriaLumiHome() {
  return (
    <>
      <OlHero />

      <section id="story" aria-labelledby="ol-story" className="scroll-mt-14 bg-ol-paper text-ol-night">
        <div className="model-intro-grid mx-auto max-w-site px-5 py-20 sm:px-8 sm:py-24">
          <div><h2 id="ol-story" className="text-xs tracking-[0.3em] text-ol-rose-deep uppercase">
            Our story
          </h2>
          <ScrollRevealText
            text={story}
            from="#9a817a"
            to="#24090e"
            className="mt-8 font-ol-serif text-[clamp(1.9rem,1.2rem+2.6vw,3.5rem)] leading-[1.15]"
          />
          </div><ModelScene kind="pizza" label="Interactive 3D wood-fired pizza concept" />
        </div>
      </section>

      <MenuExplorer />
      <PrivateDining />
    </>
  );
}
