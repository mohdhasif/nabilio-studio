"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { photos } from "../content";
import { REDUCED_MOTION, useMediaQuery } from "@/demos/shared/useMediaQuery";

/** Full-width photo that drifts slower than the page, under a short design principle. */
export function ParallaxQuote() {
  const ref = useRef<HTMLElement>(null);
  const still = useMediaQuery(REDUCED_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} aria-label="Design principle" className="relative h-[85svh] min-h-[32rem] overflow-hidden">
      <motion.div style={still ? undefined : { y }} className="absolute -inset-y-[14%] inset-x-0">
        <Image
          src={photos.facade.src}
          alt={photos.facade.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative mx-auto flex h-full max-w-site items-end px-5 pb-12 sm:px-8 sm:pb-16">
        <blockquote className="max-w-4xl text-white">
          <p className="text-[clamp(2rem,1.2rem+3.4vw,4.5rem)] leading-[1.04] font-medium tracking-[-0.03em]">
            We design <span className="font-hl-serif font-normal italic">with</span> the climate, not against it.
          </p>
          <footer className="mt-6 text-sm text-white/80">Halaman Studio — design principle no. 1</footer>
        </blockquote>
      </div>
    </section>
  );
}
