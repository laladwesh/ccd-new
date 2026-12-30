# CCD Website (IIT Guwahati) — Phase 1 Audit: `inventory.md`

Source: `public_html` (copied read-only into `ccd-redesign`, 794 files, ~990MB), cross-checked against the live site `https://iitg.ac.in/ccd` (fetched politely, 1 request/sec, public pages only; `robots.txt` returns 404 — no crawl restrictions found).

Full verbatim per-page content extracts: `audit/content_extracts/*.md` (one file per page). Page-by-page summary table and people roster: `audit/_pages_summary.md`.

---

## 1. Sitemap

Confirmed from `sitemap.xml` (shipped in `public_html`) + live crawl + in-page link discovery. All 17 pages below are **byte-for-byte identical** between the live site and the local `public_html` copy.

| # | File | In `sitemap.xml`? | In main nav? | Title | Purpose |
|---|---|---|---|---|---|
| 1 | `index.html` | ✅ (as `/ccd/`) | ✅ Home | Home - CCD, IIT Guwahati | Homepage: hero, conclave card, "why recruit" cards, announcements, 14-step procedure, director/head messages, footer |
| 2 | `for_companies.html` | ✅ | ✅ | For Companies - CCD, IIT Guwahati | Recruiter resource hub |
| 3 | `for_students.html` | ✅ | ✅ | For Students - CCD, IIT Guwahati | Student resource hub |
| 4 | `ccd_team.html` | ✅ | ✅ | Placement Team - CCD, IIT Guwahati | Team hub (aggregates head/faculty/student coordinators/admin staff) |
| 5 | `contact_us.html` | ✅ | ✅ | Team & Contact - CCD, IIT Guwahati | Address, phone, 4 emails, contact form |
| 6 | `head_ccd.html` | ✅ | sidebar icon | Head of the Center - CCD, IIT Guwahati | Current Head + 9 Former Heads |
| 7 | `faculty_coordinators.html` | ✅ | sidebar icon | Faculty Coordinators & Department Faculty Coordinators - CCD, IIT Guwahati | Full faculty coordinator roster |
| 8 | `lead_student_coordinators.html` | ✅ | sidebar icon | Student Placement Coordinators - CCD, IIT Guwahati | Current LSCs (26-27) + historical archive 2020-26 |
| 9 | `student_coordinators.html` | ✅ | footer only | **wrong title** (copy of faculty_coordinators.html's) | 51 Student Coordinators by function |
| 10 | `department_representatives.html` | ❌ **not in sitemap.xml** | not linked from nav/footer — only cross-links | **wrong title** (copy of faculty_coordinators.html's) | 53 dept. placement reps table |
| 11 | `reports.html` | ✅ | sidebar icon | **inconsistent title** (missing site suffix) | 9 placement report PDFs, 2003–2026 |
| 12 | `brochures.html` | ✅ | sidebar icon | Brochures - CCD, IIT Guwahati | 20 brochure PDFs |
| 13 | `policies.html` | ✅ | sidebar icon | Policies & Forms - CCD, IIT Guwahati | 4 policy + 8 form PDFs |
| 14 | `faq_companies.html` | ✅ | sidebar icon | F.A.Q. for Companies - CCD, IIT Guwahati | 7-Q recruiter FAQ accordion |
| 15 | `faq_students.html` | ✅ | cross-link only | F.A.Q. for Students - CCD, IIT Guwahati | 7-Q student FAQ accordion |
| 16 | `eligibility.html` | ✅ | **orphan — not in any nav/sidebar/footer**, only linked from `for_students.html` | Eligibility & Instructions - CCD, IIT Guwahati | Placement eligibility rules |
| 17 | `industry_conclave.html` | ❌ not in sitemap.xml | linked from homepage card only | Industry Conclave 2026 - CCD, IIT Guwahati | Conclave landing page (schedule/speakers/team) |
| 18 | `leadership_summit.html` | ❌ not in sitemap.xml, not linked from any page | **fully orphaned** | "Leadership Summit" (generic, no site branding) | Separate 2024 event microsite, images-only content, no alt text, external Google Drive/MS-Forms links |

**Incoming-link map** (which pages link to which) is detailed per-page in `audit/content_extracts/*.md`; headline points:
- `index.html` is the hub: links to all 5 top-nav pages + 7 sidebar-icon pages + `industry_conclave.html`.
- `ccd_team.html` fans out to `head_ccd.html`, `faculty_coordinators.html`, `lead_student_coordinators.html`, and an in-page anchor for Administrative Staff.
- `student_coordinators.html` and `department_representatives.html` are reachable only via secondary cross-links (footer / team page), not the primary header nav.
- `eligibility.html`, `industry_conclave.html`, and `leadership_summit.html` have no footer/header presence at all — found only via sitemap.xml or in-body links.

## 2. Navigation structure

**Top nav (`<nav id="mainNav">`, identical on every page):** Home · For Companies · For Students · CCD Team · Contact Us. No dropdowns/sub-items in the markup.

**Sidebar icon rail (`<aside id="sidemenu">`, identical on every page):** Head Of Centre → `head_ccd.html` · Faculty Coordinators → `faculty_coordinators.html` · Student Coordinators → `lead_student_coordinators.html` · Placement Reports → `reports.html` · FAQ for companies → `faq_companies.html` · Docs & Policies → `policies.html` · Brochures → `brochures.html`.

**Footer (4 informal columns, identical on every page):**
- *CCD Team:* Head of Centre, Faculty Coordinators, Student Coordinators, Administrative Staff (anchor)
- *For Companies:* Placement Process (`index.html#procedure`) + broken "and" (`href="#"`) + Brochures, Placement Reports, F.A.Q.s, Internship Portal (`class="disabled"`), Placement Portal
- *For Students:* Resume Builder & Resources, F.A.Q.s, Internship Portal, Placement Portal, DDay Portal
- *Brand column:* logo + name, LinkedIn/Email/Instagram icons, phone, copyright line

No nav path reaches `student_coordinators.html`, `department_representatives.html`, `eligibility.html`, `industry_conclave.html`, or `leadership_summit.html` directly from the header/sidebar/footer — see Sitemap table above for how each is actually reached.

## 3. Content inventory

Full verbatim text for every page is in `audit/content_extracts/<page>.md` — procedure steps, announcements, FAQ Q&As, director/head messages, rankings table, extracurricular/admission/disciplines panel text, all PDFs titles and links, all team rosters with names/roles/emails/phones where published. Nothing is paraphrased in those files; this document only indexes them.

**Key figures found on-site (use these, not invented numbers):**
- NIRF Engineering 2025: rank 8 (rankings modal) — *but* Director's message says "retained the 7th position... for the consecutive 9th year" and "9th best university" (see Needs Confirmation #1)
- NIRF Overall 2025: rank 11
- QS World University Ranking 2026: 334 (also stated as "42nd globally" in Research Citations per Faculty by Director's message vs. "32" by Head's message — conflict, see #1)
- QS World University Ranking by subject (Engineering & Technology) 2025: 140
- India Today Rankings (Engineering) 2025: 5
- Student population: ~8,600; 11 departments, 5 schools, 9 centres (Head's message) — note disciplines modal actually lists 11 departments / 5 schools / 10 centres (off by one vs. Head's message text)
- Founded 1994, first intake 65 students (1995)
- 10 hostels; 30+ active clubs; 3 annual festivals (Alcheringa 19 editions, Techniche 14 editions)
- Library: 7,500 sq. m, 4-storey
- Supercomputers: PARAM-Kamrupa (838 TF), PARAMISHAN (250 TF)
- **No placement-specific statistics (offer count, recruiter count, companies visited, package figures) appear anywhere on the current site.** The "key-figures strip" called for in Phase 3 of the design brief has **no source data** — must show "TBC" and go under Needs Confirmation.

**People/roster totals:** ~175 distinct named individuals across all pages (full roster in `audit/_pages_summary.md`); every name, role, email/phone is reproduced in the content extracts, not invented.

## 4. Assets

Full catalog: `audit/file_inventory.md` (310 files in active scope, excl. `old_website/`). Full machine list of unused files: `audit/_unused_list_only.txt`.

- **310 files** in active scope: 18 HTML (17 live pages + orphan `leadership_summit.html`), `manifest.json`, `sitemap.xml`, plus `assets/` (bootstrap, css, docs, fonts, img, js) and a separate top-level `images/` folder used only by `leadership_summit.html`.
- `assets/docs` alone is **89 files, 710MB** — policies (5), reports (10), forms (9), and a large brochures tree.
- **94 files confirmed possibly-unused** (~440–450MB reclaimable, almost all from one folder):
  - 2 pieces of misfiled debris: a full HTML page accidentally saved at `assets/css/for_students.html`, and an unused `styles.min.css`
  - 2 duplicate/stale JS files (`script.min.js`, `smart-forms.min.min.js`)
  - **`assets/docs/brochures/dept/` — 29 of 30 files, ~414MB** of prior-year department brochures superseded by `dept_26/`
  - 1 stale policy PDF (`AIPC.pdf`, distinct from the still-used `AIPC_Guidelines.pdf`)
  - ~45 unreferenced people photos scattered across `Faculty Heads/`, `Administrative Staff/`, `LSC25-26/26-27/`, `OPC` year-folders, `TPO/`
  - **Two entire unused photo folders**: `APCS-24/` (18 files, 27MB — an apparently-removed event's photo set) and **`team/` (6 generic `avatar1.jpg`…`avatar6.jpg` files that look like placeholder/template stock photos, not real CCD people)** — flagging this one specifically against the brief's "no stock photos of people" rule; recommend excluding it from the redesign entirely rather than treating it as a real-person photo needing permission
  - 3 files duplicated across two folders (`Vivek_Padmanabha.jpg`, `indrani_kar.jpg`, `lalit_mohan_pandey.jpg` exist in both `assets/img/Faculty Heads/` and the top-level `images/`, unused in both places)
- **1 known-broken image on the live site**: `assets/img/LSC26-27/Nikunj.png` returns 404 (confirmed both exact case and lowercase) — not fixable without the real file from CCD.
- **1 broken internal reference**: `leadership_summit.html` links to `assets/img/favicon.ico`, which does not exist anywhere in the tree.
- Font Awesome 4.7's webfont set and `swiper-icons.woff` initially looked unused by an HTML-only scan but are genuinely used via CSS `@font-face`/`url()` — confirmed by checking the CSS directly, not flagged as unused. `FontAwesome.otf` specifically *is* genuinely unreferenced in any CSS rule.
- External (CDN/non-local) resources used: Bootstrap 5 (local copy); Google Fonts (Inter, Roboto); Font Awesome **6.6.0** via CDN *in addition to* the vendored Font Awesome **4.7** webfont — two different versions of the same icon library loaded simultaneously, worth consolidating; Boxicons via CDN pinned to `@latest` — an unpinned version is a stability/reproducibility risk.
- `public_html`/`ccd-redesign` holds ~486 additional files (182MB) beyond the 310 in active scope — the `old_website/` legacy subsite, covered in its own section below.

## 5. Links

Full catalog: `audit/link_check.md`.

- **Only one broken internal file reference** across all 18 pages: `leadership_summit.html` → missing `favicon.ico`.
- **Two broken mailto links** (typo `maito:` instead of `mailto:`) on `faculty_coordinators.html`, for Dr. Anirban Dasgupta and a second coordinator — confirmed independently by both the content-extraction pass and this mechanical link check.
- **Dead placeholder links**: `href="https://www.example.com"` appears 12+ times across `reports.html` and `policies.html` (template debris, never replaced); `href="#"` used as an inert no-op in a few nav/footer spots (e.g. the "and" text between "Placement Process" and "Brochures" in the footer).
- **126 external link instances** cataloged across ~20 domains — institute's own subdomains/portals (48), LinkedIn profiles (26), department/school/centre pages split inconsistently between `iitg.ac.in` and `www.iitg.ac.in` (25, cosmetic inconsistency to normalize), CDNs (jsDelivr, cdnjs, Google Fonts), entrance-exam authority sites, two personal portfolio sites (footer dev credit + one coordinator bio), and `leadership_summit.html`'s external Google Drive/MS Forms links.
- **One off-institute-domain hosted image**: `industry_conclave.html` loads an image from a third-party AWS S3 bucket rather than the institute's own `assets/img/` — a stale-link risk outside institute control, and inconsistent with official-branding expectations; recommend re-hosting under the institute's own assets.

## 6. Excluded (sensitive)

**None found.** A full scan of all 794 files in `public_html`/`ccd-redesign` (including the legacy `old_website/` subtree) for `.env`, config files, database credentials, passwords, API keys, and tokens — by filename pattern and by grepping all 44 `.php` files for connection-string/credential patterns — found nothing of that kind.

Excluded as **junk, not sensitive** (OS-generated artifacts, not copied forward into any build output): 11× `.DS_Store` (macOS Finder metadata, scattered through `assets/`) and 2× `Thumbs.db` (Windows thumbnail cache, both inside `old_website/`).

## 7. Legacy `old_website/` (out of current live scope)

Full survey: `audit/legacy_old_website.md`. Summary: **486 files, 182MB**, not referenced by any of the 17 live pages and absent from `sitemap.xml` — a stacked, multi-generational archive:
- A **second-generation custom-PHP site** at the folder root (`index.php`, `pages/*.php` — 38 page templates including old director/head messages, old placement procedure, old FAQs, old brochures/reports pages) plus its supporting `css/js/fonts/images/img/downloads/` (an `intra/` subfolder holds year-by-year placement-statistics PDFs 2013–14 through 2018–19 — public aggregate data, not confidential).
- A **third, older generation** nested inside it at `old_website/public_html/`: Drupal CMS theme CSS files — meaning the site's history is Drupal → custom PHP → today's static HTML.
- A **fourth, informal backup layer** at `old_website/old/`: near-duplicate PHP files with developer notes as filenames (e.g. `index(old team members changed).php`), its own nested `Thumbs.db` junk, and licensed commercial font families (`fonts/eco/`, `fonts/itc/`, `fonts/LigatureSymbols/`) whose license terms should be checked before any reuse.
- No credentials or secrets found anywhere in this tree.

## 8. Needs confirmation

1. **Director's vs. Head's vs. rankings-modal numbers disagree.** Director's message: NIRF "7th position... 9th year," "9th best university," QS citations rank "42." Head's message: NIRF rank "8," QS citations rank "32." Rankings modal: NIRF Engineering "8." Three different NIRF figures and two different QS citation figures for the same institute in the same year. **Do not pick one — ask CCD/Institute comms which is current.**
2. **Industry Conclave 2026 date/status conflict.** Homepage ("Industry Conclave 2026 happened... Held on 5 April 2026," past tense) vs. `industry_conclave.html` itself (upcoming two-day event, 11 May 2026, live registration CTA). These cannot both be true on the same live site.
3. **fc1ccd/fc2ccd/fc3ccd@iitg.ac.in alias-to-name mapping conflict.** `ccd_team.html`/`faculty_coordinators.html` assign these to Dr. Rajkumar P. Thummer / Dr. Biranchi Panda / Dr. Aariya Sen; `industry_conclave.html` assigns the same three aliases to Dr. Rishikesh / Dr. Omkar / Dr. Abraham. Needs CCD confirmation of the current, correct assignment before the new team page is built.
4. **No placement outcome statistics anywhere on-site** (offers, recruiters, companies, average/highest package). The design brief's "key-figures strip" has nothing to source from — needs real figures from CCD or must ship as "TBC."
5. **Contact form destination is opaque.** `contact_us.html`'s form posts through a third-party "Bootstrap Studio" form-handling token with no visible destination email in the markup — need the real destination (or confirmation it should be rebuilt against one of the 4 published CCD emails) before reproducing it.
6. **Footer copyright says "© 2023"** while page content references 2025/2026 rankings and a 2026 conclave — confirmed stale, to be replaced with an auto-generated year in the rebuild (per brief, Phase 4).
7. **Department disciplines count mismatch**: Head's message prose says "nine interdisciplinary centres," the disciplines modal itself lists 10 centre links. Needs confirmation of the correct current count.
8. **Two broken `maito:` (typo) mailto links** on `faculty_coordinators.html` (Dr. Abhishek Shrivastava, Dr. Anirban Dasgupta) — likely should be `mailto:`, but the intended destination addresses should be confirmed, not guessed, in case the typo also altered the address.
9. **`eligibility.html`, `industry_conclave.html`, `leadership_summit.html`, `student_coordinators.html`, `department_representatives.html`** are all reachable only by indirect/no links today. Confirm desired nav placement for each in the redesign (brief requires keeping every working link, so all five need a real home in the new nav/footer, not just preserved as dead-reachable files).
10. **`leadership_summit.html`** is a self-contained 2024 event microsite with its own non-CCD-branded navbar, no alt text on any image (all content is baked into PNGs), and external Drive/Forms links that may have since expired/closed. Needs confirmation on whether this is still "live" content to carry forward, archive, or retire.
11. **Attribution footer line** ("Designed & developed by prakhar P :)," linking to a personal GitHub Pages site) appears on every current page. Flag for CCD's decision on whether this stays on an official institutional redesign.
12. **`old_website/` legacy subsite** (486 files, 182MB, three stacked prior generations — Drupal → custom PHP → today's static HTML — plus an informal backup layer; not referenced by any current live page) — scope decision needed: exclude entirely, or migrate specific historical content (old placement stats, past Directors'/Heads' messages, old brochures) into an "Archive" section? See `audit/legacy_old_website.md`.
13. **Unpinned CDN dependency**: Boxicons is loaded via `@latest` with no version pin — a stability/reproducibility risk worth fixing in the rebuild even though it's not a content question. Also two different Font Awesome versions (4.7 vendored + 6.6.0 CDN) load simultaneously — worth consolidating to one.
14. **94 possibly-unused asset files (~440–450MB)** flagged in `audit/file_inventory.md` — each needs a human check before being dropped from the rebuild, especially the ~45 unreferenced people photos (could be real former coordinators/staff whose page entry was removed, not necessarily safe to discard) and the `APCS-24/` event-photo folder (27MB, entirely unwired).
15. **`team/` folder (6 generic `avatar1.jpg`…`avatar6.jpg` files)** reads as placeholder/template stock photography, not real CCD people, and is currently unused by any page — recommend confirming this is template debris to be deleted rather than photos of real people needing permission, since the brief forbids stock photos of people.
16. **`leadership_summit.html` has a broken favicon link** (`assets/img/favicon.ico`, missing) and loads its own separate Bootstrap/Popper CDN copy and its own `images/` folder rather than the shared `assets/` — confirm whether this page should be folded into the main site's asset/branding system or kept/retired as a standalone microsite.
17. **An image on `industry_conclave.html` is hosted on a third-party AWS S3 bucket**, not the institute's own storage — recommend re-hosting under institute control; needs the original/official source file from CCD, not a re-download of the third-party copy, to do this properly.
18. **Two Font Awesome versions loaded at once** (see #13) and **`styles.min.css` / `script.min.js` / `smart-forms.min.min.js`** appear to be unused leftover/duplicate files from a prior template pass — candidates to drop, pending confirmation nothing else depends on them.

---

*Audit complete as of this writing. All three detailed catalogs (`audit/file_inventory.md`, `audit/link_check.md`, `audit/legacy_old_website.md`) are finalized and referenced above. This inventory is now ready for your review and approval before Phase 3/4 design work begins, per the brief.*
