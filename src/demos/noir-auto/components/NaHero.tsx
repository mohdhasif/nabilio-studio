"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform, type MotionStyle } from "motion/react";
import { REDUCED_MOTION, useMediaQuery } from "@/demos/shared/useMediaQuery";
import { photos } from "../content";

// A spotlight that widens from nothing; --r is the lit radius in percent.
const SPOTLIGHT = "radial-gradient(circle at 62% 64%, #000 calc(var(--r) * 1%), transparent calc(var(--r) * 1% + 30%))";

/**
 * Pinned hero: the screen starts black, a spotlight slowly finds the car, the image sharpens,
 * a band of light sweeps across the paint and the booking call to action arrives.
 * With reduced motion the car is simply shown, fully lit.
 */
export function NaHero() {
  const ref = useRef<HTMLElement>(null);
  const still = useMediaQuery(REDUCED_MOTION);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const r = useTransform(p, [0, 0.5], [0, 110]);
  const brightness = useTransform(p, [0, 0.5], [0.35, 1]);
  const blur = useTransform(p, [0, 0.45], [10, 0]);
  const filter = useMotionTemplate`brightness(${brightness}) blur(${blur}px)`;
  const scale = useTransform(p, [0, 0.7], [1.3, 1]);
  const sweepX = useTransform(p, [0.5, 0.78], ["-120%", "120%"]);
  const line2 = useTransform(p, [0.12, 0.3], [0, 1]);
  const ctaOpacity = useTransform(p, [0.75, 0.9], [0, 1]);
  const hintOpacity = useTransform(p, [0, 0.08], [1, 0]);

  return (
    <section id="top" ref={ref} aria-label="Introduction" className={still ? "relative" : "relative h-[320svh]"}>
      <div className="sticky top-14 h-[calc(100svh-3.5rem)] min-h-[32rem] overflow-hidden bg-na-black">
        <motion.div
          className="absolute inset-0"
          style={still ? undefined : ({ "--r": r, maskImage: SPOTLIGHT, filter, scale } as MotionStyle)}
        >
          <Image
            src={photos.hero.src}
            alt={photos.hero.alt}
            fill
            sizes="100vw"
            placeholder="blur"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[60%_70%]"
          />
          {!still && (
            <motion.div
              aria-hidden
              style={{ x: sweepX }}
              className="absolute inset-0 bg-[linear-gradient(105deg,transparent_42%,rgba(255,255,255,0.35)_50%,transparent_58%)] mix-blend-overlay"
            />
          )}
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-r from-na-black/80 via-na-black/20 to-transparent" />

        <div className="relative mx-auto flex h-full max-w-site flex-col justify-between px-5 py-10 sm:px-8 sm:py-14">
          <h1 className="font-na-display text-[clamp(3rem,1.5rem+6.5vw,8rem)] leading-[0.88] font-extrabold tracking-[-0.03em] text-na-text uppercase">
            Arrive
            <motion.span style={still ? undefined : { opacity: line2 }} className="block">
              immaculate.
            </motion.span>
            <span className="sr-only"> Noir Auto Studio, car detailing in Kuala Lumpur</span>
          </h1>

          <div className="flex items-end justify-between gap-6">
            <motion.div
              style={still ? undefined : { opacity: ctaOpacity }}
              className="max-w-sm focus-within:opacity-100!"
            >
              <p className="text-na-text/90">
                Paint correction, ceramic coating and detailing for cars that deserve more than a car wash.
              </p>
              <a
                href="#book"
                className="mt-6 inline-flex bg-na-text px-6 py-3 font-na-display text-sm font-bold tracking-[0.15em] text-na-black uppercase hover:bg-na-gold"
              >
                Book a detail
              </a>
            </motion.div>
            {!still && (
              <motion.p
                aria-hidden
                style={{ opacity: hintOpacity }}
                className="text-xs tracking-[0.3em] text-na-muted uppercase"
              >
                Scroll to reveal
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
