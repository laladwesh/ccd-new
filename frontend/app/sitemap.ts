import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Real production URL will be https://www.iitg.ac.in/ccd (per project owner, 2026-12-30).
// Set NEXT_PUBLIC_SITE_URL in the deploy environment to override for staging/testing.
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.iitg.ac.in/ccd";

const routes = [
  "/",
  "/recruiters",
  "/recruiters/faq",
  "/students",
  "/students/eligibility",
  "/students/faq",
  "/students/internship-procedure",
  "/procedures",
  "/placement-procedure",
  "/team",
  "/team/leadership",
  "/team/faculty-coordinators",
  "/team/student-coordinators",
  "/team/lead-student-coordinators",
  "/team/department-representatives",
  "/documents",
  "/documents/brochures",
  "/documents/reports",
  "/documents/policies",
  // "/events" hub page is disabled (blank page) — excluded from the sitemap.
  "/events/industry-conclave-2026",
  "/events/leadership-summit-2024",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));
}
