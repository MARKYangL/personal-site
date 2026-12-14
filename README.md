# Yang Li · Personal Site

English | [简体中文](README.zh-CN.md)

Live: https://markyangl.github.io/personal-site/

A static personal site with no dependencies and no build step, in English and Chinese.

## Features

- **Bilingual.** The language follows the visitor's device (Chinese for a Chinese system, English otherwise). The `EN | 中` control switches it and remembers the choice, and `?lang=en` / `?lang=zh` opens a language directly.
- **iOS-style design.** System colours with one blue accent (`#0066CC`, iOS blue darkened so text and buttons meet WCAG AA 4.5:1 contrast), white 20 px cards on a `#F2F2F7` grouped background, and a translucent navigation bar. Light or dark follows the system.
- **Spring motion.** SwiftUI's `.smooth`, `.snappy` and `.bouncy` springs (0.5 s, bounce 0 / 0.15 / 0.3) are written as CSS `linear()` curves. Buttons scale to 0.96 when pressed and spring back.
- **System fonts.** No web fonts are bundled.
- **Terminal.** Press `/` or click Terminal in the footer; try `help`. `Esc` closes it.
- **Résumé.** `resume.pdf` is a one-page English résumé with no phone, email or city; LinkedIn is the contact.
- Share image, a 404 page, `robots.txt`, `sitemap.xml` and structured data for search engines.
- **Demo clip.** The Lens card plays a 9 s loop of the traffic camera on simulated traffic (no real footage), only while it is on screen.
- **Project screenshots.** Traffic Watch and Traffic Ask sit side by side on a wide screen, each with a still of its live page (a speed heatmap; an answered question with its chart and query).
- Responsive. With reduced motion turned on, movement becomes a 150 ms fade and the demo clip stays paused.

## Run locally

```bash
python3 -m http.server 8000
```

## Résumé

The résumé is written in `resume/resume.html` and printed to PDF with Playwright:

```bash
node resume/build.js
```

This writes `resume.pdf`, the public copy the site links to (LinkedIn, site and GitHub only). If `resume/contact.private.txt` exists (one line: phone | email | city), it also writes `resume/Yang_Li_Resume.pdf` for applications. Both of those files are git-ignored. The font is Carlito, a TrueType font with Calibri's metrics, so résumé parsers read the text cleanly.
