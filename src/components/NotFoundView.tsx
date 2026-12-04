import Link from "next/link";

/** 404 content: the big wordmark, a short message and a way back home. */
export default function NotFoundView({ title, text, cta, href }: { title: string; text: string; cta: string; href: string }) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">404</p>
      <p aria-hidden="true" className="mt-6 text-5xl font-light tracking-[0.12em] sm:text-7xl md:text-8xl">
        andrea salerno
      </p>
      <h1 className="mt-10 text-xl font-light">{title}</h1>
      <p className="mt-3 max-w-md text-sm text-neutral-500">{text}</p>
      <Link href={href} className="mt-10 bg-black px-8 py-3 text-xs uppercase tracking-[0.18em] text-white hover:opacity-80">
        {cta}
      </Link>
    </div>
  );
}
