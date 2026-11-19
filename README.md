# ark310.github.io

> The interactive side of my portfolio: career journey, a filterable project explorer, a skills explorer and certifications, plus a hidden terminal mode. Press <kbd>~</kbd>.

![HTML](https://img.shields.io/badge/HTML-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![No build step](https://img.shields.io/badge/build-none-lightgrey)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Built with Claude Code](https://img.shields.io/badge/Built%20with-Claude%20Code-D97757?logo=anthropic&logoColor=white)

**Live:** https://ark310.github.io · **Hub:** [Ark310/portfolio](https://github.com/Ark310/portfolio) · **Experience:** [Ark310/experience](https://github.com/Ark310/experience)

![Site preview](docs/preview.png)

## Overview

GitHub READMEs are great for depth but can't be interactive. This site is the 30-second version of my portfolio:

- **Journey**: roles, certifications and featured projects on one timeline, newest first.
- **Project explorer**: 40 projects with category filters and search. Open any card to see *why I built it* and *what changed*.
- **Skills explorer**: tap a skill to see which roles and projects actually used it.
- **Certifications**: highlights or all 44, with links to the certificate files and Microsoft Learn verification.
- **Terminal mode**: press <kbd>~</kbd> (or the `>_` button) and try `help`, `projects --ai`, `open knowledge-base-assistant`, `sudo hire-me`.

Light and dark themes, keyboard accessible, responsive down to 360 px, honours reduced motion. No frameworks, trackers or cookies.

## How it works

```
data/*.json  ──(private build script)──►  assets/js/data.js  ──►  index.html + app.js + terminal.js
 projects · experience · skills · certs · profile
```

- `data/` is the single source of truth. The same JSON also feeds the portfolio hub's gallery and the "Why I built it / Impact" sections in every project README, so numbers stay consistent everywhere.
- `assets/js/data.js` is generated from `data/` by my private portfolio tooling (it also writes the README sections), so the page works from `file://` and never fetches anything at runtime. If you fork this, edit `data.js` directly or regenerate it with `window.SHOWCASE = <combined JSON>;`.
- `assets/js/terminal.js` is a pure command interpreter; `assets/js/app.js` renders every section with `textContent`, never `innerHTML`.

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

The tests cover the terminal commands (including unknown commands and unknown repos), project filtering and search, the `~` hotkey guard (it types normally inside inputs), skill-usage mapping, the bold-text parser, and number formatting. The page itself was checked in a real browser at 1280 px and 375 px in light and dark mode, including the missing-data fallback.

## 🤖 Built with AI

Designed and built with **Claude Code** in one session, working from a written spec and plan with test-driven development for the JavaScript logic and a browser pass for everything visual. I set the direction (Apple-clean look with a terminal easter egg) and reviewed each step.

## License

MIT, see [LICENSE](LICENSE).
