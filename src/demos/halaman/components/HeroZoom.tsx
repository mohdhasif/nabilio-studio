"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { ArrowDown } from "lucide-react";
import { brand, photos } from "../content";
import { REDUCED_MOTION, useMediaQuery } from "@/demos/shared/useMediaQuery";

/**
 * Pinned hero: the photo starts as a framed card under the wordmark and opens to full-bleed
 * as the visitor scrolls, then the tagline fades in. With reduced motion the section is a
 * single static screen showing the framed photo and the tagline.
 */
// --hl-top matches the wordmark block: its line box (0.82 × font size) plus padding and caption.
const FRAME =
  "inset(calc(var(--hl-top) * (1 - var(--open))) calc(4% * (1 - var(--open))) calc(3% * (1 - var(--open))) calc(4% * (1 - var(--open))) round calc(28px * (1 - var(--open))))";

export function HeroZoom() {
  const ref = useRef<HTMLElement>(null);
  const still = useMediaQuery(REDUCED_MOTION);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // 0 = framed card under the wordmark, 1 = full-bleed. The frame geometry itself lives in CSS
  // (see FRAME), so the server-rendered first paint is already correct at every screen size.
  const open = useTransform(p, [0, 0.6], [0, 1]);
  const imageScale = useTransform(p, [0, 0.7], [1.2, 1]);

  const wordY = useTransform(p, [0, 0.5], ["0%", "-35%"]);
  const wordOpacity = useTransform(p, [0.1, 0.45], [1, 0]);
  const overlayOpacity = useTransform(p, [0.5, 0.8], [0, 1]);
  const taglineY = useTransform(p, [0.6, 0.9], [40, 0]);

  return (
    <section id="top" ref={ref} aria-label="Introduction" className={still ? "relative" : "relative h-[240svh]"}>
      <div className="sticky top-16 h-[calc(100svh-4rem)] min-h-[34rem] overflow-hidden [--hl-top:calc(0.82*clamp(4.5rem,19vw,15rem)+5.25rem)] sm:[--hl-top:calc(0.82*clamp(4.5rem,19vw,15rem)+6.25rem)]">
        <motion.div
          style={still ? undefined : { y: wordY, opacity: wordOpacity }}
          className="relative z-10 mx-auto max-w-site px-5 pt-6 sm:px-8 sm:pt-8"
        >
          <h1 className="text-[clamp(4.5rem,19vw,15rem)] leading-[0.82] font-medium tracking-[-0.06em]">
            {brand.name}
            <span className="sr-only">
              {" "}
              Studio — {brand.descriptor}, {brand.city}
            </span>
          </h1>
          <div aria-hidden className="mt-4 flex items-center justify-between text-sm text-hl-muted sm:mt-6">
            <span>
              {brand.descriptor} — {brand.city}
            </span>
            {!still && (
              <span className="inline-flex items-center gap-2">
                Scroll <ArrowDown className="size-4 animate-bounce" />
              </span>
            )}
          </div>
        </motion.div>

        <motion.div className="absolute inset-0" style={{ "--open": still ? 0 : open, clipPath: FRAME } as MotionStyle}>
          <motion.div className="absolute inset-0" style={still ? undefined : { scale: imageScale }}>
            <Image
              src={photos.hero.src}
              alt={photos.hero.alt}
              fill
              sizes="100vw"
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </motion.div>
          <motion.div
            style={{ opacity: still ? 1 : overlayOpacity }}
            className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent"
          />
          <motion.div
            style={still ? undefined : { opacity: overlayOpacity, y: taglineY }}
            className="absolute inset-x-0 bottom-0 mx-auto max-w-site px-5 pb-10 text-white sm:px-8 sm:pb-14"
          >
            <p className="max-w-3xl text-[clamp(2rem,1.2rem+3.4vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.03em]">
              Calm, honest homes <span className="font-hl-serif font-normal italic">made for the tropics.</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
