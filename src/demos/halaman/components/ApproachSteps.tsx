"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { approach } from "../content";
import { REDUCED_MOTION, useMediaQuery } from "@/demos/shared/useMediaQuery";

/** Four-stage process; a clay line fills alongside the steps as the section scrolls past. */
export function ApproachSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useMediaQuery(REDUCED_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.5"] });

  return (
    <section id="approach" aria-labelledby="hl-approach" className="scroll-mt-16">
      <div className="mx-auto grid max-w-site gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="hl-approach" className="text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-none tracking-[-0.04em]">
            Our <span className="font-hl-serif font-normal italic">approach</span>
          </h2>
          <p className="mt-6 max-w-sm text-lg text-hl-muted">
            A clear path from the first conversation to the day you get the keys, so you always know what happens next.
          </p>
        </div>

        <div ref={ref} className="relative pl-10 sm:pl-14">
          <span aria-hidden className="absolute top-2 bottom-2 left-[0.3125rem] w-px bg-hl-line" />
          <motion.span
            aria-hidden
            style={still ? undefined : { scaleY: scrollYProgress }}
            className="absolute top-2 bottom-2 left-[0.3125rem] w-px origin-top bg-hl-clay"
          />
          <ol className="space-y-14">
            {approach.map((step, i) => (
              <li key={step.title} className="relative">
                <span
                  aria-hidden
                  className="absolute top-3 -left-10 size-2.5 rounded-full border-2 border-hl-clay bg-hl-stone sm:-left-14"
                />
                <p className="text-sm text-hl-muted">Stage {i + 1}</p>
                <h3 className="mt-1 text-3xl tracking-[-0.03em] sm:text-4xl">{step.title}</h3>
                <p className="mt-3 max-w-lg text-lg text-hl-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
