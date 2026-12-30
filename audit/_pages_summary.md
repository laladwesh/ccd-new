# CCD Website — Page-by-Page Summary (Phase 1 audit)

Scope note: index.html was analyzed separately by the parent session (not duplicated here). All other 15 originally-listed pages, plus one additional page discovered mid-audit (eligibility.html, linked only from for_students.html), are covered below. Full verbatim extraction for each page lives in `source-snapshot/text/<page>.md`.

| Page | URL | Title | Purpose |
|---|---|---|---|
| for_companies.html | /ccd/for_companies.html | For Companies - CCD, IIT Guwahati | Resource hub hub for recruiters: brochures, portals, reports, policies, FAQ |
| for_students.html | /ccd/for_students.html | For Students - CCD, IIT Guwahati | Resource hub for students: policies/forms, portals, resume tools, FAQ |
| eligibility.html | /ccd/eligibility.html | Eligibility & Instructions - CCD, IIT Guwahati | Placement eligibility rules for students (not in main nav) |
| ccd_team.html | /ccd/ccd_team.html | Placement Team - CCD, IIT Guwahati | Team hub aggregating Head, Faculty Coordinators, Lead Student Coordinators, Admin Staff |
| faculty_coordinators.html | /ccd/faculty_coordinators.html | Faculty Coordinators & Department Faculty Coordinators - CCD, IIT Guwahati | Full roster of overall + per-department faculty coordinators |
| lead_student_coordinators.html | /ccd/lead_student_coordinators.html | Student Placement Coordinators - CCD, IIT Guwahati | Current (26-27) Lead Student Coordinators + historical archive (accordion, 20-21 through 25-26) |
| student_coordinators.html | /ccd/student_coordinators.html | (wrong title — copied from faculty_coordinators.html) | Larger team of 51 Student Coordinators grouped by function |
| department_representatives.html | /ccd/department_representatives.html | (wrong title — copied from faculty_coordinators.html) | Table of 53 department placement representatives (name/programme/specialisation) |
| head_ccd.html | /ccd/head_ccd.html | Head of the Center - CCD, IIT Guwahati | Current Head of Centre + 9 Former Heads (1994–2024 history) |
| contact_us.html | /ccd/contact_us.html | Team & Contact - CCD, IIT Guwahati | Official address, phone, 4 contact emails, contact form |
| reports.html | /ccd/reports.html | Placement Reports (inconsistent title format) | 9 placement report PDFs, 2003–2026 |
| brochures.html | /ccd/brochures.html | Brochures - CCD, IIT Guwahati | 20 brochure PDFs (overall + department/school-wise) |
| policies.html | /ccd/policies.html | Policies & Forms - CCD, IIT Guwahati | 4 policy PDFs + 8 form PDFs |
| faq_companies.html | /ccd/faq_companies.html | F.A.Q. for Companies - CCD, IIT Guwahati | 7-question FAQ accordion for recruiters |
| faq_students.html | /ccd/faq_students.html | F.A.Q. for Students - CCD, IIT Guwahati | 7-question FAQ accordion for students (resume rules) |
| industry_conclave.html | /ccd/industry_conclave.html | Industry Conclave 2026 - CCD, IIT Guwahati | Standalone-styled event landing page: schedule, speakers, organizing team |

## People found, by page (name — role — email if any)

**ccd_team.html / head_ccd.html:** Dr. John Jose — Head of Centre, hocccd@iitg.ac.in. Former Heads (9, 2005–2024, see head_ccd.md). Overall Faculty Coordinators: Dr. Rajkumar P. Thummer (fc1ccd@iitg.ac.in), Dr. Biranchi Panda (fc2ccd@iitg.ac.in), Dr. Aariya Sen (fc3ccd@iitg.ac.in, href mismatch flagged). Placement/Training Officers: Ms. Akangshita Goswami (cdo.ccd@iitg.ac.in), Mr. Vishesh Jindal (pdt.ccd@iitg.ac.in). Lead Student Coordinators 26-27 (19, see ccd_team.md for full phone/LinkedIn list). Administrative Staff (5): Bablu Das (bablu@iitg.ac.in), Rupinder Singh (rupinder@iitg.ac.in), Durga Sarma (durga.s@iitg.ac.in), Abhinab Jyoti Boruah (abhinab19@rnd.iitg.ac.in), Perkyson Shadap (pshadap@rnd.iitg.ac.in).

**faculty_coordinators.html:** 20 department/school/centre-level faculty coordinators with individual emails — see faculty_coordinators.md for full list (includes 2 broken "maito:" mailto links: Dr. Abhishek Shrivastava, Dr. Anirban Dasgupta).

**lead_student_coordinators.html:** same 19 current LSCs as above, plus historical archive of ~60 past coordinators (2020-21 through 2025-26), names only, no contact info.

**student_coordinators.html:** 51 current Student Coordinators (broader team below the Leads), names only, no contact info, grouped Industry Liaison/Logistics-Operations/Logistics-Technical/Training & Skilling.

**department_representatives.html:** 53 department placement representatives, name/programme/specialisation table, no contact info.

**contact_us.html:** no named individuals; gives the 4 official CCD email addresses (ccd@, placement@, internship@, tpo@iitg.ac.in) and the one official postal address.

**industry_conclave.html:** Organizing Team — Faculty: Dr. John Jose (hocccd@iitg.ac.in), Dr. Rishikesh (fc1ccd@iitg.ac.in), Dr. Omkar (fc2ccd@iitg.ac.in), Dr. Abraham (fc3ccd@iitg.ac.in) — **these fc1/fc2/fc3 email-to-name mappings conflict with ccd_team.html/faculty_coordinators.html, needs confirmation.** Student: Saksham K. Bansal, Chandrashekhar Rao, Avinash Gupta (all "Lead Student Coordinator", phone only). Plus named external panelists (Mayank Joshi/Microsoft, Chitra Hariharan/Renesas, Aditya Dholakia/Texas Instruments, Zubin Sethna/Microsoft, Nanda Kumar Srinivasan/Renesas, Sachin Gulati/American Express) and internal moderators (John Jose, Omkar S. Deshmukh).

**Rough total distinct named individuals across all pages: ~175** (19 current LSCs + 51 student coordinators + 53 dept reps + ~20 faculty coordinators + 9 former heads + 5 admin staff + ~60 historical LSC archive names + a handful of industry-conclave-only people, with some overlap/duplication across pages e.g. Biranchi Panda, John Jose appearing multiple times).

## Major cross-page issues found (see individual .md files for full detail)
1. **Date/status conflict:** index.html describes Industry Conclave 2026 as already having happened (5 April 2026, past tense) while industry_conclave.html describes it as an upcoming two-day event on 11 May 2026 with a live registration-contact CTA. Needs resolution with CCD staff.
2. **fc1ccd/fc2ccd/fc3ccd@iitg.ac.in email aliases are assigned to different named people** on ccd_team.html/faculty_coordinators.html vs. industry_conclave.html.
3. **Two broken mailto links** (typo "maito:" instead of "mailto:") on faculty_coordinators.html.
4. **At least 12 occurrences of a dead `https://www.example.com` placeholder link** scattered across reports.html (1) and policies.html (11) — leftover template debris, cosmetically invisible duplicate buttons but present in markup.
5. **Wrong/stale `<title>` tags** on student_coordinators.html and department_representatives.html (both copy-pasted from faculty_coordinators.html).
6. **Inconsistent title format** on reports.html (missing the "- CCD, IIT Guwahati" suffix every other page has).
7. **Inconsistent portal URLs** (trailing slash / `/recruiter` suffix differences) across for_students.html, for_companies.html, and the shared footer.
8. Broken footer `href="#"` ("and" text) repeated on every single page.
9. Stale "© 2023" copyright footer on every page (sitewide).
10. Alt-text coverage for images is inconsistent sitewide — missing on most logos/staff photos, present on Lead Student Coordinator photos.
11. Contact form on contact_us.html uses an opaque third-party ("Bootstrap Studio") recipient token with no visible destination email — needs CCD confirmation before rebuilding.
12. eligibility.html exists but isn't linked from any nav/sidebar/footer — orphan page, must be added to sitemap.

## Pages that failed to parse
None — all 15 originally-assigned pages plus eligibility.html were successfully read and extracted.
