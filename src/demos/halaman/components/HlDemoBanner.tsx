import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";

/** Always-visible notice that this is a fictional demonstration site. */
export function HlDemoBanner() {
  return (
    <aside aria-label="Demo notice" className="bg-hl-ink text-xs text-hl-on-ink-muted sm:text-sm">
      <div className="mx-auto flex max-w-site flex-col gap-2 px-5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="flex items-start gap-2 sm:items-center">
          <Info className="mt-px size-4 shrink-0 text-hl-clay-light sm:mt-0" aria-hidden />
          <span>
            <strong className="font-semibold text-hl-on-ink">Portfolio demo.</strong> Halaman Studio is a fictional
            studio created by Nabilio Studio. Projects and details are not real.
          </span>
        </p>
        <Link
          href="/portfolio"
          className="inline-flex shrink-0 items-center gap-1.5 self-start font-semibold text-hl-on-ink hover:text-hl-clay-light sm:self-auto"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Back to Nabilio Studio portfolio
        </Link>
      </div>
    </aside>
  );
}
