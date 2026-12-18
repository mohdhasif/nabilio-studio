"use client";

import { ModelScene } from "@/components/interactive/ModelScene";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, ChevronLeft, ChevronRight, Plus, RotateCcw, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { REDUCED_MOTION, useMediaQuery } from "@/demos/shared/useMediaQuery";
import { BUNDLE_DISCOUNT, formatRM, looks, swatches, type Look } from "../content";
import { Figure, GarmentThumb } from "./Figure";

type Part = "top" | "bottom" | "shoes" | "cap";
type Overrides = Partial<Record<"top" | "bottom" | "shoes", string>>;

const partsOf = (l: Look): Part[] => (l.cap ? ["top", "bottom", "shoes", "cap"] : ["top", "bottom", "shoes"]);

/** Apply colour overrides chosen in "Make it yours" to a look. */
function dress(look: Look, o: Overrides): Look {
  return {
    ...look,
    top: { ...look.top, color: o.top ?? look.top.color },
    bottom: { ...look.bottom, color: o.bottom ?? look.bottom.color },
    shoes: { ...look.shoes, color: o.shoes ?? look.shoes.color },
  };
}

/**
 * The whole interactive shop: a carousel of looks, the items in the selected look with a bundle
 * price, a demo bag, and colour swatches that re-dress the figure live.
 */
export function LookStudio() {
  const [index, setIndex] = useState(0);
  const [overrides, setOverrides] = useState<Overrides>({});
  const [bag, setBag] = useState(0);
  const [status, setStatus] = useState("");
  const still = useMediaQuery(REDUCED_MOTION);
  const wide = useMediaQuery("(min-width: 768px)");

  const look = looks[index];
  const dressed = dress(look, overrides);
  const parts = partsOf(look);
  const total = parts.reduce((sum, p) => sum + (look[p]?.price ?? 0), 0);
  const slot = wide ? 190 : 130;

  const select = (i: number) => {
    setIndex((i + looks.length) % looks.length);
    setOverrides({});
  };
  const add = (count: number, what: string) => {
    setBag((b) => b + count);
    setStatus(`${what} added to the demo bag. Nothing is really bought on this demo.`);
  };

  return (
    <>
      <header id="top" className="sticky top-0 z-40 border-b border-bn-line bg-bn-bg/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-site items-center justify-between px-5 sm:px-8">
          <a href="#top" className="text-lg font-semibold tracking-[0.3em] uppercase">
            Benang
          </a>
          <nav aria-label="Benang" className="flex items-center gap-6 text-sm">
            <a href="#looks" className="hidden text-bn-muted hover:text-bn-ink sm:inline">
              Looks
            </a>
            <a href="#yours" className="hidden text-bn-muted hover:text-bn-ink sm:inline">
              Make it yours
            </a>
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="size-5" aria-hidden />
              <span className="sr-only">Demo bag, {bag} items</span>
              <span
                aria-hidden
                className="min-w-5 rounded-full bg-bn-ink px-1.5 text-center text-xs leading-5 text-white"
              >
                {bag}
              </span>
            </span>
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1">
        <section id="looks" aria-labelledby="bn-title" className="relative scroll-mt-14 overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bn-lilac/70 to-transparent" />
          <div className="relative mx-auto grid max-w-site gap-10 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1.7fr_1fr] lg:pt-14">
            <div className="min-w-0">
              <h1 id="bn-title" className="text-[clamp(2.5rem,1.6rem+3vw,4rem)] font-light tracking-[-0.03em]">
                Try the Look.
              </h1>
              <p className="mt-2 text-bn-muted">Pick a look, see every piece, then make it yours.</p>

              {/* Carousel */}
              <div
                className="relative mt-8 h-[22rem] overflow-hidden sm:h-[28rem]"
                role="group"
                aria-roledescription="carousel"
                aria-label="Looks"
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") select(index + 1);
                  if (e.key === "ArrowLeft") select(index - 1);
                }}
              >
                <motion.ul
                  className="absolute top-0 left-1/2 flex h-full"
                  animate={{ x: -(index + 0.5) * slot }}
                  initial={false}
                  transition={still ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 22 }}
                >
                  {looks.map((l, i) => {
                    const active = i === index;
                    return (
                      <li key={l.id} style={{ width: slot }} className="flex h-full justify-center">
                        <button
                          type="button"
                          onClick={() => select(i)}
                          aria-pressed={active}
                          aria-label={`Look ${i + 1} of ${looks.length}: ${l.name}`}
                          className="h-full"
                        >
                          <motion.span
                            className="block h-full"
                            animate={{ scale: active ? 1 : 0.72, opacity: active ? 1 : 0.45 }}
                            transition={still ? { duration: 0 } : { duration: 0.45 }}
                            style={{ transformOrigin: "50% 100%" }}
                          >
                            <Figure outfit={active ? dressed : l} className="h-full w-auto" />
                          </motion.span>
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <p aria-live="polite" className="text-sm">
                  <span className="text-bn-muted">
                    {String(index + 1).padStart(2, "0")} / {String(looks.length).padStart(2, "0")}
                  </span>{" "}
                  <span className="font-medium">{look.name}</span>
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => select(index - 1)}
                    aria-label="Previous look"
                    className="grid size-11 place-items-center rounded-full border border-bn-line bg-white hover:border-bn-ink"
                  >
                    <ChevronLeft className="size-5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => select(index + 1)}
                    aria-label="Next look"
                    className="grid size-11 place-items-center rounded-full border border-bn-line bg-white hover:border-bn-ink"
                  >
                    <ChevronRight className="size-5" aria-hidden />
                  </button>
                </div>
              </div>
            </div>

            {/* In this look */}
            <aside
              aria-labelledby="bn-in-look"
              className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.35)]"
            >
              <div className="flex items-baseline justify-between">
                <h2 id="bn-in-look" className="text-sm font-medium">
                  In this look
                </h2>
                <p className="text-xs text-bn-muted">{parts.length} pieces</p>
              </div>
              <ModelScene kind="shirt" label="Interactive 3D garment colour preview" color={dressed.top.color} className="model-compact mt-3" />
              <ul className="mt-4 divide-y divide-bn-line">
                {parts.map((p) => {
                  const g = dressed[p]!;
                  return (
                    <li key={p} className="flex items-center gap-4 py-4">
                      <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-bn-bg p-2">
                        <GarmentThumb outfit={dressed} part={p} className="size-full" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{g.name}</span>
                        <span className="block text-sm text-bn-muted">{formatRM(g.price)}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => add(1, g.name)}
                        aria-label={`Add ${g.name} to bag`}
                        className="grid size-9 shrink-0 place-items-center rounded-full border border-bn-line hover:border-bn-ink"
                      >
                        <Plus className="size-4" aria-hidden />
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-2 flex items-baseline justify-between border-t border-bn-line pt-4">
                <p className="text-sm">
                  Complete the look
                  <span className="block text-xs text-bn-muted">Save {BUNDLE_DISCOUNT * 100}% on all pieces</span>
                </p>
                <p className="text-right">
                  <s className="block text-xs text-bn-muted">{formatRM(total)}</s>
                  <span className="font-semibold">{formatRM(total * (1 - BUNDLE_DISCOUNT))}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => add(parts.length, `The full ${look.name} look`)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-bn-ink py-3.5 text-sm font-medium text-white hover:bg-black"
              >
                Add full look to bag
              </button>
              <p role="status" className="mt-3 flex min-h-10 items-start gap-2 text-xs text-bn-muted">
                {status && <Check className="mt-px size-3.5 shrink-0" aria-hidden />}
                {status}
              </p>
            </aside>
          </div>
        </section>

        {/* Make it yours */}
        <section id="yours" aria-labelledby="bn-yours" className="scroll-mt-14 bg-white">
          <div className="mx-auto grid max-w-site items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
            <Figure outfit={dressed} className="mx-auto h-[26rem] w-auto sm:h-[32rem]" />
            <div>
              <h2 id="bn-yours" className="text-[clamp(2.25rem,1.5rem+2.6vw,3.5rem)] font-light tracking-[-0.03em]">
                Make it yours.
              </h2>
              <p className="mt-3 max-w-md text-bn-muted">
                Every piece comes in more colours. Change them here and the {look.name} look updates as you go.
              </p>
              {(["top", "bottom", "shoes"] as const).map((part) => (
                <fieldset key={part} className="mt-8">
                  <legend className="text-sm font-medium">
                    {part === "top" ? "Top" : part === "bottom" ? "Bottoms" : "Shoes"}
                    <span className="ml-2 font-normal text-bn-muted">{dressed[part].name.split(" — ")[0]}</span>
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {swatches[part].map((sw) => {
                      const selected = dressed[part].color === sw.hex;
                      return (
                        <button
                          key={sw.hex}
                          type="button"
                          onClick={() => setOverrides((o) => ({ ...o, [part]: sw.hex }))}
                          aria-pressed={selected}
                          aria-label={sw.name}
                          title={sw.name}
                          className={cn(
                            "size-10 rounded-full border border-black/15 ring-offset-2 transition-shadow",
                            selected && "ring-2 ring-bn-ink",
                          )}
                          style={{ backgroundColor: sw.hex }}
                        />
                      );
                    })}
                  </div>
                </fieldset>
              ))}
              <button
                type="button"
                onClick={() => setOverrides({})}
                className="mt-8 inline-flex items-center gap-2 text-sm text-bn-muted underline-offset-4 hover:text-bn-ink hover:underline"
              >
                <RotateCcw className="size-4" aria-hidden />
                Reset to original colours
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
