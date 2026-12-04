import type { Metadata } from "next";
import FramedArt, { type FrameStyle } from "@/components/FramedArt";

export const metadata: Metadata = { title: "Frame test", robots: { index: false, follow: false } };

const FRAMES: FrameStyle[] = ["none", "black", "white", "oak", "walnut", "gold"];

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-16 pt-28">
      <h1 className="text-3xl font-light">Frame test</h1>
      <p className="mt-2 text-sm text-neutral-500">Dev-only preview of digital frames (with mat / without mat).</p>

      {[true, false].map((mat) => (
        <section key={String(mat)} className="mt-12">
          <h2 className="mb-6 text-xs uppercase tracking-[0.18em] text-neutral-500">{mat ? "With mat" : "No mat"}</h2>
          <ul className="grid grid-cols-2 gap-10 bg-[#e9e6e0] p-10 md:grid-cols-3">
            {FRAMES.map((f) => (
              <li key={f}>
                <FramedArt image="/works/art-1.png" frame={f} mat={mat} />
                <p className="mt-4 text-center text-xs uppercase tracking-[0.18em]">{f}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
