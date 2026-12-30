import type { NextConfig } from "next";

// Mirror of lib/basePath.ts's NEXT_PUBLIC_BASE_PATH — Next needs this one
// read without the NEXT_PUBLIC_ prefix requirement at config-eval time.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
