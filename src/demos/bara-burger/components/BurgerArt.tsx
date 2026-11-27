/**
 * Hand-drawn SVG burger, built from separate layers so it can be stacked, exploded or varied.
 * Coordinates use a 400-unit-wide burger; layers are listed top to bottom.
 */

export type BurgerVariant = {
  patties?: 1 | 2 | 3;
  cheese?: boolean;
  lettuce?: boolean;
  tomato?: boolean;
  sauce?: "bara" | "sambal";
};

export type Layer = { key: string; label: string; height: number; node: React.ReactNode };

const PATTY = 44;

function TopBun({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-bun`} cx="0.45" cy="0.25" r="0.85">
          <stop offset="0" stopColor="#f7b54d" />
          <stop offset="0.6" stopColor="#e08a27" />
          <stop offset="1" stopColor="#b5601a" />
        </radialGradient>
      </defs>
      <path
        d="M24 128 C24 52 110 4 200 4 C290 4 376 52 376 128 C376 140 366 146 352 146 H48 C34 146 24 140 24 128 Z"
        fill={`url(#${id}-bun)`}
      />
      <path
        d="M70 60 C110 26 170 16 214 18"
        stroke="#fbd08a"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      {[
        [120, 52, -20],
        [170, 34, 10],
        [230, 38, -8],
        [282, 58, 22],
        [150, 84, 30],
        [205, 72, -15],
        [258, 92, 5],
        [96, 98, -35],
        [312, 100, 35],
      ].map(([x, y, r]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="7" ry="3.6" fill="#fff4d6" transform={`rotate(${r} ${x} ${y})`} />
      ))}
    </>
  );
}

function Sauce({ color }: { color: string }) {
  return (
    <path
      d="M40 0 H360 C364 8 352 12 344 12 C336 24 326 24 322 12 C300 12 276 14 262 12 C254 26 240 26 236 12 C200 12 170 14 150 12 C142 22 128 22 124 12 C100 12 70 14 56 12 C48 12 36 8 40 0 Z"
      fill={color}
    />
  );
}

function Lettuce() {
  return (
    <path
      d="M14 14 C30 -2 46 22 64 8 C82 -6 98 20 118 8 C138 -4 154 20 174 8 C194 -4 210 20 230 8 C250 -4 266 20 286 8 C306 -4 322 20 342 8 C360 -2 374 20 388 12 C392 22 380 30 366 26 C350 34 334 24 318 30 C300 36 286 26 270 30 C252 36 238 26 220 30 C202 36 188 26 170 30 C152 36 138 26 120 30 C102 36 88 26 70 30 C52 36 38 26 24 28 C10 30 6 22 14 14 Z"
      fill="#6fb83f"
      stroke="#4f8f2a"
      strokeWidth="2"
    />
  );
}

function Tomato() {
  return (
    <>
      {[70, 200, 330].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="12" rx="66" ry="12" fill="#d8392b" />
          <ellipse cx={x} cy="10" rx="54" ry="7" fill="#f0614c" />
          <ellipse cx={x - 18} cy="10" rx="8" ry="3" fill="#ffd2a6" />
          <ellipse cx={x + 18} cy="10" rx="8" ry="3" fill="#ffd2a6" />
        </g>
      ))}
    </>
  );
}

function Cheese() {
  return (
    <path
      d="M18 0 H382 L376 10 H340 L330 30 L320 10 H250 L242 24 L234 10 H160 L148 34 L138 10 H70 L62 22 L54 10 H24 Z"
      fill="#f7bd22"
      stroke="#e0a10e"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  );
}

function Patty() {
  return (
    <>
      <rect x="20" y="0" width="360" height={PATTY} rx="22" fill="#5a2c18" />
      <path d="M44 10 C120 4 280 4 356 10" stroke="#7b4126" strokeWidth="6" strokeLinecap="round" fill="none" />
      {[
        [70, 26],
        [120, 32],
        [168, 22],
        [214, 30],
        [262, 24],
        [306, 32],
        [340, 22],
        [96, 18],
        [240, 16],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#3b1a0d" />
      ))}
    </>
  );
}

function BottomBun({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-heel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2a748" />
          <stop offset="1" stopColor="#bf6a1c" />
        </linearGradient>
      </defs>
      <path
        d="M30 0 H370 C380 0 386 8 384 18 C380 40 362 54 336 54 H64 C38 54 20 40 16 18 C14 8 20 0 30 0 Z"
        fill={`url(#${id}-heel)`}
      />
      <path d="M30 4 H370" stroke="#fbe2b5" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
    </>
  );
}

/** The burger as an ordered list of layers (top first). `id` keeps gradient ids unique per instance. */
export function burgerLayers(v: BurgerVariant, id: string): Layer[] {
  const { patties = 2, cheese = true, lettuce = true, tomato = true, sauce = "bara" } = v;
  const layers: Layer[] = [
    { key: "bun", label: "Toasted brioche bun", height: 146, node: <TopBun id={id} /> },
    {
      key: "sauce",
      label: sauce === "sambal" ? "Sambal mayo" : "Bara sauce",
      height: 14,
      node: <Sauce color={sauce === "sambal" ? "#c8321c" : "#f1d9a8"} />,
    },
  ];
  if (lettuce) layers.push({ key: "lettuce", label: "Crisp iceberg", height: 34, node: <Lettuce /> });
  if (tomato) layers.push({ key: "tomato", label: "Ripe tomato", height: 24, node: <Tomato /> });
  for (let i = 0; i < patties; i++) {
    if (cheese) layers.push({ key: `cheese-${i}`, label: "Melted cheese", height: 14, node: <Cheese /> });
    layers.push({ key: `patty-${i}`, label: "Smashed beef patty", height: PATTY, node: <Patty /> });
  }
  layers.push({ key: "heel", label: "Brioche heel", height: 54, node: <BottomBun id={id} /> });
  return layers;
}

/** Natural stacked height, with layers overlapping slightly like a real burger. */
export const OVERLAP = 6;
export function stackHeight(layers: Layer[]) {
  return layers.reduce((h, l) => h + l.height - OVERLAP, OVERLAP);
}

/** Each layer with its y position when the burger is assembled. */
export function placeLayers(layers: Layer[]): { layer: Layer; y: number }[] {
  const placed: { layer: Layer; y: number }[] = [];
  let y = 0;
  for (const layer of layers) {
    placed.push({ layer, y });
    y += layer.height - OVERLAP;
  }
  return placed;
}

/** Static, assembled burger. */
export function BurgerArt({
  variant = {},
  id,
  className,
  title,
}: {
  variant?: BurgerVariant;
  id: string;
  className?: string;
  title?: string;
}) {
  const layers = burgerLayers(variant, id);
  const total = stackHeight(layers);
  return (
    <svg
      viewBox={`0 -4 400 ${total + 8}`}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* Drawn bottom-up so upper layers overlap the ones beneath. */}
      {placeLayers(layers)
        .map(({ layer, y }) => (
          <g key={layer.key} transform={`translate(0 ${y})`}>
            {layer.node}
          </g>
        ))
        .reverse()}
    </svg>
  );
}
