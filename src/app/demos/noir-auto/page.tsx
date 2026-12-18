import { ModelScene } from "@/components/interactive/ModelScene";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { BeforeAfter } from "@/demos/noir-auto/components/BeforeAfter";
import { NaHero } from "@/demos/noir-auto/components/NaHero";
import { WipeImage } from "@/demos/noir-auto/components/WipeImage";
import { BASE, packages, photos, process } from "@/demos/noir-auto/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Noir Auto Studio (Demo) — Car Detailing" },
  description:
    "Paint correction, ceramic coating and detailing — a fictional car detailing studio website built by Nabilio Studio as a portfolio demonstration.",
  alternates: { canonical: BASE },
};

const heading =
  "font-na-display text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-none font-extrabold tracking-[-0.02em] text-na-text uppercase";

export default function NoirAutoHome() {
  return (
    <>
      <NaHero />

      <section aria-labelledby="na-finish" className="bg-na-black">
        <div className="mx-auto grid max-w-site items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="text-xs tracking-[0.3em] text-na-gold uppercase">The studio</p>
            <h2 id="na-finish" className={cn(heading, "mt-4")}>
              A finish you notice from across the car park.
            </h2>
            <p className="mt-6 max-w-md text-lg text-na-muted">
              Every car is worked on indoors, under proper lighting, by the same detailer from start to finish. No
              rushing, no automatic brushes, no shortcuts.
            </p>
          </Reveal>
          <ModelScene kind="car" label="Interactive 3D detailing concept car" className="model-dark" fallback={<WipeImage photo={photos.rinse} className="w-full aspect-[4/3]" />} />
        </div>
      </section>

      <section id="packages" aria-labelledby="na-packages" className="scroll-mt-14 border-t border-na-line bg-na-black">
        <div className="mx-auto max-w-site px-5 py-20 sm:px-8 sm:py-28">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 id="na-packages" className={heading}>
              Packages
            </h2>
            <p className="text-sm text-na-muted">Sample prices in MYR for this fictional demo.</p>
          </div>
          <ul className="mt-12 grid gap-px bg-na-line lg:grid-cols-3">
            {packages.map((p, i) => (
              <Reveal
                as="li"
                key={p.name}
                delay={i * 0.08}
                className={cn("flex flex-col p-8 sm:p-10", p.featured ? "bg-na-panel" : "bg-na-black")}
              >
                <p className="text-xs tracking-[0.25em] text-na-muted uppercase">{p.time}</p>
                <h3 className="mt-3 font-na-display text-2xl font-bold uppercase">{p.name}</h3>
                <p className={cn("mt-6 font-na-display text-4xl font-extrabold", p.featured && "text-na-gold")}>
                  {p.price}
                </p>
                <ul className="mt-8 space-y-3 text-sm text-na-muted">
                  {p.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-na-gold" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <BeforeAfter />

      <section id="process" aria-labelledby="na-process" className="scroll-mt-14 border-t border-na-line bg-na-black">
        <div className="mx-auto max-w-site px-5 py-20 sm:px-8 sm:py-28">
          <h2 id="na-process" className={heading}>
            Process
          </h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.08} className="border-t border-na-line pt-6">
                <p className="font-na-display text-5xl font-extrabold text-na-muted" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-na-display text-xl font-bold uppercase">{step.title}</h3>
                <p className="mt-2 text-sm text-na-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
