import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Real production URL will be https://www.iitg.ac.in/ccd (per project owner, 2026-12-30).
// Set NEXT_PUBLIC_SITE_URL in the deploy environment to override for staging/testing.
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.iitg.ac.in/ccd";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/procedure",
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
