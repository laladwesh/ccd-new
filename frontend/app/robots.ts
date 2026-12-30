import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// IMPORTANT: replace with the real production domain before deploy.
// Set NEXT_PUBLIC_SITE_URL in the deploy environment to override this placeholder.
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ccd.iitg.ac.in";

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
