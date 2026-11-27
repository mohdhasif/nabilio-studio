"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { formatPrice, menu } from "../content";

/**
 * "Explore our menu": hovering, focusing or tapping a course opens its dishes and swaps the
 * photo beside it. Each course is a disclosure button, so it works with the keyboard and screen readers.
 */
export function MenuExplorer() {
  const [active, setActive] = useState(menu[0].id);
  const current = menu.find((m) => m.id === active) ?? menu[0];

  return (
    <section id="menu" aria-labelledby="ol-menu" className="scroll-mt-14 bg-ol-cream text-ol-night">
      <div className="grid lg:min-h-[calc(100svh-3.5rem)] lg:grid-cols-[1.15fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto">
          <AnimatePresence initial={false}>
            <motion.div
              key={current.id}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={current.photo.src}
                alt={current.photo.alt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col justify-center px-5 py-16 sm:px-12 lg:py-20">
          <p className="text-xs tracking-[0.3em] text-ol-rose-deep uppercase">La carta</p>
          <h2 id="ol-menu" className="mt-3 font-ol-serif text-[clamp(2.5rem,1.6rem+3vw,4.5rem)] leading-none">
            Explore our menu
          </h2>
          <p className="mt-4 text-ol-muted">Sample prices in MYR for this fictional demo.</p>

          <div className="mt-10 border-t border-ol-night/15">
            {menu.map((m) => {
              const selected = m.id === active;
              return (
                <div key={m.id} className="border-b border-ol-night/15">
                  <button
                    type="button"
                    aria-expanded={selected}
                    aria-controls={`ol-panel-${m.id}`}
                    onClick={() => setActive(m.id)}
                    onMouseEnter={() => setActive(m.id)}
                    onFocus={() => setActive(m.id)}
                    className="flex w-full items-baseline justify-between gap-4 py-5 text-left"
                  >
                    <span
                      className={cn(
                        "font-ol-serif text-3xl transition-colors sm:text-4xl",
                        selected ? "text-ol-night italic" : "text-ol-muted",
                      )}
                    >
                      {m.title}
                    </span>
                    <span className="text-sm text-ol-muted">{m.subtitle}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {selected && (
                      <motion.ul
                        id={`ol-panel-${m.id}`}
                        aria-label={`${m.title} dishes`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        {m.dishes.map((d) => (
                          <li key={d.name} className="flex items-baseline justify-between gap-6 pb-4">
                            <div>
                              <p className="font-medium">{d.name}</p>
                              <p className="text-sm text-ol-muted">{d.description}</p>
                            </div>
                            <p className="shrink-0 font-ol-serif text-lg">{formatPrice(d.price)}</p>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
