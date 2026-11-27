import Image from "next/image";
import { services } from "../content";

/** Dark services section: each card sticks a little lower than the last, so they stack as you scroll. */
export function ServicesStack() {
  return (
    <section id="services" aria-labelledby="hl-services" className="scroll-mt-16 bg-hl-ink text-hl-on-ink">
      <div className="mx-auto max-w-site px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <h2 id="hl-services" className="text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-none tracking-[-0.04em]">
            What we <span className="font-hl-serif font-normal italic">do</span>
          </h2>
          <p className="max-w-md text-lg text-hl-on-ink-muted md:justify-self-end">
            Three services that can be taken on their own or together, with one team accountable from start to finish.
          </p>
        </div>

        <ol className="mt-14 space-y-6">
          {services.map((s, i) => (
            <li
              key={s.number}
              className="sticky rounded-3xl border border-white/10 bg-hl-charcoal p-5 shadow-[0_-24px_48px_-24px_rgba(0,0,0,0.8)] sm:p-8"
              style={{ top: `calc(5.5rem + ${i * 1.75}rem)` }}
            >
              <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
                <div className="flex flex-col">
                  <p className="font-hl-serif text-2xl text-hl-clay-light italic">{s.number}</p>
                  <h3 className="mt-3 text-[clamp(1.75rem,1.3rem+1.8vw,3rem)] leading-tight tracking-[-0.03em]">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-hl-on-ink-muted">{s.description}</p>
                  <ul className="mt-8 grid gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm sm:grid-cols-2 lg:mt-auto">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span aria-hidden className="size-1.5 rounded-full bg-hl-clay-light" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-80">
                  <Image
                    src={s.photo.src}
                    alt={s.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
