# Full Image/Link Check — Re-run After Archiving (2026-12-28)

Checked all 1,090 local `href=`/`src=` references across all 17 HTML pages against files actually present on disk.

## First pass: 8 missing

- `assets/img/LSC26-27/Rishav.PNG`, `assets/img/LSC26-27/Rahul.JPG` — referenced on `ccd_team.html` and `lead_student_coordinators.html`. **Cause: both had been mistakenly archived** as "unused" by the earlier audit pass (same class of false-positive as `Aagam.jpg`/`Ashu.jpeg`). **Fixed**: restored from `archive/unused_people_photos/` to their original location. Logged in `audit/_restore_log.txt`.
- `assets/img/LSC26-27/Nikunj.png` — referenced on the same 2 pages. **Not archived, not restorable by this project**: this is the pre-existing broken image already identified in the original Phase 1 audit, confirmed 404 on the live `iitg.ac.in/ccd` site itself. CCD needs to supply the real file.
- `assets/img/favicon.ico` (×2, both on `leadership_summit.html`) — pre-existing broken reference identified in the original audit; the file has never existed anywhere in the tree (not a product of archiving).

## Second pass (after restoring the 2 mistakenly-archived files): 4 missing

Only the 2 pre-existing, already-documented issues remain:
- `assets/img/LSC26-27/Nikunj.png` (×2 page references) — needs the real file from CCD.
- `assets/img/favicon.ico` (×2 page references, 1 page) — needs a real favicon file for the orphan Leadership Summit microsite, or that page's own asset references need fixing when its nav-placement/retirement decision is made.

No other broken references exist across the 17 pages. 1,090 references checked, 1,086 resolve correctly.
