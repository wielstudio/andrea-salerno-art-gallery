import Image from "next/image";
import SignatureWatermark from "./SignatureWatermark";

export type FrameStyle = "none" | "black" | "white" | "oak" | "walnut" | "gold";

type Palette = { base: string; light: string; dark: string };

const WOOD = (c1: string, c2: string, angle: number) =>
  `repeating-linear-gradient(${angle}deg, ${c1} 0 3px, ${c2} 3px 5px, ${c1} 5px 9px, ${c2} 9px 10px)`;

/** Side shading is layered on top of `base`, so every side reads as lit from the top-left. */
const PALETTES: Record<Exclude<FrameStyle, "none">, { top: Palette; side: Palette; wood?: [string, string] }> = {
  black: { top: pal("#1c1c1c"), side: pal("#141414") },
  white: { top: pal("#f6f6f4"), side: pal("#ecece9") },
  gold: { top: pal("#c9a24a"), side: pal("#b58c35") },
  oak: { top: pal("#cfa96d"), side: pal("#c29d62"), wood: ["#cfa96d", "#bf9758"] },
  walnut: { top: pal("#5f3d27"), side: pal("#533420"), wood: ["#5f3d27", "#4a2f1d"] },
};

function pal(base: string): Palette {
  return { base, light: "rgba(255,255,255,.16)", dark: "rgba(0,0,0,.28)" };
}

const shade = (rgba: string) => `linear-gradient(${rgba}, ${rgba})`;

/**
 * Digital picture frame rendered in CSS: four mitred bars (clip-path), optional wood grain,
 * a mat (passe-partout) and an inner bevel/shadow that sits over the artwork's edges.
 */
export default function FramedArt({
  image,
  alt = "",
  frame = "black",
  mat = true,
  ratio = "4 / 5",
  frameWidth = 18,
  matWidth = 26,
  sizes = "(min-width:1024px) 30vw, 90vw",
  priority = false,
}: {
  image: string;
  alt?: string;
  frame?: FrameStyle;
  mat?: boolean;
  ratio?: string;
  frameWidth?: number;
  matWidth?: number;
  sizes?: string;
  priority?: boolean;
}) {
  if (frame === "none") {
    return (
      <div className="relative w-full shadow-lg" style={{ aspectRatio: ratio }}>
        <Image src={image} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
        <SignatureWatermark size="sm" />
      </div>
    );
  }

  const p = PALETTES[frame];
  const W = frameWidth;
  const bar = (side: "top" | "right" | "bottom" | "left") => {
    const horizontal = side === "top" || side === "bottom";
    const tone = horizontal ? p.top : p.side;
    const overlay = { top: tone.light, left: "rgba(255,255,255,.07)", right: "rgba(0,0,0,.16)", bottom: tone.dark }[side];
    const grain = p.wood ? WOOD(p.wood[0], p.wood[1], horizontal ? 90 : 0) : undefined;
    const clip = {
      top: `polygon(0 0, 100% 0, calc(100% - ${W}px) 100%, ${W}px 100%)`,
      bottom: `polygon(${W}px 0, calc(100% - ${W}px) 0, 100% 100%, 0 100%)`,
      left: `polygon(0 0, 100% ${W}px, 100% calc(100% - ${W}px), 0 100%)`,
      right: `polygon(0 ${W}px, 100% 0, 100% 100%, 0 calc(100% - ${W}px))`,
    }[side];
    const pos = {
      top: { top: 0, left: 0, right: 0, height: W },
      bottom: { bottom: 0, left: 0, right: 0, height: W },
      left: { top: 0, bottom: 0, left: 0, width: W },
      right: { top: 0, bottom: 0, right: 0, width: W },
    }[side];
    return (
      <span
        key={side}
        aria-hidden="true"
        className="absolute"
        style={{
          ...pos,
          clipPath: clip,
          background: `${shade(overlay)}, ${grain ?? shade(tone.base)}, ${tone.base}`,
        }}
      />
    );
  };

  return (
    <div
      className="relative w-full"
      style={{
        padding: W,
        // soft drop shadow so the frame lifts off the wall
        filter: "drop-shadow(0 14px 18px rgba(0,0,0,.28)) drop-shadow(0 2px 3px rgba(0,0,0,.25))",
      }}
    >
      {(["top", "right", "bottom", "left"] as const).map(bar)}

      {/* inner lip: thin dark line where the frame meets the mat/art */}
      <div
        className="relative"
        style={{
          padding: mat ? matWidth : 0,
          background: mat ? "#f5f2ec" : "transparent",
          boxShadow: `0 0 0 1px rgba(0,0,0,.35), inset 0 2px 5px rgba(0,0,0,.28), inset 0 0 0 1px rgba(0,0,0,.08)`,
        }}
      >
        <div className="relative w-full" style={{ aspectRatio: ratio }}>
          <Image src={image} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
          <SignatureWatermark size="sm" />
          {/* bevel + inner shadow drawn over the artwork's edges */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow: mat
                ? "inset 0 0 0 1px rgba(0,0,0,.45), inset 0 3px 8px rgba(0,0,0,.35)"
                : "inset 0 0 0 1px rgba(0,0,0,.5), inset 0 4px 12px rgba(0,0,0,.45), inset 0 -2px 8px rgba(0,0,0,.25)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
