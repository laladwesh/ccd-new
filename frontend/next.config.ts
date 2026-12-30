import type { NextConfig } from "next";

// Mirror of lib/basePath.ts's NEXT_PUBLIC_BASE_PATH — Next needs this one
// read without the NEXT_PUBLIC_ prefix requirement at config-eval time.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // Apache (IITG's server) auto-redirects a bare "/team" to "/team/" whenever
  // a "team/" directory exists on disk (it does, for nested routes like
  // /team/leadership) — but without trailingSlash, Next names the page file
  // "team.html" instead of "team/index.html", so there is no index file for
  // Apache to serve at "/team/" and it 403/404s. trailingSlash makes every
  // route export as "<route>/index.html", which Apache can serve directly.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
