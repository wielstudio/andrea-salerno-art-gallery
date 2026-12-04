import Image from "next/image";
import { isPortrait, ratioOf, thumbOf, type ProductId, type StickerShape, type TshirtColor } from "@/lib/shop";
import { SITE } from "@/lib/site";
import FramedArt from "./FramedArt";

/** CSS mockup of each product with the artwork applied. `compact` shrinks fixed-size mockups for cards. */
export default function ProductPreview({
  productId,
  image,
  alt = "",
  compact = false,
  shape = "square",
  color = "black",
}: {
  productId: ProductId;
  image: string | null;
  alt?: string;
  compact?: boolean;
  shape?: StickerShape;
  color?: TshirtColor;
}) {
  const src = image && compact ? thumbOf(image) : image;
  const art = src ? (
    <Image src={src} alt={alt} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
  ) : null;
  const artDecorative = src ? (
    <Image src={src} alt="" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
  ) : null;
  // Fixed-size mockups (mug, tee, tote...) are enlarged on the product page.
  const grow = compact ? "scale-[0.8]" : "scale-[1.5] lg:scale-[1.75]";

  switch (productId) {
    case "print":
      return (
        <div className="relative aspect-[4/5] w-3/4 border-[12px] border-white bg-white shadow-xl ring-1 ring-neutral-300">
          <div className="relative h-full w-full">{art}</div>
        </div>
      );
    case "download":
      return (
        <div className="relative aspect-[4/5] w-3/4 shadow-lg">
          {art}
          <span className="absolute bottom-2 right-2 bg-black px-2 py-1 text-[10px] uppercase tracking-widest text-white">
            300 DPI
          </span>
        </div>
      );
    case "sticker":
      return (
        // Die-cut look: thick white margin, thin hand-drawn-style contour and a soft shadow.
        <div
          className={`rotate-[-4deg] bg-white p-[6px] shadow-[0_0_0_1.5px_rgba(0,0,0,0.35),0_8px_18px_rgba(0,0,0,0.22)] ${
            shape === "rect"
              ? "aspect-[4/3] w-3/4 rounded-[13px_17px_14px_18px]"
              : "aspect-square w-3/5 rounded-[15px_12px_17px_13px]"
          }`}
        >
          <div className={`relative h-full w-full overflow-hidden ${shape === "rect" ? "rounded-[9px_12px_10px_13px]" : "rounded-[10px_8px_12px_9px]"}`}>
            {art}
          </div>
        </div>
      );
    case "mug":
      return (
        <div className={`relative flex items-center ${grow}`}>
          <div className="relative h-48 w-44 overflow-hidden rounded-b-3xl rounded-t-md bg-white shadow-lg ring-1 ring-neutral-300">
            {art}
          </div>
          <div className="-ml-1 h-24 w-12 rounded-r-full border-[10px] border-l-0 border-neutral-200" />
        </div>
      );
    case "tshirt":
      return (
        // The wrapper carries the drop-shadow because clip-path would cut it off (keeps white tees visible).
        <div className={`[filter:drop-shadow(0_1px_1.5px_rgba(0,0,0,0.35))_drop-shadow(0_8px_10px_rgba(0,0,0,0.12))] ${grow}`}>
          <div
            className={`relative flex h-72 w-64 items-start justify-center [clip-path:polygon(25%_0,38%_6%,62%_6%,75%_0,100%_18%,86%_36%,76%_30%,76%_100%,24%_100%,24%_30%,14%_36%,0_18%)] ${
              { black: "bg-neutral-900", white: "bg-white", gray: "bg-neutral-400" }[color]
            }`}
          >
            <div className="relative mt-16 h-28 w-24 overflow-hidden">{art}</div>
          </div>
        </div>
      );
    case "tote":
      return (
        <div className={`relative flex flex-col items-center ${grow}`}>
          <div className="-mb-1 h-16 w-24 rounded-t-full border-[6px] border-b-0 border-[#d8cfc0]" />
          <div className="relative flex h-60 w-52 items-center justify-center bg-[#eadfce] shadow-lg">
            <div className="relative h-32 w-28 overflow-hidden">{art}</div>
          </div>
        </div>
      );
    case "wallpaper":
      return (
        <div className={`relative flex items-end gap-4 ${grow}`}>
          <div className="relative aspect-video w-60 overflow-hidden border-[5px] border-neutral-900 bg-neutral-900 shadow-xl">
            {art}
          </div>
          <div className="relative aspect-[9/19] w-20 overflow-hidden rounded-xl border-[4px] border-neutral-900 bg-neutral-900 shadow-xl">
            {artDecorative}
          </div>
        </div>
      );
    case "stickersheet":
      return (
        <div className="grid aspect-[3/4] w-2/3 grid-cols-3 gap-2 bg-white p-3 shadow-lg ring-1 ring-neutral-300">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="relative overflow-hidden rounded-lg bg-neutral-200">
              {src && <Image src={src} alt={i === 0 ? alt : ""} fill sizes="60px" className="object-cover" />}
            </span>
          ))}
        </div>
      );
    case "original":
      return (
        <div className={isPortrait(image) ? (compact ? "w-[68%]" : "w-3/5") : "w-[88%]"}>
          {src && (
            <FramedArt
              image={src}
              alt={alt}
              frame="oak"
              ratio={(image && ratioOf(image)) || (isPortrait(image) ? "2 / 3" : "3 / 2")}
              frameWidth={12}
              matWidth={18}
              sizes="480px"
            />
          )}
        </div>
      );
    case "xmascard":
      return (
        // The artwork is the whole card: edge to edge, no margin or caption.
        <div className="relative aspect-[5/7] w-3/5 overflow-hidden shadow-xl ring-1 ring-black/10">{art}</div>
      );
    case "magnet":
      return (
        <div className="relative aspect-square w-3/5 overflow-hidden rounded-lg shadow-[0_6px_14px_rgba(0,0,0,.35)] ring-1 ring-black/10">
          {art}
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-white/35 via-transparent to-black/10" />
        </div>
      );
    case "lighter":
      return (
        <div className={`flex flex-col items-center ${grow}`}>
          <div className="h-10 w-16 rounded-t-md bg-gradient-to-r from-neutral-400 via-neutral-100 to-neutral-400 shadow" />
          <div className="relative h-44 w-16 overflow-hidden rounded-b-md shadow-lg ring-1 ring-black/10">
            {art}
            <span aria-hidden="true" className="absolute inset-y-0 left-1 w-2 bg-white/30" />
          </div>
        </div>
      );
    case "commission":
      return (
        <div className="flex aspect-[4/5] w-3/4 flex-col items-center justify-center gap-3 border border-dashed border-neutral-500 bg-white p-6 text-center shadow-lg">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 fill-none stroke-current" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1Z" />
            <path d="M14.5 6.5l3 3" />
          </svg>
          <span className="text-[10px] uppercase tracking-[0.3em]">1 / 1</span>
        </div>
      );
    case "giftcard":
      return (
        <div className="flex aspect-[1.6/1] w-3/4 flex-col justify-between bg-black p-5 text-white shadow-xl">
          <span className="text-xs font-light tracking-[0.2em]">{SITE.brand}</span>
          <span className="text-[10px] uppercase tracking-[0.3em]">Gift card</span>
        </div>
      );
    case "subscription":
      return (
        <div className="flex aspect-[1.6/1] w-3/4 flex-col justify-between border border-black bg-white p-5 shadow-xl">
          <span className="text-xs font-light tracking-[0.2em]">{SITE.brand}</span>
          <span className="text-[10px] uppercase tracking-[0.3em]">Patreon</span>
        </div>
      );
  }
}
