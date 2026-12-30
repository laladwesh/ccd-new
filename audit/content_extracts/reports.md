# reports.html

Source URL: https://iitg.ac.in/ccd/reports.html

## 1. Title / meta
- Title: "Placement Reports" — **FLAG: inconsistent title format vs. every other page (others all end "- CCD, IIT Guwahati"); this one doesn't.**

## 2. Headings
- H2: "Placement Reports"

## 3. Content
A "file manager" style grid of PDF file cards (view + download buttons), one per placement season, in this exact order:
1. 2025 - 2026 → assets/docs/reports/Placement_reports_2025_26.pdf
2. 2024 - 2025 → assets/docs/reports/Placement_reports_2024_25.pdf
3. 2023 - 2024 → assets/docs/reports/Placement_reports_2023_24.pdf
4. 2022 - 2023 → assets/docs/reports/Placement_reports_2022_23.pdf
5. 2021 - 2022 → assets/docs/reports/Placement_reports_2021_22.pdf
6. 2020 - 2021 → assets/docs/reports/Placement_reports_2020_21.pdf
7. 2019 - 2020 → assets/docs/reports/Placement_reports_2019_20.pdf
8. 2018 - 2019 → assets/docs/reports/Placement_reports_2018_19.pdf
9. 2003 - 2017 → assets/docs/reports/Placement_reports_2003_17.pdf

Each card has: an "external-link" (view in new tab) button and a "download" button, pointing to the same PDF, plus a file-type icon and the year-range label as text.

## 4. Links
All 9 report links as above; nav/footer/sidebar boilerplate otherwise.

## 9. Flags / issues
- **Broken placeholder link found:** the "2024-2025" card has a duplicated, extra "external-link" button whose href is literally `https://www.example.com` (a leftover placeholder), stacked on top of the correct view-button (both positioned `top:5px; left:5px` in the markup, so only one is likely visible/clickable depending on DOM order) — this is dead template debris and must not be carried into the redesign; use only the real PDF link.
- Page `<title>` doesn't follow the sitewide "<Page Name> - CCD, IIT Guwahati" convention — should be normalized.
- All document filenames follow the pattern `Placement_reports_<startyear>_<endyear(2-digit)>.pdf` except the earliest one covering 2003–2017 as a single combined file.
