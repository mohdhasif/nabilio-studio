import { Fragment } from "react";
import { marqueeWords } from "../content";

/** Endless strip of disciplines; the second copy makes the loop seamless and is hidden from assistive tech. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <p aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {marqueeWords.map((word) => (
        <Fragment key={word}>
          <span className="px-6 sm:px-10">{word}</span>
          <span aria-hidden className="font-hl-serif text-hl-clay">
            ✳
          </span>
        </Fragment>
      ))}
    </p>
  );

  return (
    <div className="overflow-hidden border-y border-hl-line py-6 text-[clamp(1.75rem,1.2rem+2.4vw,3.5rem)] font-medium tracking-[-0.03em] whitespace-nowrap sm:py-8">
      <div className="flex w-max animate-hl-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
