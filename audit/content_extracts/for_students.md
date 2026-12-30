# for_students.html

Source URL: https://iitg.ac.in/ccd/for_students.html

## 1. Title / meta
- Title: `For Students - CCD, IIT Guwahati`
- Meta description: " Discover a comprehensive resource hub for students at IIT Guwahati's Career Development Centre (CCD). Access tools, policies, portal links, and FAQs all in one place for streamlined student-company interactions. Contact us at placement@iitg.ac.in for further assistance."
- Meta keywords: "For Students, CCD, IIT Guwahati, Resource Hub, Tools, Policies, Portal Links, FAQs, Streamlined Interactions, Contact, Career Development Centre"

## 2. Headings
- H3: "For Students"
- H5: "Policies, Forms & Docs"
- H5: "Portals"
- H5: "Resume Building"
- H5: "F. A. Q."

## 3. Body text (verbatim)
Eyebrow: "Collection of resources to facilitate recruitment at IIT Guwahati"

Card — Policies, Forms & Docs:
> Policies for the placement and intern recruitment season, internship NOC form, collaborative research declaration form and more
Buttons: "Eligibility & Instructions" (→ eligibility.html), "Policies Page" (→ policies.html)

Card — Portals:
> The internship and placement portals for students offer comprehensive platforms to discover, apply, and secure placements and internships
Buttons: "Placement", "Internship", "DDay"

Card — Resume Building:
> Convenient and user-friendly platforms like Overleaf, Figma and Resume Builder for creating resumes adhering to the IITG CV format.
Buttons: "LaTeX", "Figma", "Web"

Card — F.A.Q.:
> Compilation for students addressing various queries, including resume-related doubts. If none answer your queries, contact the SPCs.
Buttons: "FAQ Page", "Contact SPCs"

## 4. Links
- Nav: Home→index.html, For Companies→for_companies.html, For Students(active)→for_students.html, CCD Team→ccd_team.html, Contact Us→contact_us.html
- "Eligibility & Instructions" → https://iitg.ac.in/ccd/eligibility.html (target=_blank) — **NOTE: this page was not in the original crawl list; it exists and must be fetched (see flag below)**
- "Policies Page" → policies.html
- "Placement" → https://iitg.ac.in/placements/auth/login (target=_blank) — note: no trailing slash, differs slightly from footer's version with trailing slash
- "Internship" → https://iitg.ac.in/intern/auth/login (target=_blank)
- "DDay" → https://iitg.ac.in/dday (target=_blank)
- "LaTeX" → https://www.overleaf.com/latex/templates/iit-guwahati-resume/fvqtppmzhvxn (external, target=_blank)
- "Figma" → https://www.figma.com/community/file/1057731080039016074/IIT-Guwahati-Resume/CV-Template/IIT-Guwahati-Resume%2FCV-Template (external, target=_blank)
- "Web" → https://swc.iitg.ac.in/resume-builder (external, target=_blank) — different subdomain (IITG Software/Web Cell)
- "FAQ Page" → faq_students.html
- "Contact SPCs" → lead_student_coordinators.html
- Footer/sidebar: identical to for_companies.html (see that file) — includes broken `href="#"` ("and" text) and stale "© 2023" copyright.

## 5. Images
- Logo img, no alt (same as all pages).
- Card icons are SVG placeholders left as HTML comments in source (`<!-- SVG icon -->`) — i.e., the icon markup is literally missing/commented out on this page (FLAG: visually broken — icon slot present but empty).

## 6. Tables
None.

## 7. Forms
None.

## 8. People
None named.

## 9. Flags / issues
- **eligibility.html** is linked from this page but was NOT in our original 16-page crawl list — must fetch this page too before the audit is complete.
- Icon elements left as empty HTML comments (`<!-- SVG icon -->`) instead of actual icons — visual bug on live site.
- Portal URLs are inconsistent across pages: this page uses `https://iitg.ac.in/placements/auth/login` and `.../intern/auth/login` (no trailing slash), while the footer (shared across all pages) uses `.../placements/auth/login/` and `.../intern/auth/login/` (with trailing slash) and index.html's announcement section uses `.../auth/login/recruiter`. Functionally likely equivalent but inconsistent — worth normalizing to one canonical link per portal in the redesign and confirming with CCD staff which is correct.
- Resume "Web" builder link points to swc.iitg.ac.in (Software Cell), a different subdomain than iitg.ac.in/ccd — confirm this is still correct/active.
- Same stale copyright year and dead footer link as other pages.
