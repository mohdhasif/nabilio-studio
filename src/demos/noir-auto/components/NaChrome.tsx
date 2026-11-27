import Image from "next/image";
import { DemoCredit } from "@/demos/shared/DemoNotice";
import { brand, nav, photos } from "../content";

export function NaHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-na-line bg-na-black/90 text-na-text backdrop-blur">
      <div className="mx-auto flex h-14 max-w-site items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" className="font-na-display text-lg font-extrabold tracking-[0.35em] uppercase">
          {brand.name}
          <span className="ml-2 hidden text-[0.625rem] font-medium tracking-[0.3em] text-na-muted sm:inline">
            Auto Studio
          </span>
        </a>
        <nav aria-label="Noir Auto Studio">
          <ul className="flex items-center gap-6 text-xs tracking-[0.2em] uppercase">
            {nav.map((item) => (
              <li key={item.href} className="hidden md:block">
                <a href={item.href} className="text-na-muted hover:text-na-text">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#book"
                className="border border-na-text px-4 py-2 font-semibold hover:bg-na-text hover:text-na-black"
              >
                Book
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function NaFooter() {
  return (
    <footer id="book" className="scroll-mt-14 bg-na-black text-na-muted">
      <div className="relative isolate overflow-hidden">
        <Image
          src={photos.road.src}
          alt={photos.road.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          className="-z-10 object-cover grayscale"
        />
        <div className="absolute inset-0 -z-10 bg-na-black/75" />
        <div className="mx-auto max-w-site px-5 py-28 sm:px-8 sm:py-40">
          <h2 className="font-na-display text-[clamp(3rem,1.5rem+6vw,7.5rem)] leading-[0.88] font-extrabold tracking-[-0.03em] text-na-text uppercase">
            Book your
            <br />
            detail.
          </h2>
          <p className="mt-6 max-w-md text-lg text-na-text/85">
            Tell us your car, its colour and how it&rsquo;s used. We&rsquo;ll recommend a package and a date.
          </p>
          <dl className="mt-10 grid max-w-lg gap-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs tracking-[0.25em] uppercase">WhatsApp (fictional)</dt>
              <dd className="mt-1 font-na-display text-2xl font-bold text-na-text">{brand.phone}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.25em] uppercase">Email (fictional)</dt>
              <dd className="mt-1 text-lg text-na-text">{brand.email}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="border-t border-na-line">
        <div className="mx-auto flex max-w-site flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:justify-between sm:px-8">
          <p>
            Fictional detailing studio for portfolio demonstration only. Prices and contact details are not real. Stock
            photography from Unsplash (Unsplash License); cars shown are not customer cars.
          </p>
          <DemoCredit className="shrink-0 [&_a]:text-na-text" />
        </div>
      </div>
    </footer>
  );
}
