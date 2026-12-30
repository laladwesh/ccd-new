# CCD Redesign — File Inventory

Scope: everything under `ccd-redesign/` **except** `old_website/` (that legacy subsite is covered separately in `legacy_old_website.md`). Source: `public_html` copy, confirmed identical content to the live `iitg.ac.in/ccd` site for the 17 current root pages.

Total files in scope: **310** (across root HTML, `assets/`, `images/`, plus `manifest.json` / `sitemap.xml`).

## Root-level files (20)

| File | Type | Notes |
|---|---|---|
| index.html, for_companies.html, for_students.html, ccd_team.html, contact_us.html, head_ccd.html, faculty_coordinators.html, lead_student_coordinators.html, student_coordinators.html, department_representatives.html, reports.html, faq_companies.html, faq_students.html, policies.html, brochures.html, industry_conclave.html, eligibility.html | HTML | Current live pages (17). Content already fully extracted — see `CCD-new/source-snapshot/text/*.md` in the sibling project folder. |
| leadership_summit.html | HTML | Orphan event microsite (Leadership Summit 2024). Not in `sitemap.xml`. Images-only content, no alt text. Uses its own `images/` folder and CDN-hosted Bootstrap/Popper (not the shared `assets/` libraries). |
| manifest.json | manifest/config | PWA manifest. References logo via absolute `https://iitg.ac.in/ccd/assets/img/Logo/iitg-logo.png` (duplicated entries — same icon listed twice). |
| sitemap.xml | config | 15 URLs listed. Confirms `eligibility.html` is an intentional page. Does **not** list `department_representatives.html`, `student_coordinators.html` (duplicate of `lead_student_coordinators.html`?) or `leadership_summit.html`. |

## assets/bootstrap (3 files, 328K)
Bootstrap framework CSS + JS, vendored locally. Standard, no notes.

## assets/css (9 files, 56K)
| File | Notes |
|---|---|
| accordion-faq-list.css, accordion-faq-list-1.css | FAQ accordion styling (two variants — check for duplication/conflicts) |
| bs-theme-overrides.css | Bootstrap theme overrides |
| Documents-App-Browser.css | Used by policies/brochures/reports document-table pages |
| Navbar-Centered-Links-icons.css | Nav styling |
| swiper-icons.css | Icon font for an unused Swiper carousel component (see below) |
| zectStudio---Sidebar-Menu-by-bbbootstrap.css | Sidebar icon-menu styling (third-party template component) |
| **styles.min.css** | ⚠️ **Not referenced by any current page** — possibly unused leftover from a prior template pass. |
| **⚠️ `assets/css/for_students.html`** | **Misfiled.** This is a full HTML document (a near-duplicate of the real `for_students.html`) sitting inside the CSS folder, not a stylesheet. Looks like an accidental save/copy error in the original site. Flagged for the web team — recommend deleting or relocating, not porting into the redesign. |

## assets/docs (89 files, 710M total)

| Subfolder | Files | Size | Category | Notes |
|---|---|---|---|---|
| policies/ | 5 | 816K | PDF-policy | `Internship_Policies.pdf`, `Placement_Policies.pdf` (linked from index.html), `AIPC_Guidelines.pdf`, `Deferred.pdf` (linked from policies.html). `AIPC.pdf` unreferenced (see unused list — note `AIPC_Guidelines.pdf` **is** used, `AIPC.pdf` is a separate, unused file). |
| reports/ | 10 | 19M | PDF-report | Placement reports 2003–2026, one file per year-range. All referenced from reports.html. |
| forms/ | 9 | 4.7M | PDF-form | JAF, NOC, academic/collaborative-research forms. Linked from for_companies/for_students/policies pages. |
| brochures/ (direct + dept_26/) | ~22 | ~250M | PDF-brochure | Current-year brochures actively linked from brochures.html: `Overall-Brochure-2027.pdf` + 19 `dept_26/DB *.pdf` department brochures + `dept/DB Rural Technology.pdf`. |
| brochures/dept/ (legacy) | 30 | **414M** | PDF-brochure (stale) | Prior-year department brochures. **29 of 30 files here are not referenced by any current page** (only `DB Rural Technology.pdf` still is). See "Possibly unused assets" — this folder alone is 414MB of likely-stale storage. |
| brochures/dept_26/hss/, brochures/dept/hss/, brochures/profile/ | 7 | — | PDF-brochure (stale) | Also unreferenced (see below). |

⚠️ **`Overall-Brochure-2025.pdf`** sits alongside the 2026/2027 overall brochures but is not linked from any current page — likely a prior year's leftover.

## assets/fonts (8 files, 1.1M)
Font Awesome 4.7 webfont set (`.eot/.svg/.ttf/.woff/.woff2`) + its own `font-awesome.min.css`, plus `swiper-icons.woff`. All of these **are** used — they're pulled in via `@font-face`/`url()` in CSS, not via direct HTML `<link>`/`<img>` tags, so a naive HTML-only reference scan misses them. Confirmed by grepping the CSS files directly.
- Exception: **`FontAwesome.otf`** — genuinely unreferenced in any CSS `@font-face` rule. Likely a leftover format never wired in.

## assets/img (158 files, 95M)

| Folder | Files | Category | Notes |
|---|---|---|---|
| Logo/ | 1 | image-logo | `iitg-logo.png` — the official logo, used in header, footer, and favicon on all current pages. |
| Faculty Heads/ | 9 | image-person-photo | Head of CCD + faculty coordinator photos. 3 of 9 unreferenced currently (Vivek Padmanabha, indrani_kar, lalit_mohan_pandey — see unused list; likely former/incoming coordinators not yet wired into faculty_coordinators.html, or stale). |
| Former Heads/ | 9 | image-person-photo | Past Heads of CCD, used on head_ccd.html. |
| Administrative Staff/ | 7 | image-person-photo | 2 of 7 unreferenced (manash.jpg, nripen.png). |
| LSC25-26/, LSC26-27/ | 12 + 21 | image-person-photo | Student coordinator photos by year. Several per-year unreferenced (see unused list) — likely coordinators who changed/left before the page was updated. |
| OPC20-21 … OPC24-25/ | 9+9+10+25+7 = 60 | image-person-photo | "OPC" (Office/Overall Placement Coordinator?) photos by year — historical archive, used on student_coordinators.html / department_representatives.html. Many per-year unreferenced. |
| APCS-24/ | 18 | image-person-photo | ⚠️ **Entirely unreferenced** — no current page links into this folder at all (27MB). Likely a past event's ("APCS" — Annual Placement Conclave Summit?) photo set that was never wired up or has since been removed from its page. |
| TPO/ | 4 | image-person-photo | 2 of 4 unreferenced (Munish Sharma, Pranamika S. Kakati). |
| team/ | 6 | image-person-photo | ⚠️ **Entirely unreferenced.** Generic `avatar1.jpg`…`avatar6.jpg` filenames — looks like placeholder/template stock avatars, not real CCD people. Recommend excluding from the redesign (brief forbids stock photos of people). |
| products/ | 3 | image-banner-or-icon | ⚠️ Mostly unreferenced (2 of 3). Generic naming (`2.jpg`, `3.jpg`) suggests template leftovers. |
| life_at_iitg/ | 1 | image-banner-or-icon | Campus/hero photo, used on index.html hero. |
| Loose files directly in assets/img/ | 7 | mixed | `blob.svg` (hero decorative shape — used via inline CSS, initially flagged as unused by a naive scan but **is** used), `hero-img.jpg`, `devendra_jalihal.jpg` (Director photo, used), `talk_image.jpg` (used on industry_conclave.html), `ajeev-ahuja.jpeg` and `pk_iyer.jpg` ⚠️ **unreferenced** (likely conclave speaker photos never wired in, or from a removed section). |

## images/ (top-level, 14 files, 2.1M)
Used only by `leadership_summit.html` (its own separate asset folder, not shared with `assets/`): `hero.png`, `events.png`, `about.iitg.png`, `commitee.png`, `sponsors.png`, `registration-fees.png`, `qr.png`, `style.css`, `foot.png`, `footer.png`, `iitg-bg.png`. Plus **3 person photos duplicated from `assets/img/Faculty Heads/`**: `Vivek_Padmanabha.jpg`, `indrani_kar.jpg`, `lalit_mohan_pandey.jpg` — same people, stored twice in two different folders, and unreferenced by `leadership_summit.html` itself (so unused in both locations — see below).

## assets/js (6 files, 65K)
| File | Notes |
|---|---|
| bs-init.js, bold-and-bright.js, zectStudio---Sidebar-Menu-by-bbbootstrap-sidemenu.js | Used (menu/tooltips/theme init). |
| **script.min.js**, **smart-forms.min.min.js** | ⚠️ Unreferenced by any current page. `smart-forms.min.js` (no double `.min`) *is* used — this looks like a duplicate/renamed copy left behind. |

## Junk files (excluded, not sensitive)
`.DS_Store` (11 occurrences across `assets/`) and `Thumbs.db` (2 occurrences, both inside `old_website/`) — macOS/Windows filesystem metadata, zero content value, safe to delete, not sensitive.

---

## Possibly unused assets (94 files confirmed)

Cross-checked every image/PDF/font/CSS/JS file against all `href=`/`src=`/`url()` references across the 17 current pages + `leadership_summit.html` (including inline `style="background:url(...)"` and `@font-face` rules in CSS, to avoid false positives). Full list:

**Misfiled / template debris (2):**
- `assets/css/for_students.html` (a full HTML page inside the CSS folder)
- `assets/css/styles.min.css`
- `assets/js/script.min.js`
- `assets/js/smart-forms.min.min.js`

**Stale brochures — `assets/docs/brochures/dept/` (29 files, ~414MB) and related (7 more files in `dept/hss/`, `dept_26/hss/`, `brochures/profile/`):** prior-year department brochures superseded by `dept_26/`. See file_inventory table above for the full per-file list; raw list also saved at `audit/_unused_list_only.txt` for reference.

**Stale/unlinked policy doc (1):** `assets/docs/policies/AIPC.pdf` (note: `AIPC_Guidelines.pdf` is a different, used file).

**Unreferenced people photos (~45 files)** across `Faculty Heads/`, `Administrative Staff/`, `LSC25-26/`, `LSC26-27/`, `OPC23-24/`, `OPC24-25/`, `TPO/`, plus entire folders `APCS-24/` (18 files, 27MB), `team/` (6 generic avatar placeholders), `products/` (2 of 3 files), and loose `ajeev-ahuja.jpeg` / `pk_iyer.jpg`. These are each either: (a) a past year's coordinator/staff photo no longer shown because the roster changed, (b) a conclave speaker photo whose section was removed, or (c) template placeholder art that was never real CCD content. **Needs confirmation from CCD** on which of these represent real people whose photos should either be restored to a page or formally retired (see Phase 2 branding rule: only use already-published photos, flag each for permission).

**Duplicated-elsewhere, unused in both places (3):** `images/Vivek_Padmanabha.jpg`, `images/indrani_kar.jpg`, `images/lalit_mohan_pandey.jpg` — same three people's photos also sit in `assets/img/Faculty Heads/`, and in neither location are they currently linked from a live page.

Full machine-readable list: see `audit/_unused_list_only.txt` in this same folder (94 lines, one path per line).

**Total space potentially reclaimable if confirmed truly obsolete: roughly 440–450MB**, almost all of it the `brochures/dept/` legacy folder.
