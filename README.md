# ark310.github.io

> The interactive side of my portfolio: career journey, a filterable project explorer, a skills explorer and certifications, plus a hidden terminal mode. Press <kbd>~</kbd>.

![HTML](https://img.shields.io/badge/HTML-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![No build step](https://img.shields.io/badge/build-none-lightgrey)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Built with Claude Code](https://img.shields.io/badge/Built%20with-Claude%20Code-D97757?logo=anthropic&logoColor=white)

**Live:** https://portfolio.khatris.ca (mirror: https://ark310.github.io) · **Hub:** [Ark310/portfolio](https://github.com/Ark310/portfolio) · **Experience:** [Ark310/experience](https://github.com/Ark310/experience)

![Site preview](docs/preview.png)

## Overview

GitHub READMEs are great for depth but can't be interactive. This site is the 30-second version of my portfolio, built for a recruiter's first look:

- **Home**: who I am, the numbers (repos, commits, tests, certifications), the three things I do, three featured case studies, the latest milestones and a way to get in touch. Every block links deeper.
- **A page per project** (40): why I built it, the impact, the stack, related projects and previous/next links. Shareable URLs like `/projects/clearscreen/`.
- **Project explorer**: category filters (several at once) and search; links like `/projects/?cat=ai,experimental` open pre-filtered.
- **Journey, skills, certifications, experience, contact**: one page each. Tap any skill to see which roles and projects used it.
- **Side menu**: a rail on desktop that collapses to icons (remembered), a drawer on phones.
- **Terminal mode**: press <kbd>~</kbd> (or the `>_` button) on any page and try `help`, `projects --ai`, `open clearscreen`, `sudo hire-me`.

Light and dark themes, keyboard accessible (skip link, focus-trapped drawer), responsive down to 360 px, honours reduced motion, and readable with JavaScript off. No frameworks, web fonts, trackers or cookies. Lighthouse 98–100 in every category on mobile and desktop.

## How it works

```
data/*.json ──(private build script)──► every page as static HTML  +  assets/js/data.js
 projects · experience · skills · certs · profile                      (terminal + skill look-ups)
```

- `data/` is the single source of truth. The same JSON also feeds the portfolio hub and the "Why I built it / Impact" sections in every project README, so numbers match everywhere.
- The pages are **generated and committed**, so the repo has no build step and works from any static host or straight from `file://` (folder links are pointed at `index.html` there).
- `assets/js/app.js` only adds behaviour (menu, theme, filters, skill look-ups, the typed headline and count-up). It writes text with `textContent`, never `innerHTML`, and no page has inline scripts or styles, so a strict Content Security Policy works.
- `assets/js/terminal.js` is a pure command interpreter.

## Run locally

```bash
git clone https://github.com/Ark310/Ark310.github.io.git
cd Ark310.github.io
python -m http.server 8000   # or just open index.html
```

## Tests

```bash
node --test tests/*.test.mjs
```

The tests cover the side-menu state and drawer focus trap, `file://` link handling, category filters from the URL, the count-up, the bold/link text parser, the terminal (including unknown commands and repos), the `~` hotkey guard, skill-usage mapping, and WCAG AA contrast for every colour pair in both themes. The page generator has its own test suite in my private tooling (escaping, canonical links, sitemap, no inline scripts, stale-page detection). The site was also checked in a real browser at 1280 px and 375 px in light and dark mode, by keyboard only, with JavaScript off and from `file://`.

## 🤖 Built with AI

Designed and built with **Claude Code** from a written spec and plan, test-first for the generator and the JavaScript, with a browser pass for everything visual. I set the direction (Apple-clean look, recruiter-first home page, a terminal easter egg) and reviewed each step.

## License

MIT, see [LICENSE](LICENSE).
