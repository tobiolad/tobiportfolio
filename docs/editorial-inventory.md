# Portfolio inventory against master (74125ba)

The original Vite site has a single public path (/). Keep #top, #main, #home, #work, #experience, #publications, #resources, #resource-grid, #kit-ai-evaluation-toolkit, #kit-ai-evaluation-toolkit-details, #recommendations, #about and #contact. Keep the existing Kit component and environment configuration, LinkedIn link, static assets, SEO fallback, head, sitemap, hosting redirects and scripts.

- 16 existing projects in src/data/portfolio.ts. Retain every title in the project index, including the past venture and its agent. Add the self-review article separately. Show all five original fields for each of the six public case studies. The Inscend case study and Source Agent are also accessible from #inscend.
- 13 roles, education, capabilities and five programs move to career detail. Retain all 23 recommendations. The original six logos, five metrics, two focus entries and About text are on #career.
- Nine publications and recognition items and five newsletter entries move to the reading list. The LinkedIn newsletter and Kit resource remain separate on the homepage.
- Keep email, LinkedIn, GitHub, X, keyboard navigation and a light-only color scheme. Retain the real portrait on the career page.
- Review older venture references in projects, career, publication copy, generated noscript fallback and public/llms.txt before release. All projects remain available.

## Evidence

- https://www.linkedin.com/pulse/what-happens-when-ai-double-checks-its-own-work-tobi-oladimeji-alvbc
- https://github.com/tobiolad/ont-communities (docs/screenshots/map.png and overview.png, November 15, 2026 run)
- https://github.com/tobiolad/ont-communities/blob/main/docs/DATA_QUALITY_REPORT.md
- https://luma.com/buildersundayswaterloo

## Map reproduction

The homepage uses a new visualization of the same Ontario Builds: Communities CSV audited in the portfolio project. It is a November 2026 snapshot. Of 2,272 records, 65 have no coordinates and 3 have multiple points. The 2,204 mapped records comprise 1,810 complete, 302 under construction and 92 in planning. Several projects share locations. The counts refer to records, even when markers overlap.

Run scripts/ontario_map.py with the original CSV and the two Natural Earth 1:10m ZIP archives. It checks the CSV against the checksum in the original audit before generating src/data/ontario.json. Only projected paths and counts are included in the built map.

- [Original CSV](https://data.ontario.ca/dataset/aefd72d3-f67c-44ed-b017-b74e7ecd9258/resource/36f92c5b-0c8b-4a4b-b4c5-d15a43894297/download/ontbuilds-communities-20260914.csv)
- [Open Government Licence – Ontario](https://www.ontario.ca/page/open-government-licence-ontario)
- [Natural Earth administrative boundaries](https://naturalearth.s3.amazonaws.com/10m_cultural/ne_10m_admin_1_states_provinces.zip)
- [Natural Earth lakes](https://naturalearth.s3.amazonaws.com/10m_physical/ne_10m_lakes.zip)
