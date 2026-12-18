import { ModelScene } from "@/components/interactive/ModelScene";
import type { Metadata } from "next";
import { Fragment } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { BurgerArt } from "@/demos/bara-burger/components/BurgerArt";
import { BurgerExplode } from "@/demos/bara-burger/components/BurgerExplode";
import { ComboBox } from "@/demos/bara-burger/components/ComboBox";
import { BASE, lineup, sides } from "@/demos/bara-burger/content";

export const metadata: Metadata = {
  title: { absolute: "Bara Burger Co. (Demo) — Smash Burgers" },
  description:
    "Smashed to order — a fictional smash-burger shop website built by Nabilio Studio as a portfolio demonstration.",
  alternates: { canonical: BASE },
};

const words = ["Smashed", "Sauced", "Stacked", "Served hot"];

export default function BaraBurgerHome() {
  return (
    <>
      {/* Hero */}
      <section id="top" aria-labelledby="bb-hero" className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="absolute top-1/2 left-[62%] -z-10 size-[44rem] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,180,26,0.28),transparent_65%)]"
        />
        <div className="mx-auto grid max-w-site items-center gap-10 px-5 pt-14 pb-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:pt-20 lg:pb-28">
          <div>
            <h1
              id="bb-hero"
              className="font-bb-display text-[clamp(4.5rem,2.5rem+8vw,10rem)] leading-[0.86] text-bb-cream uppercase"
            >
              Smashed <span className="block text-bb-mustard">to order.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-bb-on-char-muted">
              Fresh beef, smashed thin on a scorching griddle for crispy edges, stacked in a toasted brioche bun.
              Nothing frozen, nothing waiting under a lamp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#lineup"
                className="rounded-full bg-bb-mustard px-7 py-3.5 font-bb-display text-lg tracking-wide text-bb-char uppercase hover:bg-bb-cream"
              >
                See the lineup
              </a>
              <a
                href="#stack"
                className="rounded-full border-2 border-bb-cream px-7 py-3.5 font-bb-display text-lg tracking-wide uppercase hover:bg-bb-cream hover:text-bb-char"
              >
                What&rsquo;s inside
              </a>
            </div>
          </div>
          <ModelScene kind="burger" label="Interactive 3D double cheeseburger" className="model-dark" fallback={<BurgerArt id="hero" variant={{ patties: 2 }} title="Illustration of a double cheeseburger" className="w-full" />} />
        </div>
      </section>

      {/* Marquee band */}
      <div aria-hidden className="overflow-hidden bg-bb-red py-4 text-white">
        <div className="flex w-max animate-hl-marquee font-bb-display text-4xl uppercase sm:text-5xl">
          {[0, 1].map((copy) => (
            <p key={copy} className="flex shrink-0">
              {[...words, ...words].map((w, i) => (
                <Fragment key={i}>
                  <span className="px-6">{w}</span>
                  <span className="text-bb-mustard">★</span>
                </Fragment>
              ))}
            </p>
          ))}
        </div>
      </div>

      <BurgerExplode />

      {/* Lineup */}
      <section id="lineup" aria-labelledby="bb-lineup" className="scroll-mt-14 bg-bb-cream text-bb-char">
        <div className="mx-auto max-w-site px-5 py-20 sm:px-8 sm:py-28">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 id="bb-lineup" className="font-bb-display text-[clamp(3.5rem,2rem+6vw,8rem)] leading-[0.9] uppercase">
              The lineup.
            </h2>
            <p className="text-bb-muted">Sample prices in MYR for this fictional demo.</p>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {lineup.map((b, i) => (
              <Reveal
                as="li"
                key={b.name}
                delay={i * 0.07}
                className="group relative flex flex-col rounded-3xl bg-white p-6 shadow-[0_20px_40px_-30px_rgba(22,17,15,0.5)]"
              >
                {b.tag && (
                  <span className="absolute top-5 right-5 rounded-full bg-bb-red px-3 py-1 text-xs font-bold text-white uppercase">
                    {b.tag}
                  </span>
                )}
                <div className="grid aspect-square place-items-center rounded-2xl bg-bb-cream p-6">
                  <BurgerArt
                    id={`lineup-${i}`}
                    variant={b.variant}
                    className="w-full transition-transform duration-500 ease-out-soft group-hover:-translate-y-2 group-hover:-rotate-3"
                  />
                </div>
                <h3 className="mt-6 font-bb-display text-3xl uppercase">{b.name}</h3>
                <p className="mt-2 flex-1 text-sm text-bb-muted">{b.description}</p>
                <p className="mt-5 font-bb-display text-2xl text-bb-red">{b.price}</p>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 grid gap-10 border-t-2 border-bb-char pt-10 lg:grid-cols-[1fr_2fr]">
            <h3 className="font-bb-display text-4xl uppercase">Sides &amp; shakes</h3>
            <ul className="divide-y divide-bb-char/15">
              {sides.map((s) => (
                <li key={s.name} className="flex items-baseline justify-between gap-6 py-3">
                  <span className="font-semibold">{s.name}</span>
                  <span className="shrink-0 font-bb-display text-xl text-bb-red">{s.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Combo */}
      <section id="combo" aria-labelledby="bb-combo" className="scroll-mt-14 overflow-hidden bg-bb-char">
        <div className="mx-auto grid max-w-site items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
          <div>
            <p className="font-bb-display text-xl tracking-wide text-bb-mustard uppercase">The combo</p>
            <h2
              id="bb-combo"
              className="mt-2 font-bb-display text-[clamp(3.5rem,2rem+6vw,8rem)] leading-[0.9] text-bb-cream uppercase"
            >
              Box it up.
            </h2>
            <p className="mt-6 max-w-md text-lg text-bb-on-char-muted">
              Any burger with shoestring fries and a canned drink, packed hot for the road.
            </p>
            <p className="mt-8 font-bb-display text-5xl text-bb-mustard">+ RM 9.90</p>
          </div>
          <ComboBox />
        </div>
      </section>
    </>
  );
}
