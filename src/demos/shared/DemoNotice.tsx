import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  /** Sentence after "Portfolio demo." naming the fictional business. */
  children: React.ReactNode;
  /** Surface classes: background and base text colour. */
  className: string;
  /** Classes for the strong text and link. */
  strongClassName: string;
  /** Classes for the info icon. */
  iconClassName: string;
};

/** Always-visible notice that a demo is a fictional business, with a link back to the portfolio. */
export function DemoNotice({ children, className, strongClassName, iconClassName }: Props) {
  return (
    <aside aria-label="Demo notice" className={cn("text-xs sm:text-sm", className)}>
      <div className="mx-auto flex max-w-site flex-col gap-2 px-5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="flex items-start gap-2 sm:items-center">
          <Info className={cn("mt-px size-4 shrink-0 sm:mt-0", iconClassName)} aria-hidden />
          <span>
            <strong className={cn("font-semibold", strongClassName)}>Portfolio demo.</strong> {children}
          </span>
        </p>
        <Link
          href="/portfolio"
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 self-start font-semibold hover:underline sm:self-auto",
            strongClassName,
          )}
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Back to Nabilio Studio portfolio
        </Link>
      </div>
    </aside>
  );
}

/** Shared footer credit line for demos. */
export function DemoCredit({ className }: { className?: string }) {
  return (
    <p className={className}>
      Demo website designed &amp; built by{" "}
      <Link href="/" className="font-semibold underline-offset-4 hover:underline">
        Nabilio Studio
      </Link>
    </p>
  );
}
