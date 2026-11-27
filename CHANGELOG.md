# Changelog

## 2.0.0 (2026-11-27)

The one-page site becomes a multi-page site.

- New recruiter-first home page: hero, proof numbers, three skill areas, three featured case studies, latest milestones, credentials, experience and a contact band.
- One static page per project (40), with related projects and previous/next links; the pop-up is gone.
- Separate pages for the journey, projects, skills, certifications, experience and contact, plus a 404 page.
- Side menu: a collapsible rail on desktop and a drawer on phones.
- Pages are generated from `data/` and committed: no build step, works from `file://` and with JavaScript off.
- Per-page titles, descriptions, canonical links and social previews; `sitemap.xml` and `robots.txt`.
- Terminal `open <repo>` now opens the project's page.
- WCAG AA contrast is tested for every colour pair in both themes.

## 1.0.0 (2026-09)

First version: a single page with the journey, project explorer, skills explorer, certifications and terminal mode.
