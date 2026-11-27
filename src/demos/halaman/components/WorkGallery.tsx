"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { projects } from "../content";
import { useMediaQuery } from "@/demos/shared/useMediaQuery";

const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * Selected work. On large screens (with motion allowed) the section pins and vertical scrolling
 * moves the strip sideways. Everywhere else it is a native, swipeable scroll-snap strip.
 */
export function WorkGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const pin = useMediaQuery(PIN_QUERY);
  const [distance, setDistance] = useState(0);
  const dist = useMotionValue(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!pin || !track) return;
    const measure = () => {
      const d = Math.max(0, track.scrollWidth - window.innerWidth);
      dist.set(d);
      setDistance(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pin, dist]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * dist.get());
  const pinned = pin && distance > 0;

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="hl-work"
      className="relative scroll-mt-16"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        className={
          pinned ? "sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden" : "py-20 sm:py-28"
        }
      >
        <div className="mx-auto flex w-full max-w-site items-end justify-between gap-6 px-5 sm:px-8">
          <h2 id="hl-work" className="text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-none tracking-[-0.04em]">
            Selected <span className="font-hl-serif font-normal italic">work</span>
          </h2>
          <p className="hidden max-w-xs text-sm text-hl-muted sm:block">
            Concept projects for this demo. Photography is illustrative and does not show real Halaman work.
          </p>
        </div>

        <div className={pinned ? "mt-10" : "mt-10 snap-x snap-mandatory overflow-x-auto pb-4 [scrollbar-width:thin]"}>
          <motion.ul
            ref={trackRef}
            style={pinned ? { x } : undefined}
            className="flex w-max gap-5 px-5 sm:gap-8 sm:px-8"
          >
            {projects.map((p, i) => (
              <li key={p.title} className="group w-[80vw] shrink-0 snap-start sm:w-[56vw] lg:w-[40vw]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-hl-line">
                  <Image
                    src={p.photo.src}
                    alt={p.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, (min-width: 640px) 56vw, 80vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-hl-line pt-4">
                  <h3 className="text-2xl tracking-[-0.02em]">
                    <span className="mr-3 font-hl-serif text-lg text-hl-clay italic" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {p.title}
                  </h3>
                  <p className="shrink-0 text-sm text-hl-muted">{p.year}</p>
                </div>
                <p className="mt-1 text-sm text-hl-muted">
                  {p.type} · {p.location}
                </p>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
