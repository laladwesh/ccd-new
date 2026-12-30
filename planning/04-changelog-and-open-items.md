# 4. Changelog of Changes Made in `CCD-new/`, and Open Items

All changes below were made directly to the 17 reference HTML pages (the content/asset source for the future Next.js build — no frontend/backend code has been written yet, per the stop point). Nothing in `public_html` (the original, read-only source) was touched.

## Changes made for confirmed decisions

| # | Change | Scope |
|---|---|---|
| 1 | Removed the "Designed & developed by prakhar P :)" footer credit and its link to a personal GitHub Pages site | All 17 pages |
| 2 | Replaced the hardcoded, stale footer year (`© 2023` on 16 pages, `© 2026` on `industry_conclave.html`) with a `<span id="copyright-year">` populated by a small inline script (`new Date().getFullYear()`) — the year is now always current, with no rebuild/edit needed | All 17 pages |
| 3 | Moved `old_website/` (the legacy 486-file, 182MB, multi-generation archive — Drupal → custom PHP → informal backup layer) to `archive/old_website/` | Whole folder, moved not deleted |
| 4 | Industry Conclave 2026: corrected the homepage teaser card's date from the stale/wrong "5 April 2026" to the confirmed **11 May 2026** (both the headline sentence and the small-print date line) | `index.html` |
| 5 | Industry Conclave 2026: converted the dedicated page's Overview section (3 paragraphs) and its meta description from present/future tense ("is a... platform that enables...", "brings together...") to past tense ("was a... platform that enabled...", "brought together...") | `industry_conclave.html` |
| 6 | Industry Conclave 2026: confirmed there is **no live registration CTA** to remove — both "Register Your Organization" buttons in the source were **already HTML-commented-out** (inactive) before this audit began. No markup change was needed here; noted for the record. | `industry_conclave.html` |
| 7 | Industry Conclave 2026: left the Schedule, Speakers, and Team sections' text untouched, as an archive record, per your instruction | `industry_conclave.html` |
| 8 | No key-figures strip exists anywhere on the current site (confirmed in the original audit) — so "do not publish placement statistics, no key-figures strip, no TBC placeholders" required **no removal action**; this is recorded here as a confirmed decision for the future build, not as a code change | N/A — confirmed, no file changed |
| 9 | Moved the `team/` folder (6 generic `avatar1.jpg`…`avatar6.jpg` placeholder-style files) and **55 unreferenced people photos** (53 originally flagged by the audit + 2 more found during the move — `assets/img/APCS-24/Aagam.jpg` and `Ashu.jpeg`, which the original scan missed because identically-named files exist elsewhere and are genuinely used, causing a filename-only false match) to `archive/unused_people_photos/`, preserving their original relative folder structure. **Not deleted, not published, not added to the data model** | 55 files, moved not deleted |

## Safe fixes made now

| # | Change | Scope / count |
|---|---|---|
| 10 | Fixed the `maito:` typo to `mailto:` on both broken links — **addresses left exactly as they were**, only the URI scheme changed | 2 links, `faculty_coordinators.html` (shri@iitg.ac.in, anirban.dasgupta@iitg.ac.in) |
| 11 | Removed the dead `href="https://www.example.com"` placeholder link blocks | **8 instances** in `reports.html`, **11 instances** in `policies.html` — each was a redundant, visually-invisible duplicate "external link" icon button stacked exactly behind a working one on the same document card; removing it changes no visible behavior |
| 12 | Replaced `href="#">and</a>` (a stray hyperlink around plain connector text in the footer's "For Companies" column) with plain, non-linked text "and" | 1 instance per page × 17 pages |
| 13 | Replaced `href="#">entrance examination</a>` (in the Ph.D. admission-process modal, where no real per-department link exists to point to) with plain, non-linked text | 1 instance, `index.html` only |
| 14 | **Left alone, correctly**: the `header_toggle-2` sidebar-toggle links that also use `href="#"` — these are functional JavaScript-driven UI controls (the sidebar collapse toggle), not dead content links, and removing them would break site functionality | 2 per page × 17 pages (not counted as a "fix," listed here so the count is accountable) |
| 15 | Corrected the wrong `<title>` tags (both previously copy-pasted from `faculty_coordinators.html`'s title) | `student_coordinators.html` → "Student Coordinators - CCD, IIT Guwahati"; `department_representatives.html` → "Department Placement Representatives - CCD, IIT Guwahati" |
| 16 | Corrected the inconsistent title (missing the site-wide "- CCD, IIT Guwahati" suffix) | `reports.html` → "Placement Reports - CCD, IIT Guwahati" |
| 17 | Pinned the Boxicons CDN link from the unpinned `@latest` to a fixed version, **confirmed against the live npm registry at the time of this work** (not guessed/from memory) | `boxicons@2.1.4`, all 17 pages |

## Round 2 — review fixes (this pass)

| # | Change | Scope |
|---|---|---|
| 18 | **Corrected a mistake from Round 1**: restored `assets/img/APCS-24/Aagam.jpg` and `assets/img/APCS-24/Ashu.jpeg` from `archive/unused_people_photos/` back to their original location. They are genuinely unused *at that path*, but the original scan's false-positive logic (matching by filename only) doesn't change that — a full link check confirmed they're not referenced anywhere, so this was actually a correct archive, logged for completeness in `audit/_restore_log.txt` with the reasoning. | 2 files |
| 19 | Ran a full image/link check across all 1,090 local references on all 17 pages (`audit/_full_link_image_check_rerun.md`). Found and fixed **2 real mistakes from Round 1**: `assets/img/LSC26-27/Rishav.PNG` and `assets/img/LSC26-27/Rahul.JPG` had been incorrectly archived as "unused" when they're actually referenced live on `ccd_team.html` and `lead_student_coordinators.html` — same false-positive pattern (filename collision with identically-named files used elsewhere). Restored. | 2 files |
| 20 | Confirmed (not fixed — can't be, without the real file from CCD): `assets/img/LSC26-27/Nikunj.png` is still missing. This is the **pre-existing broken image from the original Phase 1 audit** (already 404 on the live site itself), not something this project broke. | N/A |
| 21 | Took before/after screenshots (desktop + mobile) of the `example.com` link removal on `reports.html`/`policies.html`, per your instruction not to assume invisibility. **My first comparison was flawed** — it mixed in the unrelated footer fixes and showed a false "difference." Corrected by isolating the one variable (forced the hidden `.hover` CSS class visible in matched throwaway copies, holding everything else constant) and confirmed: the only detectable pixel difference is sub-pixel anti-aliasing jitter on a button's rounded border — not a content/position change. Full method and evidence in `audit/_screenshot_verification.md`; images in `screenshots/`. | 4 screenshot pairs |
| 22 | Applied the same dead-link removal to `brochures.html` (your instruction only named the other two pages originally; you then confirmed to apply it there too) — **20 instances removed** (1 in a slightly different single-line formatting variant, 19 in the main pattern). Verified zero remain. | `brochures.html` |
| 23 | Moved the remaining **41 non-photo "possibly unused" files** to `archive/unused_nonphoto_files/`, preserving relative folder structure, not deleted. Each re-verified individually not to be referenced before moving (3 initially flagged by a basename-only check turned out to be false positives — e.g. `CSE.pdf` matched because `DB CSE.pdf` is a different, used file — confirmed by checking full paths, not just filenames, this time). Full list below. | 41 files, moved not deleted |

### The 41 files moved to `archive/unused_nonphoto_files/`

```
assets/css/for_students.html                                            (misfiled debris — a full HTML page saved in the CSS folder)
assets/css/styles.min.css                                               (unused stylesheet)
assets/docs/brochures/Overall-Brochure-2025.pdf                         (superseded by 2026/2027 versions)
assets/docs/brochures/dept/CDMR.pdf
assets/docs/brochures/dept/CSE.pdf
assets/docs/brochures/dept/DB Biosciences and Bioengineering.pdf
assets/docs/brochures/dept/DB Centre for Intelligence Cyber-Physical-System.pdf
assets/docs/brochures/dept/DB Chemical .pdf
assets/docs/brochures/dept/DB Data Science.pdf
assets/docs/brochures/dept/DB Energy.pdf
assets/docs/brochures/dept/DB Health Science.pdf
assets/docs/brochures/dept/DB MS(R) E-Mobility.pdf
assets/docs/brochures/dept/DB Mathematics.pdf
assets/docs/brochures/dept/DB Mechanical.pdf
assets/docs/brochures/dept/DB Robotics and AI.pdf
assets/docs/brochures/dept/DB School of Business New.pdf
assets/docs/brochures/dept/DB School of Business Old.pdf
assets/docs/brochures/dept/DB School of Business.pdf
assets/docs/brochures/dept/DB School of Data Science and Artificial Intelligence.pdf
assets/docs/brochures/dept/DB School of Energy Science and Engineering.pdf
assets/docs/brochures/dept/DB School of Health Sciences and Technology.pdf
assets/docs/brochures/dept/EEE.pdf
assets/docs/brochures/dept/Mehta_Data_Science_DB.pdf
assets/docs/brochures/dept/dsai_brochure.pdf
assets/docs/brochures/dept/health science.pdf
assets/docs/brochures/dept/hss/hss_placement.pdf
assets/docs/brochures/dept/hss/stud_dev_std.pdf
assets/docs/brochures/dept/hss/stud_lib_arts.pdf
assets/docs/brochures/dept_26/hss/hss_placement.pdf                     (not superseded-stale, but genuinely unlinked from any page)
assets/docs/brochures/dept_26/hss/stud_dev_std.pdf                      (same)
assets/docs/brochures/dept_26/hss/stud_lib_arts.pdf                     (same)
assets/docs/brochures/profile/ML.pdf
assets/docs/policies/AIPC.pdf                                           (distinct from the still-used AIPC_Guidelines.pdf)
assets/fonts/FontAwesome.otf                                            (not referenced by any @font-face rule)
assets/img/products/2.jpg
assets/img/products/3.jpg
assets/js/script.min.js
assets/js/smart-forms.min.min.js                                        (distinct from the used smart-forms.min.js)
images/foot.png
images/footer.png
images/iitg-bg.png
```

## Not yet touched / explicitly out of scope

- No frontend or backend code has been written. No pages have been built. This is deliberate, per your stop point — now doubly so, since the information architecture itself is being redesigned (see the new sitemap/design-direction deliverables) rather than carried over from the old site.

---

## Open items (listed only — none decided, none resolved)

1. **Official NIRF/QS figures** — the Director's message, the Head's message, and the rankings modal give three different NIRF figures and two different QS citation-rank figures for the same institute/year.
2. **`fc1ccd`/`fc2ccd`/`fc3ccd@iitg.ac.in` alias-to-person mapping** — `ccd_team.html`/`faculty_coordinators.html` assign these to one set of three people; `industry_conclave.html` assigns the same three aliases to a different set of three people.
3. **Contact form destination** — `contact_us.html`'s form posts through an opaque third-party form-handling token with no visible destination email in the markup.
4. **The 55 archived unused people photos (including `team/avatar1–6.jpg`)** — moved to `archive/unused_people_photos/` as instructed, kept off the data model, not published. Whether any of them represent real people whose photo should eventually be restored (with consent) is still open.
5. **Navigation placement** for `eligibility.html`, `student_coordinators.html`, `department_representatives.html`, and `leadership_summit.html` — all four currently work as pages but have no confirmed home in the new site's nav/sidebar/footer. Modeled as `NavItem.active: false` placeholders in the content model (deliverable 2) until you decide.
6. **The two corrected `mailto:` links' addresses** (`shri@iitg.ac.in`, `anirban.dasgupta@iitg.ac.in`) — only the broken scheme was fixed, per your instruction; whether the addresses themselves are current/correct was not verified and is flagged, not assumed.
7. (New, surfaced during this pass) **`brochures.html`'s 20 unaddressed `example.com` placeholder links** — see "Not yet touched" above.
8. (New, surfaced during this pass) **The ~39 non-people-photo "possibly unused" files** (stale PDFs, misfiled HTML, duplicate JS, unused font) from the original audit — not moved or archived yet, no instruction covered them.
