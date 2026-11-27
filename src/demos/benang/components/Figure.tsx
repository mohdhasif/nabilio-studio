import type { Look } from "../content";

/**
 * Flat fashion illustration of a person wearing a look. Drawn on a 200 × 520 canvas so parts
 * can also be cropped out as product thumbnails (see GarmentThumb).
 */

type Part = "top" | "bottom" | "shoes" | "cap";
type Outfit = Pick<Look, "skin" | "hair" | "hairStyle" | "top" | "bottom" | "shoes" | "cap">;

const EDGE = "rgba(0,0,0,0.14)";
const SHADE = "rgba(0,0,0,0.16)";

/** Flip a path horizontally across the figure's centre line (x = 100). Handles H and x/y pairs. */
const mirror = (d: string) =>
  d
    .replace(/H(-?\d+(?:\.\d+)?)/g, (_, x: string) => `H${200 - Number(x)}`)
    .replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x: string, y: string) => `${200 - Number(x)} ${y}`);

function Top({ o }: { o: Outfit }) {
  const long = o.top.style !== "tee";
  const torso =
    o.top.style === "tee"
      ? "M62 122 Q100 110 138 122 L146 252 Q100 260 54 252 Z"
      : "M60 122 Q100 108 140 122 L150 262 Q100 270 50 262 Z";
  const sleeve = long
    ? "M62 124 Q46 130 42 160 L34 250 Q42 256 50 252 L58 170 Z"
    : "M62 124 Q46 128 40 150 L36 176 L56 180 L62 156 Z";
  return (
    <g stroke={EDGE} strokeWidth="1.2">
      <path d={sleeve} fill={o.top.color} />
      <path d={mirror(sleeve)} fill={o.top.color} />
      <path d={torso} fill={o.top.color} />
      {o.top.style === "hoodie" && (
        <>
          <path d="M70 120 Q100 98 130 120 Q100 136 70 120 Z" fill={SHADE} stroke="none" />
          <path d="M74 206 H126 L120 236 H80 Z" fill={SHADE} stroke="none" />
          <path d="M94 128 V158 M106 128 V158" stroke={SHADE} strokeWidth="2" />
        </>
      )}
      {o.top.style === "crew" && <path d="M86 116 Q100 126 114 116" fill="none" stroke={SHADE} strokeWidth="4" />}
      {o.top.style === "tee" && <path d="M88 115 Q100 124 112 115" fill="none" stroke={SHADE} strokeWidth="3" />}
    </g>
  );
}

function Arms({ o }: { o: Outfit }) {
  const arm = "M40 174 L34 250 Q42 256 50 252 L56 178 Z";
  return (
    <g fill={o.skin}>
      {o.top.style === "tee" && (
        <>
          <path d={arm} />
          <path d={mirror(arm)} />
        </>
      )}
      <circle cx="41" cy="259" r="7" />
      <circle cx="159" cy="259" r="7" />
    </g>
  );
}

function Bottom({ o }: { o: Outfit }) {
  const left = "M54 256 H100 L98 486 H46 Q44 380 54 256 Z";
  return (
    <g stroke={EDGE} strokeWidth="1.2">
      <path d={left} fill={o.bottom.color} />
      <path d={mirror(left)} fill={o.bottom.color} />
      <rect x="54" y="254" width="92" height="10" fill={SHADE} stroke="none" />
      <path d="M100 264 V330" stroke={SHADE} strokeWidth="2" />
      {o.bottom.style === "cargo" && (
        <>
          <rect x="44" y="330" width="20" height="34" rx="3" fill={SHADE} stroke="none" />
          <rect x="136" y="330" width="20" height="34" rx="3" fill={SHADE} stroke="none" />
        </>
      )}
    </g>
  );
}

function Shoes({ o }: { o: Outfit }) {
  const left = "M42 484 H98 Q100 500 92 503 H38 Q33 494 42 484 Z";
  return (
    <g stroke={EDGE} strokeWidth="1.2">
      <path d={left} fill={o.shoes.color} />
      <path d={mirror(left)} fill={o.shoes.color} />
      <path d="M38 498 H94 M106 498 H162" stroke={SHADE} strokeWidth="3" />
    </g>
  );
}

function Cap({ o }: { o: Outfit }) {
  if (!o.cap) return null;
  return (
    <g fill={o.cap.color} stroke={EDGE} strokeWidth="1.2">
      <path d="M76 68 Q76 40 100 40 Q124 40 124 68 Z" />
      <path d="M98 66 H140 Q142 74 122 74 H98 Z" />
    </g>
  );
}

function Head({ o }: { o: Outfit }) {
  return (
    <g>
      <rect x="92" y="96" width="16" height="24" fill={o.skin} />
      <ellipse cx="100" cy="76" rx="22" ry="26" fill={o.skin} />
      {!o.cap &&
        (o.hairStyle === "curly" ? (
          <g fill={o.hair}>
            {[
              [80, 64],
              [88, 54],
              [100, 50],
              [112, 54],
              [120, 64],
              [84, 72],
              [116, 72],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="9" />
            ))}
          </g>
        ) : (
          <path d="M77 72 Q78 46 100 46 Q123 46 123 72 Q116 58 100 59 Q85 58 77 72 Z" fill={o.hair} />
        ))}
    </g>
  );
}

export function FigureParts({ o, only }: { o: Outfit; only?: Part }) {
  if (only === "top") return <Top o={o} />;
  if (only === "bottom") return <Bottom o={o} />;
  if (only === "shoes") return <Shoes o={o} />;
  if (only === "cap") return <Cap o={o} />;
  return (
    <>
      <ellipse cx="100" cy="507" rx="72" ry="8" fill="rgba(0,0,0,0.08)" />
      <Bottom o={o} />
      <Shoes o={o} />
      {o.top.style === "tee" && <Arms o={o} />}
      <Top o={o} />
      {o.top.style !== "tee" && <Arms o={o} />}
      <Head o={o} />
      <Cap o={o} />
    </>
  );
}

export function Figure({ outfit, className }: { outfit: Outfit; className?: string }) {
  return (
    <svg viewBox="0 0 200 520" className={className} aria-hidden>
      <FigureParts o={outfit} />
    </svg>
  );
}

const CROPS: Record<Part, string> = {
  top: "22 96 156 176",
  bottom: "36 248 128 248",
  shoes: "28 470 144 44",
  cap: "70 34 76 46",
};

/** A single garment cropped out of the illustration, used as a product thumbnail. */
export function GarmentThumb({ outfit, part, className }: { outfit: Outfit; part: Part; className?: string }) {
  return (
    <svg viewBox={CROPS[part]} className={className} aria-hidden preserveAspectRatio="xMidYMid meet">
      <FigureParts o={outfit} only={part} />
    </svg>
  );
}
