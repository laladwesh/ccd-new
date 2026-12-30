# 2. Proposed Content Model

> **Note:** the models below are unaffected by the information-architecture redesign (`planning/06-new-sitemap.md`) — a `TeamMember` or `Document` record doesn't care which URL renders it. Only `NavItem.href` values change to match the new sitemap's URLs (e.g. `/team/faculty-coordinators` instead of `faculty_coordinators.html`); old URLs still resolve via the redirect/legacy-filename handling in `planning/01-folder-layout.md`, decision B.


One Mongoose collection per content type, grounded in what the audit (`audit/inventory.md`, `audit/content_extracts/*.md`) actually found on the site — no field invents data, it only models data that already exists or that the safety rules (consent, publish flags) require.

---

## `SiteProfile` (singleton — one document)
Institute-wide facts used across header/footer/meta tags.

| Field | Type | Notes |
|---|---|---|
| `instituteName` | String | "Indian Institute of Technology Guwahati" |
| `centreName` | String | "Centre for Career Development (Placement Cell)" |
| `logoAsset` | ref → `Asset` | official IITG logo, used in header + footer + favicon |
| `address` | String | from `contact_us.html` (audit: confirmed present on-site) |
| `phone` | String | `+91-361-258-2175` (confirmed on-site) |
| `emails` | [{ label: String, address: String }] | `ccd@`, `placement@`, `internship@`, `tpo@iitg.ac.in` |
| `socialLinks` | [{ platform: enum[linkedin,instagram], url: String }] | |
| `copyrightHolder` | String | "Centre for Career Development, IIT Guwahati" — year is computed at render time, never stored |

Used by: every page's header/footer, `contact/page.tsx`, Metadata API (`generateMetadata`).

---

## `NavItem`
Drives header nav, sidebar icon rail, and the three footer columns — resolves the audit's "orphan page" findings by making placement an explicit, confirmable field instead of a hardcoded link.

| Field | Type | Notes |
|---|---|---|
| `label` | String | |
| `href` | String | internal route or external URL |
| `location` | enum: `header` \| `sidebar` \| `footer_ccdTeam` \| `footer_companies` \| `footer_students` | |
| `parentId` | ref → `NavItem`, optional | for simple dropdown sub-items (brief: "no mega-menu") |
| `order` | Number | |
| `external` | Boolean | true → opens in new tab |
| `active` | Boolean, default `false` for the 4 currently-orphaned pages | **must stay `false` until you confirm placement** for `eligibility`, `student_coordinators`, `department_representatives`, `leadership_summit` (open item) |

Used by: `Header.tsx`, `SidebarRail.tsx`, `Footer.tsx`.

---

## `Page`
Free-form page body content that doesn't fit a more specific model.

| Field | Type | Notes |
|---|---|---|
| `slug` | String, unique | `home`, `for-companies`, `for-students`, `eligibility`, `contact` |
| `title` | String | `<title>` tag text |
| `metaDescription` | String | |
| `heroHeadline` | String, optional | home page only |
| `heroSubtext` | String, optional | |
| `whyRecruitCards` | [{ title, summary, modalBody }], optional | home page's 4 cards (Rankings/Extracurricular/Admission/Disciplines) — kept as rich text so the existing modal copy carries over verbatim |
| `procedureSteps` | [{ order: Number, text: String }], optional | home page's 14-step procedure — order preserved exactly, never re-sorted |
| `bodyRichText` | String (HTML/MDX) | general page body |
| `updatedAt` | Date | |

Used by: Home, For Companies, For Students, Eligibility, Contact (static portion).

---

## `Announcement`
| Field | Type | Notes |
|---|---|---|
| `title` | String | |
| `type` | enum: `internship` \| `placement` \| `policy` \| `event` | drives the filter UI |
| `bodyText` | String | |
| `date` | Date | **today's site has no posted dates on announcements** — field exists, but populating it is an open item, not invented |
| `linkUrl` | String, optional | PDF or page link |
| `contactEmail` | String, optional | |
| `active` | Boolean | |

Used by: Home page announcements section.

---

## `Document`
Covers reports, brochures, policies, and forms in one model (same shape, different `category`).

| Field | Type | Notes |
|---|---|---|
| `title` | String | |
| `category` | enum: `report` \| `brochure` \| `policy` \| `form` | |
| `department` | String, optional | for per-department brochures (`dept_26/DB *.pdf`) |
| `periodLabel` | String, optional | e.g. "2025 – 2026" for reports |
| `fileAsset` | ref → `Asset` | the PDF itself |
| `order` | Number | |
| `active` | Boolean | lets the stale `dept/` brochure set (superseded by `dept_26/`) be modeled as `active: false` rather than deleted |

Used by: Reports, Brochures, Policies pages (3 filtered views of one collection).

---

## `Event`
One document per event (Industry Conclave 2026, Leadership Summit 2024 — and any future one).

| Field | Type | Notes |
|---|---|---|
| `slug` | String, unique | `industry-conclave-2026`, `leadership-summit-2024` |
| `title` | String | |
| `status` | enum: `past` \| `archived` | **no `upcoming` value by design** — per your confirmed decision, Industry Conclave 2026 is `past`; Leadership Summit defaults to `archived` pending your decision on whether it's still live content |
| `date` | Date | `2026-05-11` for the Conclave (confirmed) |
| `venue` | String | |
| `overviewText` | String | |
| `heroImageAsset` | ref → `Asset` | |
| `registrationUrl` | String, optional | **present in the schema for completeness, but must stay empty/unused for any `past`/`archived` event** — no live CTA is ever rendered for those statuses |

## `EventSection`
Ordered content blocks within an `Event` (schedule, speakers, team, format) — kept as a child collection so "keep the schedule, speakers and team text as an archive record" maps directly to data, not markup.

| Field | Type | Notes |
|---|---|---|
| `eventId` | ref → `Event` | |
| `type` | enum: `schedule` \| `speakers` \| `team` \| `overview` \| `format` | |
| `order` | Number | |
| `content` | Mixed (structured JSON per type) | e.g. schedule = array of `{time, title, speaker?}`; speakers = array of `{name, org, photoAsset?}` |

Used by: `events/industry-conclave-2026/page.tsx`, `events/leadership-summit-2024/page.tsx`.

---

## `TeamMember`
Every named person on the site — one model, differentiated by `category`, to avoid 6 near-duplicate collections for Head/Faculty/LSC/Student Coordinators/Dept Reps/Admin Staff.

| Field | Type | Notes |
|---|---|---|
| `name` | String | |
| `category` | enum: `head` \| `former_head` \| `faculty_coordinator` \| `lead_student_coordinator` \| `student_coordinator` \| `department_representative` \| `administrative_staff` \| `placement_training_officer` | |
| `role` | String | e.g. "Head of Centre, CCD" |
| `department` | String, optional | |
| `cohortYear` | String, optional | e.g. `"26-27"`, `"25-26"` — for LSC/OPC historical archive entries |
| `email` | String, optional | |
| `phone` | String, optional | |
| `linkedinUrl` | String, optional | |
| `messageExcerpt` | String, optional | Director/Head only, home-page card excerpt |
| `messageFull` | String, optional | Director/Head only, modal/"Read more" full text |
| `photoAsset` | ref → `Asset`, optional | |
| `consentStatus` | enum: `unconfirmed` \| `confirmed` \| `declined`, default `unconfirmed` | **public API must filter out any `TeamMember` whose `consentStatus !== 'confirmed'`, regardless of whether a photo exists** — per your safety rule |
| `active` | Boolean | lets a person be retired from display without deleting their record |

Used by: Home (Director/Head message cards), Head of Centre page, Faculty Coordinators, Lead/Student Coordinators, Department Representatives, CCD Team hub, Contact page.

---

## `Faq`
| Field | Type | Notes |
|---|---|---|
| `question` | String | |
| `answerRichText` | String | |
| `audience` | enum: `companies` \| `students` | |
| `order` | Number | |

Used by: FAQ for Companies, FAQ for Students (2 filtered views of one collection).

---

## `Asset`
Metadata only — per your rule, files are placed on the server by hand for now, no upload feature.

| Field | Type | Notes |
|---|---|---|
| `filename` | String | |
| `category` | enum: `logo` \| `person_photo` \| `banner` \| `icon` | |
| `altText` | String | required for WCAG AA; **empty string is invalid for `person_photo`/`banner`, must be explicitly set** |
| `path` | String | server-relative path, set by hand when the file is placed |
| `public` | Boolean, default `false` | **Editors cannot change this field — OWNER only**, per your AdminJS role rule |
| `linkedTo` | { model: String, id: ObjectId }, optional | **same OWNER-only restriction as `public`** |
| `consentRequired` | Boolean, computed = `category === 'person_photo'` | drives the same gate as `TeamMember.consentStatus` for photos not yet attached to a team member record |
| `uploadedAt` | Date | |

The ~55 unused/unconsented people photos found in the audit (now moved to `archive/unused_people_photos/` in this repo, not deleted, not served) are **not** seeded as `Asset` records yet — they stay off the data model entirely until a real person/consent decision is made for each, per your open item.

---

## `AuditLog`
| Field | Type | Notes |
|---|---|---|
| `entity` | String | model name |
| `entityId` | ObjectId | |
| `action` | enum: `create` \| `update` \| `delete` \| `login` | |
| `beforeValue` | Mixed, optional | null for `create`/`login` |
| `afterValue` | Mixed, optional | null for `delete` |
| `userId` | ref → `User` | |
| `ip` | String | |
| `timestamp` | Date | |

OWNER-only visibility, per your rule.

## `User`
| Field | Type | Notes |
|---|---|---|
| `email` | String, unique | |
| `passwordHash` | String | bcrypt, 12 rounds |
| `role` | enum: `OWNER` \| `EDITOR` | |
| `active` | Boolean | |
| `lastLoginAt` | Date | |

OWNER-only visibility, per your rule.

---

## Which pages use which collections (summary table)

| Page | Collections used |
|---|---|
| Home | `SiteProfile`, `Page` (slug `home`), `Announcement`, `TeamMember` (head/director), `Event` (conclave card) |
| For Companies / For Students | `Page`, `NavItem`, `Document`, `Faq` |
| Eligibility | `Page` |
| Contact | `SiteProfile` |
| CCD Team hub | `TeamMember` (all categories, grouped) |
| Head of Centre | `TeamMember` (`head`, `former_head`) |
| Faculty Coordinators | `TeamMember` (`faculty_coordinator`) |
| Lead/Student Coordinators | `TeamMember` (`lead_student_coordinator`, `student_coordinator`) |
| Department Representatives | `TeamMember` (`department_representative`) |
| Reports / Brochures / Policies | `Document` (filtered by `category`) |
| FAQ (Companies/Students) | `Faq` (filtered by `audience`) |
| Industry Conclave 2026 / Leadership Summit | `Event`, `EventSection` |
| Every page | `SiteProfile`, `NavItem` (header/sidebar/footer) |
