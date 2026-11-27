import Image from "next/image";
import { DemoCredit } from "@/demos/shared/DemoNotice";
import { brand, nav, photos } from "../content";

export function OlHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ol-cream/10 bg-ol-night text-ol-cream">
      <div className="mx-auto grid h-14 max-w-site grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 sm:px-8">
        <nav aria-label="Osteria Lumi">
          <ul className="hidden gap-6 text-[0.6875rem] tracking-[0.2em] uppercase md:flex">
            {nav.slice(0, 3).map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-ol-rose">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#top" className="font-ol-serif text-2xl tracking-[0.2em] uppercase">
          {brand.name}
        </a>
        <a
          href="#visit"
          className="justify-self-end rounded-full border border-ol-cream/50 px-4 py-1.5 whitespace-nowrap text-[0.6875rem] tracking-[0.2em] uppercase hover:bg-ol-cream hover:text-ol-night"
        >
          Book a table
        </a>
      </div>
    </header>
  );
}

/** Closing scene and footer: "See you on Jalan Contoh." over the dining room. */
export function OlFooter() {
  return (
    <footer id="visit" className="scroll-mt-14 bg-ol-night text-ol-on-night-muted">
      <div className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden px-5 py-24 text-center">
        <Image
          src={photos.garden.src}
          alt={photos.garden.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-ol-night/70" />
        <div className="max-w-2xl text-ol-cream">
          <h2 className="font-ol-serif text-[clamp(2.75rem,1.6rem+4.4vw,6rem)] leading-none italic">
            See you on {brand.street}.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg text-ol-cream/90">
            Reservations open 30 days ahead. Walk-ins are always welcome at the bar.
          </p>
          <p className="mt-8 inline-block rounded-full bg-ol-rose px-6 py-3 text-sm font-semibold text-ol-night">
            Call {brand.phone} to book
          </p>
          <p className="mt-4 text-sm text-ol-cream/80">Demo only: this number and booking are not real.</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-site gap-10 px-5 py-14 text-sm sm:grid-cols-3 sm:px-8">
        <div>
          <p className="font-ol-serif text-3xl tracking-[0.2em] text-ol-cream uppercase">{brand.name}</p>
          <p className="mt-2">Osteria · since {brand.since}</p>
        </div>
        <div>
          <h3 className="text-xs tracking-[0.25em] text-ol-cream uppercase">
            Find us <span className="tracking-normal normal-case">(fictional)</span>
          </h3>
          <address className="mt-4 space-y-1 not-italic">
            {brand.address.map((l) => (
              <p key={l}>{l}</p>
            ))}
            <p className="pt-2">{brand.email}</p>
          </address>
        </div>
        <div>
          <h3 className="text-xs tracking-[0.25em] text-ol-cream uppercase">Hours</h3>
          <dl className="mt-4 space-y-2">
            {brand.hours.map((h) => (
              <div key={h.days}>
                <dt className="text-ol-cream">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-ol-cream/10">
        <div className="mx-auto flex max-w-site flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:justify-between sm:px-8">
          <p>
            Fictional restaurant for portfolio demonstration only. Photography from Unsplash (Unsplash License) is
            illustrative.
          </p>
          <DemoCredit className="shrink-0 [&_a]:text-ol-cream" />
        </div>
      </div>
    </footer>
  );
}
