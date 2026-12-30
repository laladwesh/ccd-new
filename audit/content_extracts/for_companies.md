# for_companies.html

Source URL: https://iitg.ac.in/ccd/for_companies.html

## 1. Title / meta
- Title: `For Companies - CCD, IIT Guwahati`
- Meta description: "Explore the comprehensive hub tailored for companies at IIT Guwahati's Career Development Centre (CCD). Access tools, policies, portal links, FAQs, and placement reports in one place, facilitating effective company-student interactions. Contact us at placement@iitg.ac.in for further assistance."
- Meta keywords: "For Companies, CCD, IIT Guwahati, Resource Hub, Tools, Policies, Portal Links, FAQs, Placement Reports, Effective Interactions, Contact, Career Development Centre"

## 2. Headings (document order)
- H3: "For Companies"
- H5: "Placement Brochures"
- H5: "Portals"
- H5: "Placement Reports"
- H5: "Policies and Documents"
- H5: "F. A. Q.\u00a0" (trailing nbsp)
(Eyebrow text above H3, not a heading tag: "Collection of resources to facilitate recruitment at IIT Guwahati")

## 3. Body text (verbatim)
Eyebrow/intro:
> Collection of resources to facilitate recruitment at IIT Guwahati

Card 1 — Placement Brochures:
> Overall brochure containing the steps for registration in placement season, department-wise brochures, profile-wise brochures and more.
Buttons: "Overall Brochure" (title attr "Currently Disabled"), "Brochures Page" (title attr "Launching Soon")

Card 2 — Portals:
> Provides a streamlined interface to connect with talented students, post job opportunities, and efficiently manage the placement and internship process.
Buttons: "Placement", "Internship"

Card 3 — Placement Reports:
> Comprehensive documents encompassing placement season summaries, departmental breakdowns, profile-specific analyses, and additional valuable information.
Buttons: "2024 - 2025" (title attr "Currently Disabled"), "All Reports" (title attr "Launching Soon")

Card 4 — Policies and Documents:
> Policies for the placement and intern recruitment season, All IITs' Placement Committee (AIPC) Guidelines, Job Application Form (JAF) and more.
Buttons: "Placement Policies", "Policies & Forms Page" (title attr "Launching Soon")

Card 5 — F.A.Q.:
> Provides essential information and answers commonly asked questions regarding the placement and internship process at IIT Guwahati.
Button: "FAQ Page"

**FLAG:** Buttons titled "Currently Disabled" and "Launching Soon" point to live, working URLs (not actually disabled in markup) — stale/contradictory UI copy. Should be reconciled in redesign (either the link truly launches content, in which case remove the "disabled/launching soon" label, or confirm with CCD staff).

## 4. Links (text → URL, resolved)
- Home → index.html
- For Companies (active/self) → for_companies.html
- For Students → for_students.html
- CCD Team → ccd_team.html
- Contact Us → contact_us.html
- "Overall Brochure" → https://iitg.ac.in/ccd/assets/docs/brochures/Overall-Brochure-2026.pdf
- "Brochures Page" → brochures.html
- "Placement" → https://iitg.ac.in/placements/auth/login/recruiter (external, target=_blank)
- "Internship" → https://iitg.ac.in/intern/auth/login/recruiter (external, target=_blank)
- "2024 - 2025" → https://iitg.ac.in/ccd/assets/docs/reports/Placement_reports_2024_25.pdf (target=_blank)
- "All Reports" → reports.html
- "Placement Policies" → https://iitg.ac.in/ccd/assets/docs/policies/Placement_Policies.pdf (target=_blank)
- "Policies & Forms Page" → policies.html
- "FAQ Page" → faq_companies.html
- Sidebar icons: Head Of Centre → head_ccd.html; Faculty Coordinators → faculty_coordinators.html; Student Coordinators → lead_student_coordinators.html; Placement Reports → reports.html; FAQ for companies → faq_companies.html; Docs & Policies → policies.html; Brochures → brochures.html
- Footer: Head of Centre → head_ccd.html; Faculty Coordinators → faculty_coordinators.html; Student Coordinators → lead_student_coordinators.html; Administrative Staff → ccd_team.html#administrative_staff; Placement Process → index.html#procedure; "and" → `#` (BROKEN/placeholder link); Brochures → brochures.html; Placement Reports → reports.html; F.A.Q.s → faq_companies.html; Internship Portal → https://iitg.ac.in/intern/auth/login/recruiter (has class="disabled"); Placement Portal → https://iitg.ac.in/placements/auth/login/recruiter; Resume Builder & Resources → for_students.html; F.A.Q.s (students) → faq_students.html; Internship Portal (students) → https://iitg.ac.in/intern/auth/login/; Placement Portal (students) → https://iitg.ac.in/placements/auth/login/; DDay Portal → https://iitg.ac.in/dday
- Social: LinkedIn https://www.linkedin.com/in/ccdiitg/; Email mailto:ccd@iitg.ac.in; Instagram https://www.instagram.com/ccd.iitg/
- Credit: "prakhar P" → https://p-prakhar.github.io/

**FLAG:** footer "and" link href="#" is a broken/empty placeholder link (same pattern seen on index.html).

## 5. Images
- assets/img/Logo/iitg-logo.png — no alt attribute (MISSING alt) — used in navbar and footer, width 50/40
- All icons in this page are inline SVG (Bootstrap Icons), not <img>, so no alt text applicable; decorative, no aria-hidden present (FLAG: should add aria-hidden="true" for accessibility since purely decorative next to text headings)

## 6. Tables
None on this page.

## 7. Forms
None (no <form> elements).

## 8. People
None named on this page.

## 9. Flags / issues
- Button labels "Currently Disabled" / "Launching Soon" (title attributes) contradict the fact the links are live and functional — confusing, should be cleaned up or the titles removed if content is in fact live.
- Footer "and" text is a dead link (href="#").
- Footer copyright year "© 2023" — stale (should auto-generate current year per Phase 3 requirements).
- Logo images have no alt text sitewide (will need to add "IIT Guwahati logo" alt text, per accessibility requirement).
- Google Fonts (Inter, Roboto) loaded from CDN; Bootstrap Icons loaded from jsDelivr CDN; Font Awesome loaded both as local file (assets/fonts/font-awesome.min.css) AND from cdnjs on other pages — redundant, consolidate in redesign.
