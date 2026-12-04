import { NextResponse, type NextRequest } from "next/server";
import { detectLocale, isLocale } from "@/lib/i18n";

/**
 * Sends "/" to the visitor's language: saved choice (cookie) first, then the browser's language,
 * then the country (CDN geo header), then the default. Only "/" is handled, so every localized
 * URL stays a stable, crawlable page. (Not used on GitHub Pages: there deploy/index.html does it.)
 */
export function proxy(request: NextRequest) {
  const saved = request.cookies.get("as-locale")?.value;
  const country = request.headers.get("x-vercel-ip-country") ?? request.headers.get("cf-ipcountry");
  const locale = saved && isLocale(saved) ? saved : detectLocale(request.headers.get("accept-language"), country);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = { matcher: "/" };
