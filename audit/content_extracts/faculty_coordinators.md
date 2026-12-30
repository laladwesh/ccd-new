# faculty_coordinators.html

Source URL: https://iitg.ac.in/ccd/faculty_coordinators.html

## 1. Title / meta
- Title: "Faculty Coordinators & Department Faculty Coordinators - CCD, IIT Guwahati"
- Meta description: "Explore the dedicated page for Faculty Coordinators and Department Faculty Coordinators at IIT Guwahati's Career Development Centre (CCD). Connect with key personnel who facilitate student-company interactions. Find contact details for seamless coordination. Contact us: placement@iitg.ac.in."

## 2. Headings
- H2: "Department Faculty Coordinators" (main section)
- (Overall Faculty Coordinators — Thummer/Panda/Sen — repeated at top of this page, same as ccd_team.html)
- Footer H3s: "CCD Team", "For Companies", "For Students" (shared boilerplate)

## 3. People directory (verbatim, displayed text)

Overall Faculty Coordinators (duplicated from ccd_team.html, same people/roles/contacts — see ccd_team.md).

### Department / School / Centre Faculty Coordinators — "TENURE 2025-2026"
| Name | Dept/School/Centre | Email (displayed) |
|---|---|---|
| Prof. Nitin Chaudhary | Biosciences & Bioengineering | chaudhary@iitg.ac.in |
| Dr. Sumit Kumar | Chemical Engineering | s_kumar@iitg.ac.in |
| Dr. Samir Kr. Sarkar | Chemistry | sksarkar@iitg.ac.in |
| Dr. Santu Kar | Civil Engineering | skar@iitg.ac.in |
| Dr. Debayan Dhar | Design | debayan@iitg.ac.in |
| Dr. Ayon Ganguly | Mathematics | aganguly@iitg.ac.in |
| Dr. Vipul Dutta | Humanities & Social Sciences | vipul.dutta@iitg.ac.in |
| Dr. Biranchi Panda | Mechanical Engineering | pandabiranchi@iitg.ac.in |
| Dr. Abhishek Shrivastava | Linguistic Science and Technology | shri@iitg.ac.in — **FLAG: href is `maito:shri@iitg.ac.in` (typo, missing "l" — BROKEN mailto link, non-functional)** |
| Dr. Anirban Dasgupta | Electronics & Electrical Engineering | anirban.dasgupta@iitg.ac.in — **FLAG: same typo, href `maito:anirban.dasgupta@iitg.ac.in` — BROKEN mailto link** |
| Dr. Chandan Karfa | Computer Science & Engineering | ckarfa@iitg.ac.in |
| Dr. Sagar Surendra Deshmukh | School of Agro and Rural Technology | sagarsd@iitg.ac.in |
| Dr. E S N Raju P | Energy Science and Engineering | pesnraju88@iitg.ac.in |
| Prof. Subhash Thota | Physics | subhasht@iitg.ac.in |
| Ms. Aariya Sen | Business | aariyasen@iitg.ac.in |
| Dr. Rajiv Kumar Kar | Health Sciences and Technology | rajivkar@iitg.ac.in ; Homepage https://sites.google.com/view/rajivkumarkar/home |
| Dr. Kaustubh Dasgupta | Disaster Management & Research | kd@iitg.ac.in ; Homepage https://www.iitg.ac.in/iitg_faculty_details?name=Kaustubh-Dasgupta&fac=Y3dYeHVDMkNaaDVTYVNuTklpRURSdz09 |
| Dr. Ankush Bag | Nanotechnology | ankushbag@iitg.ac.in ; Homepage https://iitg.ac.in/eee/faculty_profile.php?name=abag |
| Dr. Biranchi Panda | Intelligent Cyber Physical Systems | pandabiranchi@iitg.ac.in ; Homepage https://iitg.ac.in/mech/faculty/pandabiranchi/ |
| Dr. Neeraj Kumar Sharma | Data Science and Artificial Intelligence | neerajs@iitg.ac.in ; Homepage https://www.iitg.ac.in/iitg_faculty_details?name=Neeraj%20Kumar-Sharma&fac=aVdZREsveGVNS1IwWDdicjZNNWE4dz09 |

**FLAG — Dr. Biranchi Panda appears 3 times** (Faculty Coordinator for Internship [overall], Mechanical Engineering dept coordinator, and Intelligent Cyber Physical Systems centre coordinator) — confirm with CCD staff whether this is intentional (one person holding multiple coordinator roles) or a data entry duplication.

**FLAG — widespread copy-paste leftovers in markup (not visible to site visitors, but dead/wrong links in HTML):** Many person cards (Rajiv Kumar Kar, Kaustubh Dasgupta, Ankush Bag, and others) contain an invisible leading `<a href="mailto:kuldeep.baishya@iitg.ac.in">&nbsp;</a>` (empty anchor, wrong person's email, zero-width space as text) immediately before the real, correctly-displayed mailto link. Likewise many cards contain an invisible `<a href="https://www.iitg.ac.in/iitg_faculty_details?name=Subhash-Thota&...">&nbsp;</a>` (Subhash Thota's homepage URL) before the real homepage link. These are non-visible, non-functional copy/paste artifacts from templating — harmless to end users but should be cleaned out of the markup in the rebuild, not reproduced.

## 4. Links
Nav/footer/sidebar identical boilerplate to other pages.

## 5. Images
Same photo for the 3 "Overall Faculty Coordinators" as ccd_team.html. Department-level coordinators on this page have **no photos** — name/contact only, no `<img>` element in their cards.

## 9. Flags / issues (summary)
- Two broken mailto links due to "maito:" typo (missing the letter "l"): Abhishek Shrivastava, Anirban Dasgupta.
- Widespread invisible copy-paste leftover anchors (wrong email/wrong homepage URL) in markup — cosmetically invisible but should not be carried into the rebuild.
- Dr. Biranchi Panda listed under 3 different roles/departments — needs confirmation.
- Department-level faculty coordinators have no photos (unlike the "Overall" 3 and all student coordinators) — team page should be designed to handle people with and without photos.
