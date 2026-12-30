import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// IMPORTANT: replace with the real production domain before deploy.
// Set NEXT_PUBLIC_SITE_URL in the deploy environment to override this placeholder.
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ccd.iitg.ac.in";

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
  "/events",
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
