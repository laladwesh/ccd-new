# 6. New Sitemap — Information Architecture

**This supersedes the old file-per-page structure entirely.** The old site's 17 pages map down to **8 sections** organized around what a visitor is actually trying to do (recruit, apply, find a document, find a person, check an event, get in touch) rather than around how the old site happened to be filed. Every old URL still works — see the redirect column and `audit`/`planning` cross-references — it just now redirects to wherever its content actually lives.

No content is dropped. Every person, document, procedure step, and event stays, subject only to the consent rule for photos/contacts.

| New section | New URL | Old URL(s) it replaces | Content source |
|---|---|---|---|
| **Home** | `/` | `index.html` | Hero, "Why Recruit" cards, announcements, Director/Head message excerpts, featured event card. Key-figures strip explicitly **not** included (confirmed decision). |
| **For Recruiters** | `/recruiters` | `for_companies.html` | Recruiter-facing overview: why recruit, placement procedure stepper (all 14 steps, unreordered), links to Documents and Team |
| For Recruiters → FAQ | `/recruiters/faq` | `faq_companies.html` | 7-question recruiter FAQ, kept as its own crawlable URL (not a same-page anchor) so the old link still resolves to something specific |
| **For Students** | `/students` | `for_students.html` | Resume resources, portal links |
| For Students → Eligibility | `/students/eligibility` | `eligibility.html` | Eligibility rules — **placement proposed, not decided**; this page has no confirmed nav home today (see Open Items) |
| For Students → FAQ | `/students/faq` | `faq_students.html` | 7-question student FAQ |
| **Team** | `/team` | `ccd_team.html` | Hub page linking to the 4 sub-pages below, plus Administrative Staff |
| Team → Leadership | `/team/leadership` | `head_ccd.html` | Current Head + 9 Former Heads; Director/Head full messages |
| Team → Faculty Coordinators | `/team/faculty-coordinators` | `faculty_coordinators.html` | Full faculty coordinator roster (incl. the corrected `mailto:` links) |
| Team → Lead Student Coordinators | `/team/lead-student-coordinators` | `lead_student_coordinators.html` | Current LSCs (26-27) + historical archive (20-21 through 25-26) |
| Team → Student Coordinators | `/team/student-coordinators` | `student_coordinators.html` | **Placement proposed, not decided** — see Open Items |
| Team → Department Representatives | `/team/department-representatives` | `department_representatives.html` | **Placement proposed, not decided** — see Open Items |
| **Documents** | `/documents` | — (new hub, no direct old equivalent) | Links to the 3 filtered views below; one `Document` collection, not 3 separate page types |
| Documents → Reports | `/documents/reports` | `reports.html` | 9 placement report PDFs |
| Documents → Brochures | `/documents/brochures` | `brochures.html` | Overall + per-department brochures |
| Documents → Policies & Forms | `/documents/policies` | `policies.html` | Policy PDFs + form PDFs |
| **Events** | `/events` | — (new hub) | Links to the 2 events below; built to hold future events too |
| Events → Industry Conclave 2026 | `/events/industry-conclave-2026` | `industry_conclave.html` | Full page, `status: past`, schedule/speakers/team kept as archive record |
| Events → Leadership Summit 2024 | `/events/leadership-summit-2024` | `leadership_summit.html` | **Placement proposed, not decided** — see Open Items; `status: archived` by default |
| **Contact** | `/contact` | `contact_us.html` | Address, phone, 4 emails, contact form |

## Why this grouping, not a 1:1 mirror

- **Team** consolidates 6 old flat pages (`ccd_team`, `head_ccd`, `faculty_coordinators`, `lead_student_coordinators`, `student_coordinators`, `department_representatives`) under one section, because every visitor arriving at any of them is doing the same thing — "find a person at CCD" — and the old sidebar-icon-rail was the only thing holding them together as a set. A visitor shouldn't need to know the old site's internal file-naming to find the Head of Centre vs. a department representative.
- **Documents** consolidates 3 old pages (`reports`, `brochures`, `policies`) into one filtered library for the same reason — "find a document," not "guess which of 3 similarly-structured pages has it."
- **Recruiters** and **Students** replace `for_companies`/`for_students` as genuine top-level destinations (matching how the brief's hero CTAs — "For Recruiters" / "For Students" — already frame the whole site), absorbing their respective FAQ page as a sub-route instead of a disconnected sibling.
- **Events** is a new hub, because the old site had no single place listing "what's happened/happening" — the Conclave was only reachable from a homepage card, and the Leadership Summit wasn't reachable from navigation at all.

## Redirect map status

A complete old-URL → new-URL table (all 17 old URLs, including the 2 currently-unplaced ones using their proposed destination) will be maintained as one file, `planning/redirect-map.json` or `.md` (built once you approve this sitemap, so the slugs above are final before anything references them) — per your instruction, every redirect in it must be checked, not just declared.

## Open items this sitemap surfaces (still not decided here — proposed placements only)

- `/students/eligibility` for `eligibility.html` — proposed, pending your confirmation
- `/team/student-coordinators` for `student_coordinators.html` — proposed, pending your confirmation
- `/team/department-representatives` for `department_representatives.html` — proposed, pending your confirmation
- `/events/leadership-summit-2024` for `leadership_summit.html` — proposed, pending your confirmation (alternative: keep it fully out of nav as a pure archive page with no site-chrome, if you'd rather it not look like a current CCD destination)
