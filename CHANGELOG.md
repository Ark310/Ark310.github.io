# Changelog

## 2.1.1 (2026-12-01)

Now served from its own home.

- The site lives at https://portfolio.khatris.ca; https://ark310.github.io stays as a mirror.
- Canonical links, the sitemap, robots.txt and security.txt point at the new address, so search engines index one copy.

## 2.1.0 (2026-11-27)

Ready to be self-hosted.

- Every page carries a Content-Security-Policy and a version marker, so a deploy can check it is serving the right release.
- New `/.well-known/security.txt` with a contact address for security reports.
- Repo-only files (tests, `.gitignore`, `.nojekyll`) are left out of release archives.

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
