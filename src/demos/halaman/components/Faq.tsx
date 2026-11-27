import { Plus } from "lucide-react";
import { faqs } from "../content";

/** Native disclosure widgets: keyboard and screen-reader friendly with no JavaScript. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="hl-faq" className="scroll-mt-16 border-t border-hl-line">
      <div className="mx-auto grid max-w-site gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <h2 id="hl-faq" className="text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-none tracking-[-0.04em]">
          Questions <span className="font-hl-serif font-normal italic">&amp; answers</span>
        </h2>
        <div className="divide-y divide-hl-line border-y border-hl-line">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus
                  aria-hidden
                  className="size-5 shrink-0 text-hl-clay transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-xl pb-6 text-hl-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
