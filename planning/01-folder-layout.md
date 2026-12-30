# 1. Proposed Folder Layout

> **SUPERSEDED, partially.** This was written against the old site's file-per-page structure before the information-architecture redesign (`planning/06-new-sitemap.md`). The `backend/` tree below is unaffected and still current. The `frontend/` tree's `app/` route list below has been updated to match the new 8-section sitemap — the rest (components/lib/styles conventions) still stands.

Two separate trees, as required: `frontend/` (Next.js, rendering per decision A below) and `backend/` (Express/Mongo/AdminJS), each deployed to a different server. Neither exists yet — this is the proposed layout for your approval before anything is built.

## Rendering approach (decision A)

Content is built into the HTML at build time (server components fetch from the API during `next build`), then a client component re-fetches from the API in the browser after load to pick up anything edited since the last build. This means: search engines and link-preview tools (LinkedIn, WhatsApp, Slack) see real, complete HTML immediately — not an empty shell waiting on JavaScript — while still letting content stay current between deploys for anything that re-fetches client-side (e.g. the Announcements list). It also means the static export is **not purely static data** — it's a snapshot as of the last build, refreshed live in the browser. A build still needs to re-run periodically (e.g. nightly, or on-demand) to keep that build-time snapshot from drifting too far from what AdminJS currently holds, in case a visitor's JS doesn't run (crawlers, disabled JS) or runs before the client refresh completes.

## URL structure (decision B)

The **old flat filenames keep working as real URLs**, not just redirects to different-shaped new ones — `for_companies.html`, `lead_student_coordinators.html`, etc. are configured as exact static-export output filenames (Next's `generateStaticParams`/custom `output` file mapping, or a thin per-old-filename route that renders the same content as its new-IA destination). Any old URL whose content genuinely moved to a differently-organized new page (e.g. `reports.html` → documents library) gets a real redirect, tracked in one file and checked end-to-end — see `planning/06-new-sitemap.md`'s redirect map.

## `frontend/`

```
frontend/
├── app/
│   ├── layout.tsx                         # root layout: header, footer, skip-link, fonts
│   ├── page.tsx                           # Home
│   ├── recruiters/
│   │   ├── page.tsx                       # For Recruiters hub
│   │   └── faq/page.tsx
│   ├── students/
│   │   ├── page.tsx                       # For Students hub
│   │   ├── eligibility/page.tsx           # placement proposed, not decided
│   │   └── faq/page.tsx
│   ├── team/
│   │   ├── page.tsx                       # Team hub
│   │   ├── leadership/page.tsx
│   │   ├── faculty-coordinators/page.tsx
│   │   ├── lead-student-coordinators/page.tsx
│   │   ├── student-coordinators/page.tsx       # placement proposed, not decided
│   │   └── department-representatives/page.tsx # placement proposed, not decided
│   ├── documents/
│   │   ├── page.tsx                       # Documents hub
│   │   ├── reports/page.tsx
│   │   ├── brochures/page.tsx
│   │   └── policies/page.tsx
│   ├── events/
│   │   ├── page.tsx                       # Events hub
│   │   ├── industry-conclave-2026/page.tsx
│   │   └── leadership-summit-2024/page.tsx   # placement proposed, not decided
│   ├── contact/page.tsx
│   ├── legacy-redirects/                  # thin route handlers emitting the old flat filenames (decision B)
│   ├── sitemap.ts                         # Metadata API
│   ├── robots.ts                          # Metadata API
│   ├── manifest.ts                        # Metadata API (replaces manifest.json)
│   └── not-found.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx, MobileNav.tsx, SidebarRail.tsx, Footer.tsx
│   │   └── SkipToContent.tsx
│   ├── sections/
│   │   ├── Hero.tsx, WhyRecruitCards.tsx, AnnouncementsList.tsx (client: filter)
│   │   ├── ProcedureStepper.tsx, LeadershipCards.tsx, TeamGrid.tsx
│   │   ├── DocumentsTable.tsx, FaqAccordion.tsx (client: keyboard a11y)
│   │   └── EventHero.tsx, EventSchedule.tsx, EventSpeakers.tsx
│   └── ui/                                # buttons, badges, cards — design-system primitives
├── lib/
│   ├── api.ts                             # typed fetch client to backend public API
│   ├── types.ts                           # mirrors backend content-model types
│   └── constants.ts
├── public/
│   └── favicon, apple-touch-icon, static logo fallback
├── styles/
│   ├── tokens.css                         # CSS custom properties (colors, type scale)
│   └── globals.css
├── next.config.ts                         # output: "export"
├── package.json
├── tsconfig.json
└── .env.example                           # NEXT_PUBLIC_API_BASE_URL only
```

Fonts: self-hosted with `next/font/local`, font files placed under `app/fonts/` or `public/fonts/` — no Google Fonts CDN link (removes the two `fonts.googleapis.com` requests the audit flagged).

Route-naming: resolved by decision B above — old flat filenames are generated as real output files alongside the new clean routes, not replaced by them.

## `backend/`

```
backend/
├── src/
│   ├── server.ts                          # entrypoint, starts HTTP listener
│   ├── app.ts                             # express app: helmet, compression, cors, rate-limit
│   ├── config/
│   │   ├── env.ts                         # validated env loader (fails fast on missing secrets)
│   │   └── db.ts                          # mongoose connection
│   ├── models/
│   │   ├── SiteProfile.ts, NavItem.ts, Page.ts, Announcement.ts
│   │   ├── Document.ts, Event.ts, EventSection.ts
│   │   ├── TeamMember.ts, Faq.ts, Asset.ts
│   │   ├── AuditLog.ts, User.ts
│   ├── routes/
│   │   ├── public/
│   │   │   ├── siteProfile.ts, nav.ts, pages.ts, announcements.ts
│   │   │   ├── documents.ts, events.ts, team.ts, faq.ts
│   │   └── auth.ts                        # POST /api/auth/login → 8h JWT (if public API auth needed)
│   ├── middleware/
│   │   ├── auth.ts                        # JWT verify for any gated public route
│   │   ├── role.ts                        # OWNER/EDITOR gate for admin actions
│   │   ├── rateLimit.ts, cache.ts         # short-lived in-memory GET cache
│   │   └── errorHandler.ts
│   ├── admin/
│   │   ├── index.ts                       # AdminJS bootstrap at /admin
│   │   ├── resources/                     # one file per model; Editor field locks live here
│   │   │   └── asset.resource.ts          # locks Public + Link fields to OWNER only
│   │   └── auth.ts                        # admin session login (bcrypt + connect-mongo)
│   ├── services/
│   │   └── auditLogger.ts                 # wraps create/update/delete/login → AuditLog
│   ├── scripts/
│   │   ├── seed.ts                        # refuses to run unless NODE_ENV=development or --confirm
│   │   ├── backup.ts                      # scheduled mongodump wrapper
│   │   └── keepalive.ts                   # Atlas M0 keepalive ping
│   └── utils/
├── .env.example                           # placeholder names only, no real values
├── package.json
├── tsconfig.json
└── ecosystem.config.js                    # pm2 process definition
```

Both trees are independent npm projects (no shared `node_modules`), reflecting that they deploy to, and run on, separate servers.
