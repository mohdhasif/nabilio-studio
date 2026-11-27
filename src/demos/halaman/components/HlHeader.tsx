import { brand, nav } from "../content";

/** Minimal sticky header; links jump to sections of the single-page demo. */
export function HlHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-hl-line/70 bg-hl-stone/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="text-xl font-semibold tracking-tight">{brand.name}</span>
          <span className="hidden font-hl-serif text-lg text-hl-muted italic sm:inline">studio</span>
        </a>
        <nav aria-label="Halaman Studio">
          <ul className="flex items-center gap-1 text-sm">
            {nav.map((item) => (
              <li key={item.href} className="hidden md:block">
                <a
                  href={item.href}
                  className="rounded-full px-3 py-2 text-hl-muted transition-colors hover:text-hl-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="ml-2 inline-flex rounded-full bg-hl-ink px-4 py-2 font-medium text-hl-stone transition-colors hover:bg-hl-clay"
              >
                Start a project
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
