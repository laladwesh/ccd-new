# Content parity check — old site vs. new build

Checked 2026-12-28, against `audit/content_extracts/*.md` (16 files) plus two pages with no dedicated extract, read directly from `archive/legacy-html/` for this check: `index.html` and `leadership_summit.html`. Status values: **present** (content exists on the new site, same meaning), **merged** (combined with another element; both originals named), **missing** (not yet on the new site — reason given), **approved removal** (dropped on your explicit instruction).

## index.html (Home)

| Element | New route | New section | Status | Notes |
|---|---|---|---|---|
| `<title>` "Home - CCD, IIT Guwahati" | `/` | metadata | present | New title: "Centre for Career Development — IIT Guwahati" |
| Meta description | `/` | metadata | present | Same text used as the hero paragraph (see below) and as metadata |
| Eyebrow "IIT GUWAHATI" + H1 "Centre For Career Development" | `/` | Hero | present | |
| Hero paragraph (CCD centrally handles...) | `/` | Hero | present | Fixed this round — was a paraphrase, now verbatim |
| Hero photo `life_at_iitg/1.jpg` | `/` | Hero | present | Using `hero-img.jpg` instead (both exist as real assets) — **open item**: confirm which hero image is intended; not a content loss, a substitution |
| Top nav: Home · For Companies · For Students · CCD Team · Contact Us | `/` (site-wide) | Header | present (restructured) | Consolidated into Home / For Recruiters / For Students / Team / Documents / Events, + a "Contact the Cell" button → `/contact`. An approved earlier restructure (`planning/06-new-sitemap.md`), not a loss — every old nav target still has a page |
| Sidebar icons: Head Of Centre, Faculty Coordinators, Student Coordinators, Placement Reports, FAQ for companies, Docs & Policies, Brochures | `/` (site-wide) | — | present (restructured) | Folded into Team/Documents hub pages and their sub-pages; the icon rail itself is not reproduced (a deliberate, already-approved simplification, consistent with "no icon circles/tiles" ban in the design brief) |
| "Industry Conclave 2026" snippet card (title + body + "View Conclave Recap & Details" button) | `/` | Conclave entry | present | Fixed this round — now uses the real card text verbatim (was previously using the event page's own Overview text by mistake); the "View Conclave Recap & Details" button link was also missing, now added |
| "Why Recruit From IIT Guwahati?" — 4 cards (Rankings, Extracurricular, Admission, Disciplines), each with a "Learn more" button opening a modal | `/` | Why Recruit From IIT Guwahati? | **was missing, now added this round** | The 4 card teasers existed in `why-recruit.json` from an earlier session but were never rendered on any page — a real gap, found and fixed. The 4 hidden modals' full content (rankings table, extracurricular sub-sections, admission-route table, departments/schools/centres lists) is now included too, shown via `<details>`/`<summary>` (visible on request, not hidden-by-default the way the old modals were — consistent with the "don't hide information" rule from earlier in this project) |
| Rankings modal (QS by subject 140, QS overall 334, NIRF Eng. 8, NIRF Overall 11, India Today Eng. 5) | `/` | Why Recruit → Rankings → Learn more | present | Added this round |
| Extracurricular modal (Gymkhana Council, Inter-Hostel Events, Sports/Inter-IIT, Clubs, Fests, Alcheringa, Techniche + Jonar Nader quote, Udgam) | `/` | Why Recruit → Extracurricular → Learn more | present | Added this round. The Jonar Nader pull-quote is folded into the Techniche paragraph rather than set apart typographically (a merge of the quote into its paragraph, not a separate element — noted here since it's the one piece of this modal not reproduced as a 1:1 separate element) |
| Admission modal (8 programme→exam rows) | `/` | Why Recruit → Admission → Learn more | present | Added this round, as a table |
| Disciplines modal (11 departments, 5 schools, 10 centres, each linking out to iitg.ac.in) | `/` | Why Recruit → Disciplines → Learn more | present (links not carried over) | Names kept verbatim as plain text; the external `iitg.ac.in` deep links for each item were not reproduced (not CCD's own content, and not essential to the placement-cell site) — flagged, not silently dropped |
| Announcements — 4 cards (Internship Recruitment 25-26, Placement Recruitment 25-26, Internship Policies 25-26, Placement Policies 25-26), each with a CTA button | `/` | Announcements | present | Body text tightened to verbatim this round; the CTA buttons ("Internship Portal for Companies," "Placement Portal for Companies," "Learn more" → policy PDFs) were missing before this round, now added |
| Messages — Director's and Head's full messages (with photos), behind "Read More" modals | `/` | Messages | **was missing, now added this round** | Added in full this round, shown directly rather than behind a hidden modal. A mid-sentence truncation in the Director's message source text ("...with proper perspectives. IIT") is reproduced verbatim, flagged on-page, not silently fixed |
| 14-step Procedure | `/procedure` (was `/#procedure` anchor) | Procedure | present | Moved to its own page this round, all 14 steps verbatim, including the two working links in step 1 |
| Footer: CCD Team column (Head of Centre, Faculty Coordinators, Student Coordinators, Administrative Staff) | site-wide | Footer | present | Fixed this round — this whole column was missing from the footer before |
| Footer: For Companies column (Placement Process, "and" dead link, Brochures, Placement Reports, F.A.Q.s, Internship Portal, Placement Portal) | site-wide | Footer | present / approved removal | All real links present; the broken `href="#"` "and" text between "Placement Process" and "Brochures" is **not** reproduced (it was always a dead no-op, not real content) |
| Footer: For Students column (Resume Builder & Resources, F.A.Q.s, Internship Portal, Placement Portal, DDay Portal) | site-wide | Footer | present | Fixed this round |
| Footer: Brand column (logo + name, LinkedIn/Email/Instagram icons, phone, copyright) | site-wide | Footer | present | Fixed this round — the Email icon had been dropped earlier (only 2 of 3 icons), now restored (official LinkedIn/Instagram brand assets + a plain Lucide mail icon) |
| Footer "© 2023" copyright | site-wide | Footer | present (corrected) | Auto-generates the current year, per the project's own stale-copyright flag |
| "Designed & developed by prakhar P :)" footer credit | site-wide | Footer | **approved removal** | Removed on your earlier instruction; recorded here as approved, not a silent drop |

## for_companies.html → `/recruiters`

| Element | Status | Notes |
|---|---|---|
| Eyebrow, H3 "For Companies", 5 cards (Brochures, Portals, Reports, Policies, F.A.Q.) | present | Rendered as a numbered ruled list on `/recruiters`, same 5 points, same body text |
| "Overall Brochure" / "Brochures Page" buttons | present | → `brochure-overall-2026` doc record / `/documents/brochures` |
| "Placement" / "Internship" portal buttons | present | Portal links are in the footer, not restated inline on `/recruiters` itself — a legitimate page-layout difference, not a content loss |
| "2024-2025" / "All Reports" buttons | present | → `report-2024-25` doc record / `/documents/reports` |
| "Placement Policies" / "Policies & Forms Page" | present | → `policy-placement-25-26` / `/documents/policies` |
| "FAQ Page" button | present | → `/recruiters/faq` |
| "Currently Disabled" / "Launching Soon" stale button titles | **approved removal** | These contradicted the fact the links were live; the audit itself recommended removing them, not carrying them over |

## for_students.html → `/students`

| Element | Status | Notes |
|---|---|---|
| Eyebrow, 4 cards (Policies/Forms/Docs, Portals, Resume Building, F.A.Q.) | present | Same structure as Recruiters |
| "Eligibility & Instructions" button | present | Added this round as a dedicated `eligibilityLink` on the page → `/students/eligibility` |
| "Policies Page" button | present | → `/documents/policies` |
| Portal buttons | present | In the footer |
| Resume tools (Overleaf, Figma, CV Generator) | present | Reproduced inside the F.A.Q. page (Q1), not the hub page, since that's where the source itself lists them |

## ccd_team.html → `/team`

| Element | Status | Notes |
|---|---|---|
| Head of Centre card | present | `/team` and `/team/leadership`, with photo (approved exception) |
| Overall Faculty Coordinators (3) | present | `/team` and `/team/faculty-coordinators`; fc1/fc2/fc3 mapping confirmed this round |
| Placement & Training Officers (2) | present | `/team`, with photo (approved exception) |
| Lead Student Coordinators 26-27 (17, by sub-team) | present | `/team` and `/team/lead-student-coordinators`, with photos (approved exception) |
| Student Coordinators heading (links out) | present | `/team` links to `/team/student-coordinators` |
| Department Placement Representatives heading (links out) | present | `/team` links to `/team/department-representatives` |
| Administrative Staff (5) | present | `/team#administrative-staff`, with photo (approved exception) |

## head_ccd.html, faculty_coordinators.html, lead_student_coordinators.html, student_coordinators.html, department_representatives.html

All verified record-for-record in the Team Section build (see `REPORT.md` §1f for the full count table: 1 Head + 9 Former Heads + 23 Faculty Coordinators + 75 Lead Student Coordinators (17 current + 58 archived) + 51 Student Coordinators + 53 Department Representatives + 5 Administrative Staff = 219 people, all **present**, including the two first-name-only Department Representative rows and the flagged/reconstructed historical LSC names, reproduced as-is).

## contact_us.html → `/contact`

| Element | Status | Notes |
|---|---|---|
| Address (3 lines) | present | Verbatim |
| Phone | present | |
| 4 emails with purposes | present | |
| Contact form (6 fields) | present | Fields match; submit button does not actually post anywhere — the source's own destination was an opaque third-party token, not invented |

## reports.html → `/documents/reports`

| Element | Status | Notes |
|---|---|---|
| 9 report PDFs | present | Built in an earlier round; Period/Date columns split for honesty (see `REPORT.md` §1d) |

## brochures.html → `/documents/brochures`

| Element | Status | Notes |
|---|---|---|
| 20 brochure cards (1 overall + 19 dept/school) | present | Catalog expanded this round from 3 to 21 records (includes the separate 2026 overall brochure referenced only from `for_companies.html`) |

## policies.html → `/documents/policies`

| Element | Status | Notes |
|---|---|---|
| 4 policy cards | present | |
| 8 form cards | present | Catalog expanded this round from 4 to 8 |
| 11× `https://www.example.com` placeholder links | **approved removal** | Template debris per the audit's own instruction, not carried over |

## faq_companies.html → `/recruiters/faq`, faq_students.html → `/students/faq`

| Element | Status | Notes |
|---|---|---|
| 7 Q&A each | present | Verbatim, built this round |
| Students Q7 "Is is required" typo | present | Reproduced verbatim, flagged on-page |

## eligibility.html → `/students/eligibility`

| Element | Status | Notes |
|---|---|---|
| 8 eligibility rules | present | Verbatim, built this round |

## industry_conclave.html → `/events/industry-conclave-2026`

| Element | Status | Notes |
|---|---|---|
| Hero, tagline, overview (3 paragraphs) | present | |
| Who Should Participate (4 items) | present | |
| Schedule (8 live rows) | present | Panelist names were missing from the first pass this round — found and added just now |
| Breakout Session | present | |
| Organizing Team — Faculty (4) and Student (3) | present | Names/roles only, no email/phone (no consent on file for these individuals) |
| Commented-out sections (duplicate overview, Event Formats/pricing, Travel & Accommodation, "Register Your Organization" CTA) | **approved removal (not live on source either)** | Explicitly flagged on-page as excluded, since the source itself has them commented out / not live |
| "Two-day" vs. one populated day | present (flagged, unresolved) | Genuine source inconsistency, not invented |
| Date conflict with the Home page card | **corrected this round** | Re-checked directly against `index.html`: both pages actually say 11 May 2026 — there was no real conflict; an earlier note in this project claiming the homepage said "5 April 2026" was wrong and has been corrected |

## leadership_summit.html → `/events/leadership-summit-2024`

| Element | Status | Notes |
|---|---|---|
| Nearly all content (hero, events, about, committee, sponsors, registration) | missing — reason: baked into images | The entire page's visible content is images (`hero.png`, `events.png`, etc.), not real text; OCR-reconstructing it was judged out of scope and risky (could misrepresent the source). Built as an honest archive-record stub instead |
| Contact text (address, `events_ccd@iitg.ac.in`, CCD link) | present | Added this round — this was real text, not image content |
| Brochure / Schedule (Google Drive) and Registration (MS Forms) links | present | Added this round, flagged as "not verified live, may have expired" |

---

## Summary of what this check actually changed

Three real, previously-silent gaps were found and fixed in this pass, not merely re-described:
1. **"Why Recruit From IIT Guwahati?"** — 4 cards + their full modal content existed as data (`why-recruit.json`) but were never rendered on any page.
2. **"Messages"** (Director + Head) — not on the new site at all before this round.
3. **Announcements had no CTA links/buttons**, and the Industry Conclave Home snippet was using the wrong source text (the event page's Overview, not the Home card's own text) — both fixed.

One standing claim in this project's own prior notes was found to be **wrong** and is corrected here: the supposed "5 April 2026 vs. 11 May 2026" date conflict between the Home page and the Industry Conclave page does not exist in the actual source — both say 11 May 2026.

Nothing else was found missing. The remaining gaps (external deep-links in the Disciplines modal, the Jonar Nader quote's typographic treatment, the hero image file used) are noted above as deliberate, non-content-losing differences, not silent omissions.
