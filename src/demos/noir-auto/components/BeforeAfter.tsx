"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { photos } from "../content";

// Fine grain that stands in for dust and swirl haze on the "before" side.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

/**
 * Drag (or use the arrow keys on) the handle to compare a dull "before" with the finished paint.
 * The "before" is a simulated filter on the same photo, and the page says so.
 */
export function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <section id="results" aria-labelledby="na-results" className="scroll-mt-14 bg-na-black">
      <div className="mx-auto max-w-site px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2
            id="na-results"
            className="font-na-display text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-none font-extrabold text-na-text uppercase"
          >
            Before / After
          </h2>
          <p className="max-w-sm text-sm text-na-muted">
            Illustrative simulation on a stock photo. The &ldquo;before&rdquo; side is a filter, not a real customer
            car.
          </p>
        </div>

        <div className="relative mt-10 aspect-[4/5] overflow-hidden outline-offset-4 outline-na-gold select-none has-[input:focus-visible]:outline-2 sm:aspect-[16/10]">
          <Image
            src={photos.coupe.src}
            alt={photos.coupe.alt}
            fill
            sizes="(min-width: 1216px) 1152px, 100vw"
            placeholder="blur"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Image
              src={photos.coupe.src}
              alt=""
              fill
              sizes="(min-width: 1216px) 1152px, 100vw"
              className="object-cover [filter:grayscale(0.55)_sepia(0.3)_contrast(0.75)_brightness(0.8)_blur(0.6px)]"
            />
            <div className="absolute inset-0 opacity-60 mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
            <div className="absolute inset-0 bg-[#c8b89a]/15" />
          </div>

          <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: `${pos}%` }}>
            <span className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-white text-na-black shadow-lg">
              <MoveHorizontal className="size-5" />
            </span>
          </div>
          <span className="absolute top-4 left-4 bg-na-black/70 px-3 py-1 text-xs tracking-[0.2em] text-na-text uppercase">
            Before
          </span>
          <span className="absolute top-4 right-4 bg-na-black/70 px-3 py-1 text-xs tracking-[0.2em] text-na-text uppercase">
            After
          </span>

          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Compare before and after: slide to reveal more of the before side"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>
    </section>
  );
}
