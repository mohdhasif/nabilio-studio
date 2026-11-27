"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { REDUCED_MOTION, useMediaQuery } from "@/demos/shared/useMediaQuery";
import type { Photo } from "../content";

/** A photo that is wiped into view from the bottom as it scrolls up the screen. */
export function WipeImage({ photo, className }: { photo: Photo; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useMediaQuery(REDUCED_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 0.75"] });
  const hidden = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const clipPath = useMotionTemplate`inset(${hidden}% 0 0 0)`;
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div className="relative h-full w-full overflow-hidden" style={still ? undefined : { clipPath }}>
        <motion.div className="absolute inset-0" style={still ? undefined : { scale }}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
