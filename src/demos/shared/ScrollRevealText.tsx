"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { REDUCED_MOTION, useMediaQuery } from "@/demos/shared/useMediaQuery";

type WordProps = { word: string; progress: MotionValue<number>; range: [number, number]; from: string; to: string };

function Word({ word, progress, range, from, to }: WordProps) {
  const color = useTransform(progress, range, [from, to]);
  return <motion.span style={{ color }}>{word} </motion.span>;
}

type Props = {
  text: string;
  className?: string;
  /** Faded colour. Pick one with at least 3:1 contrast on the background (large text), so it stays readable. */
  from: string;
  /** Final colour. */
  to: string;
};

/** A statement whose words change colour one by one as it scrolls through the viewport. */
export function ScrollRevealText({ text, className, from, to }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = useMediaQuery(REDUCED_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  if (still) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word
          key={i}
          word={word}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          from={from}
          to={to}
        />
      ))}
    </p>
  );
}
