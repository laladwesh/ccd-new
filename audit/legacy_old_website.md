# CCD Redesign — Legacy `old_website/` Survey

**Scope note:** `old_website/` is **not** part of the current live CCD site. None of its files are referenced from any of the 17 current root HTML pages or `leadership_summit.html`, and it is absent from the current `sitemap.xml`. It appears to be an archived copy of one or more earlier generations of the CCD website, kept on disk for historical reference rather than actively served. This is a structural/scope-level summary only — no page-by-page content extraction was done, per instruction.

**Total size: 182MB across 486 files.**

## Top-level structure

| Folder/file | Files | Size | What it looks like |
|---|---|---|---|
| `index.php`, `hocccd_msg.php`, `googled7fc4ad57f42c24a.html`, `sitemap.xml`, `Acco_Guwahati.pdf` | 5 | — | Root of what looks like the **second-generation** CCD site: a custom PHP site (not a CMS). `index.php` title: "Center for Career Development, IIT Guwahati". `googled7fc4ad57f42c24a.html` is a Google Search Console site-verification file. `sitemap.xml` here lists 20 URLs — a different, larger page set than the current site's 15. |
| `pages/` | 38 | 380K | The PHP site's actual page templates: `home.php`, `director_msg.php`, `hocccd_msg.php` / `hocccd_msg1.php`, `coordinators_new22.php`, `faculty.php`, `placement_procedure.php`, `placement_policies.php`, `intern_policies.php`, `past_recruiters.php`, `brochure.php`, `faqs.php`, several `plac_reports_2015-16*.php` / `prev_reports*.php` variants (with "(old)" duplicates already present inside this legacy folder too — i.e. this legacy site itself had accumulated its own legacy cruft), `about_iitg.php`, `academics.php`, `achievments.php` [sic], `facilities.php`, `life_at_IITG.php`, `hotels_and_cabs.php`, `reaching_iitg.php`, `research.php`, `swc.php`, `office.php`/`office2.php`, `sidebar.php`, `grad_students.php`, `advisor_CCD.php`. Only `pages/index.php` carries a `<title>` tag; the rest have none set. |
| `css/`, `js/`, `fonts/` | 24 + 20 + 4 = 48 | 450K + 249K + 300K | Supporting assets for the PHP site. |
| `images/`, `img/` | 64 + 103 = 167 | 9.3M + 24M | Two separate, overlapping image folders (naming inconsistency carried over from that era — the current site has the same `images/` vs `assets/img/` split). |
| `downloads/` | 49 | 80M | Historical PDFs: old placement reports, forms, brochures from that era. Includes `downloads/index.php` and `downloads/ishan.php` (a named personal script — unclear purpose, not inspected further per scope). |
| `intra/` | 30 | 4.8M | A separate historical "intranet" placement-stats archive: `intra/index.html` plus `intra/downloads/` containing year-by-year placement statistics PDFs (2013–14 through 2018–19, plus several day-by-day "Placement Stats Day-N.pdf" files from what looks like one specific placement season, and one oddly-named `xyz.pdf`). This is public placement-statistics data, not confidential — no credentials or personal data beyond aggregate stats were found. |
| `public_html/` | 24 | 450K | ⚠️ **A third, even older generation nested inside this legacy folder**: a **Drupal CMS** theme's CSS files (`aggregator.css`, `ckeditor.css`, `colorbox_style.css`, `nice_menus.css`, `system.base.css`, `poll.css`, `rate.css`, etc.) — i.e. the CCD site was once built on Drupal, before the custom-PHP generation, before the current static-HTML generation. Three generations of the site are now stacked on disk. |
| `old/` | 125 | 62M | ⚠️ **A fourth layer** — this legacy folder's *own* "old" backup, with its own `css/`, `js/`, `fonts/` (including `fonts/eco/`, `fonts/itc/`, `fonts/LigatureSymbols/` — licensed commercial font families, worth checking licensing before any reuse), `downloads/`, `img/`, and `assets/img/`. Contains near-duplicate PHP files like `index(old team members changed).php`, `index(without scrolling to desired div).php`, `index1.php` — these filenames are themselves informal version-history notes left by a past developer rather than real distinct pages. |
| **`Thumbs.db` junk (2 files)** | — | — | `old/assets/img/Thumbs.db` and `old/img/Thumbs.db` — Windows thumbnail cache, zero content value, not sensitive, safe to delete. |

## Assessment

This folder is a multi-generational archive (**Drupal → custom PHP → current static HTML**, with an extra informal backup layer on top) rather than a single coherent "previous version." It very likely contains genuinely historical content (old placement statistics, old brochures, old team photos, old messages from past Directors/Heads) that could have reference value, but:

- None of it is live or linked today.
- Several of its own sub-layers (`old/`, the oddly-named PHP variants) are themselves stale copies of stale copies.
- No credentials, API keys, or `.env`/config secrets were found anywhere in this tree (confirmed during the Step 0 sensitive-file scan).
- Licensed font families inside `old/fonts/` should not be reused in the redesign without confirming license terms.

**Flag for the site owner / CCD team — needs confirmation:**
1. Should any specific historical content from `old_website/` (e.g. pre-2015 placement reports, past Directors'/Heads' messages, past brochures) be deliberately surfaced somewhere in the redesign (e.g. an "Archive" or "Placement History" section), or is it purely historical and safe to leave untouched/archived outside the live site?
2. Is `old_website/` itself meant to be preserved as a historical record (e.g. for institutional archiving), or can it be dropped entirely from any future deployment once the redesign ships? Recommend **not** carrying any of it into the new site's active file structure either way — treat it as reference material only, consulted by hand if a specific historical fact needs verifying, never auto-ported.
3. No page-by-page content audit of the 38 `pages/*.php` templates, the Drupal `public_html/` theme, or the `old/` backup was performed, in line with the "lighter-touch" scope for this folder — if the CCD team wants a full content inventory of any specific legacy page (e.g. to confirm a historical statistic), that would need a separate, explicit follow-up task.
