# CCD Redesign — Link Check

Scope: the 17 current root HTML pages + `leadership_summit.html`. Internal links checked against actual files on disk under `ccd-redesign/`. External links cataloged by domain (not re-fetched here — the parent session already fetched the live site directly for content verification; this is a static catalog only).

## Broken internal links (file does not exist on disk)

| Page | Link as written | Issue |
|---|---|---|
| `leadership_summit.html` | `assets/img/favicon.ico` | File does not exist anywhere in `ccd-redesign` (outside `old_website`). Favicon simply 404s for this one page. |

Only **one** genuinely broken internal file reference was found across all 18 pages. Every internal link on the 17 main CCD pages resolves to a real file.

## Malformed mailto links (typo, not a missing file)

| Page | Link as written | Issue |
|---|---|---|
| `faculty_coordinators.html` | `maito:anirban.dasgupta@iitg.ac.in` | Typo: `maito:` instead of `mailto:` — link does nothing when clicked (browser treats it as a relative URL to a non-existent local page, not an email action). |
| `faculty_coordinators.html` | `maito:shri@iitg.ac.in` | Same typo. |

(These were also independently surfaced during the earlier content-extraction pass — confirmed here mechanically.)

## Dead placeholder links

`href="https://www.example.com"` appears as a non-functional placeholder link in `reports.html` and `policies.html` (12+ occurrences total) — template debris that was never replaced with a real destination.

`href="#"` appears as an inert placeholder in several nav/footer spots (e.g. `index.html` footer "and" text between "Placement Process" and "Brochures"; `head_ccd.html` PhD "entrance examination" link) — functions as a no-op, not a true broken link, but worth cleaning up in the redesign rather than carrying it forward.

## External links (cataloged, not fetched)

126 external link instances found, across these domains (count = number of link occurrences, not unique URLs):

| Domain | Count | Purpose |
|---|---|---|
| iitg.ac.in | 48 | Institute's own other pages/portals (department pages, placement/intern portals, DDay portal) |
| www.linkedin.com | 26 | Faculty/staff LinkedIn profile links (team pages) |
| www.iitg.ac.in | 25 | Department/school/centre pages (note: mixed use of `iitg.ac.in` vs `www.iitg.ac.in` — inconsistent, both resolve but should be normalized in the redesign) |
| cdn.jsdelivr.net | 5 | Boxicons CSS, and (on leadership_summit.html only) Bootstrap/Popper JS |
| sites.google.com | 2 | Two faculty personal pages |
| fonts.googleapis.com | 2 | Google Fonts (Inter, Roboto) |
| drive.google.com | 2 | Leadership Summit brochure/schedule files hosted on Google Drive, not the institute's own storage |
| forms.office.com | 1 | Leadership Summit registration form (Microsoft Forms, external to IITG) |
| swc.iitg.ac.in, fac.iitg.ac.in | 1 each | Other IITG subsystems |
| cdnjs.cloudflare.com | 1 | Font Awesome 6 CDN (index.html also loads a *second*, different Font Awesome via its own vendored 4.7 webfont — redundant/duplicate icon library, worth consolidating in the redesign) |
| p-prakhar.github.io, nitish6174.github.io | 1 each | Personal portfolio sites of past student developers (footer "designed & developed by" credit, and one coordinator bio link) |
| jeeadv.ac.in, gate.iitk.ac.in, jam.iisc.ac.in, www.ceed.iitb.ac.in, www.uceed.iitb.ac.in, iimcat.ac.in | 1 each | Entrance-exam authority sites, linked from the "Rigorous Admission Process" modal |
| www.instagram.com | 1 | CCD Instagram |
| www.figma.com, www.overleaf.com | 1 each | Resume template links (for_students.html) |
| https://www.example.com | 1 (see above) | Dead placeholder |

None of these were fetched in this pass (no network calls made by this task — the parent session is responsible for any live-reachability check it wants against the real internet). This is a static catalog only, suitable for a redirect/link map and for flagging inconsistent `www.` usage.

## Note on an off-domain hosted image

`industry_conclave.html` references an image hosted on a third-party AWS S3 bucket (`nufab-prod-images.s3.ap-south-1.amazonaws.com`) rather than the institute's own `assets/img/`. Flag for the web team: should this image be re-hosted under the institute's own assets before the redesign goes live? Third-party storage outside institute control is a stale-link risk (the bucket owner could remove it at any time) and is inconsistent with "official branding" expectations.
