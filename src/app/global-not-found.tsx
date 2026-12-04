import type { Metadata } from "next";
import { Inter } from "next/font/google";
import NotFoundView from "@/components/NotFoundView";
import { getDictionary } from "@/lib/i18n";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = { title: "404 | Andrea Salerno - Art Gallery", robots: { index: false } };

/** Fallback for URLs that match no route at all (no language known), so it shows both languages. */
export default function GlobalNotFound() {
  const es = getDictionary("es").notFound;
  const en = getDictionary("en").notFound;
  return (
    <html lang="es" className={inter.variable}>
      <body>
        <NotFoundView title={`${es.title} · ${en.title}`} text={`${es.text} ${en.text}`} cta={`${es.cta} · ${en.cta}`} href="/" />
      </body>
    </html>
  );
}
