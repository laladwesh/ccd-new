import type { MetadataRoute } from "next";
import { withBase } from "../lib/basePath";

export const dynamic = "force-static";

// Real production URL will be https://www.iitg.ac.in/ccd (per project owner, 2026-12-30).
// Set NEXT_PUBLIC_SITE_URL in the deploy environment to override for staging/testing.
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.iitg.ac.in/ccd";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: withBase("/"),
      disallow: withBase("/procedure"),
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
