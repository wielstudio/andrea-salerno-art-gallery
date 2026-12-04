import Image from "next/image";
import { isPortrait, ratioOf, thumbOf, type ProductId, type StickerShape, type TshirtColor } from "@/lib/shop";
import { asset, SITE } from "@/lib/site";
import FramedArt from "./FramedArt";
import SignatureWatermark from "./SignatureWatermark";

/** CSS mockup of each product with the artwork applied. `compact` shrinks fixed-size mockups for cards. */
export default function ProductPreview({
  productId,
  image,
  alt = "",
  compact = false,
  eager = false,
  shape = "square",
  color = "black",
}: {
  productId: ProductId;
  image: string | null;
  alt?: string;
  compact?: boolean;
  eager?: boolean;
  shape?: StickerShape;
  color?: TshirtColor;
}) {
  const src = image && compact ? thumbOf(image) : image;
  const loading = eager ? "eager" : undefined;
  const art = src ? (
    <>
      <Image src={src} alt={alt} fill sizes="(min-width:1024px) 40vw, 90vw" loading={loading} className="object-cover" />
      <SignatureWatermark size={compact ? "xs" : "sm"} />
    </>
  ) : null;
  const artDecorative = src ? (
    <>
      <Image src={src} alt="" fill sizes="(min-width:1024px) 40vw, 90vw" loading={loading} className="object-cover" />
      <SignatureWatermark size="xs" />
    </>
  ) : null;
  // Fixed-size mockups (mug, tee, tote...) are enlarged on the product page.
  const grow = compact ? "scale-[0.8]" : "scale-[1.5] lg:scale-[1.75]";
  const workRatio = (image && ratioOf(image)) || "4 / 5";
  const isWide = (() => {
    const [w, h] = workRatio.split("/").map(Number);
    return w > h;
  })();

  switch (productId) {
    case "print":
      return (
        <div
          className={`relative border-[10px] border-white bg-white shadow-xl ring-1 ring-neutral-300 ${
            isWide ? "w-[82%]" : "h-[82%]"
          }`}
          style={{ aspectRatio: workRatio }}
        >
          <div className="relative h-full w-full bg-white">{art}</div>
        </div>
      );
    case "download":
      return (
        <div
          className={`relative bg-white shadow-lg ${isWide ? "w-[82%]" : "h-[82%]"}`}
          style={{ aspectRatio: workRatio }}
        >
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
    case "giftcard": {
      const cardImg = asset("/works/starling-red-pattern-collage.webp");
      return (
        <div className="relative flex aspect-[1.65/1] w-[88%] max-w-[440px] overflow-hidden bg-[#141311] text-[#f5f0e6] shadow-[0_14px_32px_rgba(0,0,0,0.28)] ring-1 ring-black/20">
          <div className="relative w-[44%] shrink-0 overflow-hidden bg-neutral-900">
            <Image
              src={compact ? thumbOf(cardImg) : cardImg}
              alt={alt || `${SITE.artist} — Gift Card`}
              fill
              sizes="(min-width:1024px) 220px, 45vw"
              className="object-cover"
            />
            <SignatureWatermark size={compact ? "xs" : "sm"} />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>
          <div className={`relative flex flex-1 flex-col items-center justify-center text-center ${compact ? "p-2.5" : "p-6"}`}>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute border border-[#f5f0e6]/20 ${compact ? "inset-1.5" : "inset-3"}`}
            />
            <span className={`uppercase tracking-[0.28em] text-[#f5f0e6]/60 ${compact ? "text-[6px]" : "text-[9px]"}`}>
              Art Gallery
            </span>
            <span
              className={`font-display font-light leading-tight tracking-[0.04em] ${
                compact ? "mt-1 text-xs sm:text-sm" : "mt-2 text-2xl sm:text-[26px]"
              }`}
            >
              {SITE.artist}
            </span>
            <span aria-hidden="true" className={`bg-[#c9a24a]/60 ${compact ? "my-1 h-px w-5" : "my-2.5 h-px w-9"}`} />
            <span
              className={`font-display italic font-normal tracking-[0.06em] text-[#f5f0e6]/90 ${
                compact ? "text-[10px] sm:text-xs" : "text-lg sm:text-xl"
              }`}
            >
              Gift Card
            </span>
          </div>
        </div>
      );
    }
    case "subscription": {
      const subImg = asset("/works/nightingale-branch-gold-circle-collage.webp");
      return (
        <div className="relative flex aspect-[1.65/1] w-[88%] max-w-[440px] overflow-hidden bg-[#f6f2ea] text-[#141311] shadow-[0_14px_32px_rgba(0,0,0,0.16)] ring-1 ring-black/15">
          <div className="relative w-[44%] shrink-0 overflow-hidden bg-neutral-200">
            <Image
              src={compact ? thumbOf(subImg) : subImg}
              alt={alt || `${SITE.artist} — Subscription`}
              fill
              sizes="(min-width:1024px) 220px, 45vw"
              className="object-cover"
            />
            <SignatureWatermark size={compact ? "xs" : "sm"} />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10" />
          </div>
          <div className={`relative flex flex-1 flex-col items-center justify-center text-center ${compact ? "p-2.5" : "p-6"}`}>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute border border-[#141311]/15 ${compact ? "inset-1.5" : "inset-3"}`}
            />
            <span className={`uppercase tracking-[0.28em] text-[#141311]/55 ${compact ? "text-[6px]" : "text-[9px]"}`}>
              Patreon
            </span>
            <span
              className={`font-display font-light leading-tight tracking-[0.04em] ${
                compact ? "mt-1 text-xs sm:text-sm" : "mt-2 text-2xl sm:text-[26px]"
              }`}
            >
              {SITE.artist}
            </span>
            <span aria-hidden="true" className={`bg-[#b58c35]/60 ${compact ? "my-1 h-px w-5" : "my-2.5 h-px w-9"}`} />
            <span
              className={`font-display italic font-normal tracking-[0.06em] text-[#141311]/85 ${
                compact ? "text-[10px] sm:text-xs" : "text-lg sm:text-xl"
              }`}
            >
              Subscription
            </span>
          </div>
        </div>
      );
    }
  }
}
