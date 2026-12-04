# AGENTS.md

Instructions for AI coding agents working in this repository. Everything in this file is written in English, and all code, comments, commit messages and documentation in the repo must be in English too (user-facing site copy lives in `src/lib/dictionaries/` in ES/EN/NL/IT/DE/FR/JA).

## Working rules

1. **One atomic commit per feature.** Every feature, fix or refactor gets its own commit, containing only the files that belong to it. Never bundle unrelated changes. The repo must build (`npm run build`) and pass `npx tsc --noEmit` and `npm run lint` at every commit.
2. **Commit message format:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `style:`, `docs:`, `chore:`), imperative mood, subject under 72 characters, a body explaining the *why* when it is not obvious.
3. **Reasoning language:** the agent's reasoning (chain of thought) must always be in English, regardless of the language the user writes in. Replies to the user follow the user's language (often Spanish).
4. **Verify before reporting.** Run the build, typecheck and lint before saying something is done. Report failures as they are.
5. **Do not push** or touch remote state unless the user asks.
6. **Ask before** destructive or outward-facing actions (deleting files, force pushes, publishing, sending data to external services).

## Project context

**andreasalerno** is a minimalist art gallery website for the artist Andrea Salerno. Goals: strong SEO, fast static pages, a calm black-and-white design that lets the artwork stand out, and a small shop.

- Repo: https://github.com/wielstudio/andrea-salerno-art-gallery
- Brand text in the UI: `andrea salerno` (black wordmark in the nav, `SITE.brand`). SEO name: `andreasalerno` (`SITE.name`).

### Stack

- Next.js 16 (App Router) + React 19 + TypeScript (strict) + Tailwind CSS 4.
- No UI library. No database. Contact email goes through the Resend REST API.

### Structure

| Path | Purpose |
|---|---|
| `src/app/[locale]/` | All pages, statically generated for `es`, `en`, `nl`, `it`, `de`, `fr` and `ja` (`generateStaticParams`). `template.tsx` runs the page transition. |
| `src/app/api/contact/route.ts` | Contact form endpoint (validation, honeypot, Resend). |
| `src/app/sitemap.ts`, `robots.ts` | SEO files, with hreflang alternates. |
| `src/components/` | `Nav`, `Footer`, `ContactForm`, `Carousel`, `ShopClient`, `CartProvider`, `CartButton`, `CartDrawer`. |
| `src/lib/i18n.ts` | Locales, language names, `detectLocale()`, nav items and `getDictionary()`. |
| `src/lib/dictionaries/` | **All** UI copy, one file per language. `es.ts` defines the shape; every other language must have the same keys (typed as `Dictionary`). |
| `src/proxy.ts` | Redirects `/` to the visitor's language (cookie, then Accept-Language, then country). Removed in the Pages build. |
| `src/lib/seo.ts` | `pageMetadata()` helper: canonical, hreflang, Open Graph, Twitter. |
| `src/lib/shop.ts` | Mock artworks, products and prices (USD), cart types. |
| `src/lib/site.ts` | Site constants (name, URL, Patreon, X, email). |
| `assets/works/` | PNG masters of the artwork (1200px, quantized). Titles/years in `src/lib/shop.ts` are placeholders. |
| `public/works/`, `public/works/thumbs/`, `public/hero-paper.*` | Generated WebP (1000px / 600px) and hero; created by `npm run images` from `assets/works`. Never edit by hand. |

### Conventions

- **Product URLs / SKUs:** product slugs are `<work-id>-<sku>` (e.g. `owl-paper-cut-collage-as-org-o08`), built in `src/lib/shop.ts` from `skuBase()`. Work numbers follow the order of `WORKS` per kind, so only append new works at the end of each kind or URLs and SKUs change.
- **i18n:** locale is the first URL segment (`/es`, `/en`, `/nl`, `/it`, `/de`, `/fr`, `/ja`); `/` redirects by language (`src/proxy.ts` on a server, `deploy/index.html` on Pages, both mirroring `detectLocale`). The switcher stores the choice in the `as-locale` cookie/localStorage. Route slugs are English and shared by both languages. Any new copy must be added to every dictionary (TypeScript fails if a key is missing).
- **SEO:** every page exports `generateMetadata` using `pageMetadata()` (self canonical, hreflang for all languages + `x-default` pointing at the default-language version of the same page, Open Graph locales and per-page images, image entries in the sitemap). Browser tab title is `SITE.title` ("Andrea Salerno - Art Gallery"). Keep pages static; avoid dynamic APIs that would opt a page out of static generation. Add new routes to `NAV_ITEMS` so they reach the sitemap.
- **Design:** minimal, black on white, generous whitespace, uppercase tracked small labels. No decorative colors. Interactive elements get smooth transitions (global rule in `globals.css`); page changes use the `animate-page` fade. Respect `prefers-reduced-motion`.
- **Accessibility:** semantic landmarks, labels on controls, `aria-pressed`/`aria-checked` on selectors, keyboard-closable dialogs, skip link.
- **Cart:** client-side only, persisted in `localStorage` (`as-cart-v1`). Checkout is a demo placeholder; products and prices are mock data.
- Next.js `next.config.ts` keeps the Turbopack rule that loads `@tailwindcss/turbopack`; there is no `postcss.config`. Do not remove it.

### Deployment (GitHub Pages)

- `.github/workflows/deploy.yml` builds a **static export** on every push to `main` and publishes it to GitHub Pages at `https://wielstudio.github.io/andrea-salerno-art-gallery/`.
- `next.config.ts` switches to `output: "export"`, `basePath` and `trailingSlash` when `GITHUB_PAGES=true` (set only by the workflow). Normal `npm run dev/build` is unaffected.
- The workflow deletes `src/app/api`, `src/proxy.ts` and `src/app/[locale]/dev` before building (server routes cannot be exported). On Pages the contact form falls back to `mailto:` (`NEXT_PUBLIC_STATIC_SITE`).
- Always build asset URLs with `asset()` from `src/lib/site.ts` so they work under the base path. `deploy/index.html` is copied to the site root as the `/` redirect.
- To test the export locally, temporarily move those folders (and `src/proxy.ts`) out, run `GITHUB_PAGES=true npm run build`, then restore them.

### Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (defaults to `https://andreasalerno.com`). |
| `RESEND_API_KEY` | Enables real email delivery from the contact form. Without it, messages are only logged. |
| `CONTACT_TO`, `CONTACT_FROM` | Recipient and sender for contact emails. |

### Open items

- Replace placeholder Patreon/X URLs and email in `src/lib/site.ts`.
- Replace mock images, collections, publications and news with real content.
- Wire a real payment/checkout provider and fulfillment (print-on-demand) for the shop.
- Configure the production domain and email provider.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
