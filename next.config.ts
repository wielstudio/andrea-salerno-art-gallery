import type { NextConfig } from "next";

// GitHub Pages build: static export served from /<repo> (set by the deploy workflow).
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/andrea-salerno-art-gallery" : "";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Needed because the root layout lives under the dynamic [locale] segment (see src/app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  ...(isPages
    ? {
        output: "export" as const,
        trailingSlash: true,
        basePath,
        images: { unoptimized: true },
      }
    : {
        images: { formats: ["image/avif", "image/webp"] as ("image/avif" | "image/webp")[] },
        async redirects() {
          return [{ source: "/", destination: "/es", permanent: false }];
        },
      }),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_SITE: isPages ? "true" : "",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
