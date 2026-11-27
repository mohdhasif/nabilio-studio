import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brand, nav } from "../content";

/** Closing call to action, oversized wordmark and demo credits. */
export function HlFooter() {
  return (
    <footer id="contact" className="scroll-mt-16 overflow-hidden bg-hl-ink text-hl-on-ink-muted">
      <div className="mx-auto max-w-site px-5 pt-20 sm:px-8 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-[clamp(2.75rem,1.6rem+4.6vw,6rem)] leading-[0.95] tracking-[-0.045em] text-hl-on-ink">
              Let&rsquo;s build <span className="font-hl-serif font-normal italic">something lasting.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg">
              Every good space starts with a conversation. Tell us about your home, and we&rsquo;ll tell you how we can
              help.
            </p>
            <a
              href={`mailto:${brand.email}?subject=${encodeURIComponent("New project enquiry")}`}
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-hl-on-ink px-6 py-3.5 font-medium text-hl-ink transition-colors hover:bg-hl-clay-light"
            >
              Start a project
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm lg:pt-4">
            <nav aria-label="Halaman Studio footer">
              <h3 className="text-xs tracking-[0.2em] text-hl-on-ink uppercase">Explore</h3>
              <ul className="mt-5 space-y-2.5">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="hover:text-hl-on-ink">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h3 className="text-xs tracking-[0.2em] text-hl-on-ink uppercase">
                Contact <span className="tracking-normal normal-case">(fictional)</span>
              </h3>
              <address className="mt-5 space-y-2.5 not-italic">
                <p>{brand.email}</p>
                <p>{brand.phone}</p>
                <p>{brand.city}, Malaysia</p>
              </address>
            </div>
          </div>
        </div>
      </div>

      <p
        aria-hidden
        className="mt-20 text-center text-[24vw] leading-[0.75] font-medium tracking-[-0.07em] text-hl-on-ink select-none"
      >
        {brand.name}
      </p>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-site flex-col gap-3 px-5 py-6 text-xs sm:flex-row sm:justify-between sm:px-8">
          <p className="max-w-2xl">
            Fictional studio for portfolio demonstration only. Projects, figures and contact details are not real.
            Photography from{" "}
            <a
              href="https://unsplash.com/license"
              target="_blank"
              rel="noopener noreferrer"
              className="text-hl-on-ink underline underline-offset-4 hover:text-hl-clay-light"
            >
              Unsplash<span className="sr-only"> (opens in a new tab)</span>
            </a>
            , used under the Unsplash License, is illustrative.
          </p>
          <p className="shrink-0">
            Demo website designed &amp; built by{" "}
            <Link href="/" className="font-semibold text-hl-on-ink underline-offset-4 hover:underline">
              Nabilio Studio
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
