"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import { REDUCED_MOTION, useMediaQuery } from "@/demos/shared/useMediaQuery";
import { burgerLayers, placeLayers, stackHeight, type Layer } from "./BurgerArt";

const GAP = 46; // extra space between layers when fully exploded

function ExplodedLayer({
  layer,
  baseY,
  index,
  count,
  spread,
}: {
  layer: Layer;
  baseY: number;
  index: number;
  count: number;
  spread: MotionValue<number>;
}) {
  // Layers move away from the middle of the stack, so the burger opens out in both directions.
  const offset = (index - (count - 1) / 2) * GAP;
  const y = useTransform(spread, (s) => baseY + offset * s);
  const labelOpacity = useTransform(spread, [0.55, 0.95], [0, 1]);
  return (
    <motion.g style={{ y }}>
      {layer.node}
      <motion.g style={{ opacity: labelOpacity }}>
        <line x1="408" x2="452" y1={layer.height / 2} y2={layer.height / 2} stroke="#f4b41a" strokeWidth="2" />
        <text x="462" y={layer.height / 2 + 9} className="fill-bb-cream font-bb-display text-[26px] uppercase">
          {layer.label}
        </text>
      </motion.g>
    </motion.g>
  );
}

/** "The Stack": a pinned section where the burger separates layer by layer and labels each one. */
export function BurgerExplode() {
  const ref = useRef<HTMLElement>(null);
  const still = useMediaQuery(REDUCED_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const animated = useTransform(scrollYProgress, [0.1, 0.65], [0, 1]);
  const exploded = useMotionValue(1);
  // With reduced motion the burger is shown fully exploded and labelled, without movement.
  const spread = still ? exploded : animated;

  const layers = burgerLayers({ patties: 2 }, "stack");
  const count = layers.length;
  const top = -((count - 1) / 2) * GAP;
  const height = stackHeight(layers) + (count - 1) * GAP;
  const placed = placeLayers(layers);

  return (
    <section
      id="stack"
      ref={ref}
      aria-labelledby="bb-stack"
      className={still ? "relative bg-bb-char py-20" : "relative h-[280svh] bg-bb-char"}
    >
      <div className={still ? "" : "sticky top-14 flex h-[calc(100svh-3.5rem)] items-center overflow-hidden"}>
        <div className="mx-auto grid w-full max-w-site items-center gap-6 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.6fr]">
          <div>
            <h2
              id="bb-stack"
              className="font-bb-display text-[clamp(3.5rem,2rem+6vw,8rem)] leading-[0.9] text-bb-cream uppercase"
            >
              The stack.
            </h2>
            <p className="mt-4 max-w-xs text-bb-on-char-muted">
              Nine layers, built in the same order every time. Here&rsquo;s what&rsquo;s inside the Bara Double.
            </p>
            {/* The labels are drawn inside the illustration, so list them for screen readers too. */}
            <ol className="sr-only">
              {layers.map((l) => (
                <li key={l.key}>{l.label}</li>
              ))}
            </ol>
          </div>
          {/* Keyed on `still` so the layers re-subscribe when the motion preference is known. */}
          <svg
            key={String(still)}
            viewBox={`-10 ${top - 10} 820 ${height + 20}`}
            className="max-h-[calc(100svh-9rem)] w-full"
            aria-hidden
          >
            {placed
              .map(({ layer: l, y: baseY }, i) => (
                <ExplodedLayer key={l.key} layer={l} baseY={baseY} index={i} count={count} spread={spread} />
              ))
              .reverse()}
          </svg>
        </div>
      </div>
    </section>
  );
}
