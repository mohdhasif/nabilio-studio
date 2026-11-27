"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import { REDUCED_MOTION, useMediaQuery } from "@/demos/shared/useMediaQuery";
import { BurgerArt } from "./BurgerArt";

/** Takeaway box whose lid swings open as it scrolls into view, lifting the burger and fries out. */
export function ComboBox() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useMediaQuery(REDUCED_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.55"] });
  const open = useMotionValue(1);
  const p = still ? open : scrollYProgress;

  return (
    <div ref={ref} className="relative mx-auto aspect-[5/4] w-full max-w-xl" aria-hidden>
      <Scene key={String(still)} p={p} />
    </div>
  );
}

function Scene({ p }: { p: MotionValue<number> }) {
  const lidRotate = useTransform(p, [0.2, 0.8], [0, -62]);
  const burgerY = useTransform(p, [0.35, 1], ["38%", "0%"]);
  const friesY = useTransform(p, [0.45, 1], ["40%", "4%"]);

  return (
    <>
      {/* Contents rise out of the box. */}
      <motion.div style={{ y: friesY }} className="absolute bottom-[34%] left-[8%] w-[30%]">
        <svg viewBox="0 0 120 150">
          {[14, 28, 42, 56, 70, 84, 98].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={i % 2 ? 4 : 14}
              width="12"
              height="90"
              rx="3"
              fill="#f4c43a"
              stroke="#d89a14"
              strokeWidth="2"
              transform={`rotate(${(i - 3) * 4} ${x + 6} 100)`}
            />
          ))}
          <path d="M8 70 H112 L100 148 H20 Z" fill="#c8231b" />
          <text x="60" y="118" textAnchor="middle" className="fill-bb-cream font-bb-display text-[22px]">
            FRIES
          </text>
        </svg>
      </motion.div>
      <motion.div style={{ y: burgerY }} className="absolute bottom-[34%] left-[36%] w-[56%]">
        <BurgerArt id="combo" variant={{ patties: 2 }} className="w-full drop-shadow-xl" />
      </motion.div>

      {/* Box front sits over the contents. */}
      <svg viewBox="0 0 500 400" className="absolute inset-0 h-full w-full">
        <path d="M30 220 H470 L450 390 H50 Z" fill="#a81c15" />
        <path d="M30 220 H470 L466 250 H34 Z" fill="#8a160f" />
        <circle cx="250" cy="312" r="46" fill="#f7efe1" />
        <text x="250" y="324" textAnchor="middle" className="fill-bb-red font-bb-display text-[34px]">
          BARA
        </text>
      </svg>
      {/* Lid hinges at the back edge. */}
      <motion.div
        style={{ rotateX: lidRotate, transformOrigin: "50% 100%", transformPerspective: 900 }}
        className="absolute inset-x-[6%] top-[33%] h-[22%]"
      >
        <svg viewBox="0 0 440 88" className="h-full w-full" preserveAspectRatio="none">
          <path d="M0 88 L18 0 H422 L440 88 Z" fill="#c8231b" />
          <path d="M60 40 H380" stroke="#f4b41a" strokeWidth="6" strokeDasharray="14 12" />
        </svg>
      </motion.div>
    </>
  );
}
