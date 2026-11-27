import type { Metadata } from "next";
import { DemoCredit, DemoNotice } from "@/demos/shared/DemoNotice";

export const metadata: Metadata = {
  title: { default: "Benang (Demo) — Try the Look", template: "%s | Benang (Demo)" },
  description:
    "Portfolio demonstration of an interactive streetwear shop for a fictional label, designed and developed by Nabilio Studio.",
  robots: { index: false, follow: true },
  openGraph: { siteName: "Nabilio Studio — Demo project" },
};

export default function BenangLayout({ children }: LayoutProps<"/demos/benang">) {
  return (
    <div className="flex flex-1 flex-col bg-bn-bg text-bn-ink">
      <DemoNotice className="bg-bn-ink text-white/75" strongClassName="text-white" iconClassName="text-bn-lilac">
        Benang is a fictional label created by Nabilio Studio. Products and prices are not real and nothing can be
        bought.
      </DemoNotice>
      {children}
      <footer className="border-t border-bn-line">
        <div className="mx-auto flex max-w-site flex-col gap-2 px-5 py-8 text-xs text-bn-muted sm:flex-row sm:justify-between sm:px-8">
          <p>Fictional streetwear label for portfolio demonstration only. Illustrations drawn for this demo.</p>
          <DemoCredit className="shrink-0 [&_a]:text-bn-ink" />
        </div>
      </footer>
    </div>
  );
}
