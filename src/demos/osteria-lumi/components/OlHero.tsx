"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { REDUCED_MOTION, useMediaQuery } from "@/demos/shared/useMediaQuery";
import { brand, photos } from "../content";

/**
 * Pinned "walk in" hero: the dining room pushes in as you scroll, words of the welcome appear,
 * then the room dissolves into a set table with the booking call to action.
 * With reduced motion it is a single static screen showing the set table.
 */
export function OlHero() {
  const ref = useRef<HTMLElement>(null);
  const still = useMediaQuery(REDUCED_MOTION);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const roomScale = useTransform(p, [0, 0.55], [1, 1.7]);
  const roomOpacity = useTransform(p, [0.45, 0.62], [1, 0]);
  const nameOpacity = useTransform(p, [0, 0.18], [1, 0]);
  const lineOpacity = useTransform(p, [0.14, 0.26, 0.42, 0.52], [0, 1, 1, 0]);
  const lineY = useTransform(p, [0.14, 0.26], [24, 0]);
  const tableScale = useTransform(p, [0.45, 1], [1.25, 1]);
  const finalOpacity = useTransform(p, [0.66, 0.8], [0, 1]);
  const finalY = useTransform(p, [0.66, 0.8], [30, 0]);

  return (
    <section id="top" ref={ref} aria-label="Welcome" className={still ? "relative" : "relative h-[300svh]"}>
      <div className="sticky top-14 h-[calc(100svh-3.5rem)] min-h-[32rem] overflow-hidden bg-ol-night text-ol-cream">
        {/* The set table sits underneath and is revealed when the room fades. */}
        <motion.div className="absolute inset-0" style={still ? undefined : { scale: tableScale }}>
          <Image
            src={photos.table.src}
            alt={photos.table.alt}
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-cover"
          />
        </motion.div>
        {!still && (
          <motion.div className="absolute inset-0" style={{ scale: roomScale, opacity: roomOpacity }}>
            <Image
              src={photos.room.src}
              alt={photos.room.alt}
              fill
              sizes="100vw"
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </motion.div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-ol-night/90 via-ol-night/35 to-ol-night/40" />

        {!still && (
          <>
            <motion.div style={{ opacity: nameOpacity }} className="absolute inset-0 grid place-items-center">
              <p className="text-center font-ol-serif text-[clamp(4rem,14vw,12rem)] leading-none">
                {brand.name}
                <span className="mt-4 block font-sans text-xs tracking-[0.4em] uppercase">Osteria · Kuala Lumpur</span>
              </p>
            </motion.div>
            <motion.p
              style={{ opacity: lineOpacity, y: lineY }}
              className="absolute inset-x-0 bottom-[18%] px-6 text-center font-ol-serif text-[clamp(2rem,1.2rem+3.4vw,4.5rem)] italic"
            >
              Authentic Italian, since {brand.since}.
            </motion.p>
          </>
        )}

        <motion.div
          style={still ? undefined : { opacity: finalOpacity, y: finalY }}
          // Keyboard users can tab to the buttons before they fade in, so show them on focus.
          className="absolute inset-x-0 bottom-0 mx-auto max-w-site px-5 pb-12 focus-within:opacity-100! sm:px-8 sm:pb-16"
        >
          <h1 className="font-ol-serif text-[clamp(3.5rem,2rem+6vw,8rem)] leading-[0.95] italic">
            Riservato.
            <span className="sr-only"> Osteria Lumi, Italian restaurant in Kuala Lumpur</span>
          </h1>
          <p className="mt-4 max-w-md text-lg text-ol-cream/90">
            A table is waiting. Wood-fired pizza, fresh pasta and a long evening with good company.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#visit"
              className="rounded-full bg-ol-rose px-6 py-3 text-sm font-semibold tracking-wide text-ol-night hover:bg-ol-cream"
            >
              Book a table
            </a>
            <a
              href="#menu"
              className="rounded-full border border-ol-cream/60 px-6 py-3 text-sm font-semibold tracking-wide hover:bg-ol-cream hover:text-ol-night"
            >
              View menu
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
