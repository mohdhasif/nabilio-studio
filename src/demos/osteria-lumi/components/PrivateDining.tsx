"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { REDUCED_MOTION, useMediaQuery } from "@/demos/shared/useMediaQuery";
import { photos } from "../content";

const FRAME =
  "inset(calc(var(--k) * 18%) calc(var(--k) * 22%) calc(var(--k) * 18%) calc(var(--k) * 22%) round calc(var(--k) * 24px))";

/** A small framed photo of the private room that opens to full width as it scrolls into place. */
export function PrivateDining() {
  const ref = useRef<HTMLElement>(null);
  const still = useMediaQuery(REDUCED_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const k = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.7, 1], [0, 1]);

  return (
    <section id="private" ref={ref} aria-labelledby="ol-private" className="scroll-mt-14 bg-ol-paper py-6 sm:py-10">
      <motion.div
        className="relative mx-auto h-[85svh] min-h-[30rem] overflow-hidden"
        style={{ "--k": still ? 0 : k, clipPath: FRAME } as MotionStyle}
      >
        <Image
          src={photos.private.src}
          alt={photos.private.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ol-night/55" />
        <motion.div
          style={still ? undefined : { opacity: textOpacity }}
          className="absolute inset-0 grid place-items-center px-6 text-center text-ol-cream"
        >
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.3em] uppercase">Private dining</p>
            <h2 id="ol-private" className="mt-4 font-ol-serif text-[clamp(2.5rem,1.6rem+3vw,4.5rem)] leading-none">
              An intimate Italian evening
            </h2>
            <p className="mt-5 text-lg text-ol-cream/90">
              Our upstairs room seats up to 20 guests for birthdays, family dinners and company celebrations, with a set
              menu planned around you.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
