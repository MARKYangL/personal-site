# Yang Li · Personal Site

English | [简体中文](README.zh-CN.md)

Live: https://markyangl.github.io/personal-site/

A static personal site with no dependencies and no build step, in English and Chinese.

## Features

- **Bilingual.** The language follows the visitor's device (Chinese for a Chinese system, English otherwise). The `EN | 中` control switches it and remembers the choice, which the project pages on the same site (Lens, Traffic Watch, Traffic Ask, Traffic Insights) share, and `?lang=en` / `?lang=zh` opens a language directly.
- **iOS-style design.** System colours with one blue accent (`#0066CC`, iOS blue darkened so text and buttons meet WCAG AA 4.5:1 contrast), the side projects as white 20 px cards on a `#F2F2F7` grouped background (About, Highlights and Journey are plain text and rows with hairlines, no cards and no headline metrics), and a translucent navigation bar. Light or dark follows the system.
- **Spring motion.** SwiftUI's `.smooth` and `.snappy` springs (0.5 s, bounce 0 / 0.15) are written as CSS `linear()` curves. Buttons scale to 0.96 when pressed and settle back without a bounce. Nothing fades in on scroll.
- **System fonts.** No web fonts are bundled.
- **Terminal.** Press `/` or click Terminal in the footer; try `help`. `Esc` closes it.
- Share image, a 404 page, `robots.txt`, `sitemap.xml` and structured data for search engines.
- **Demo clips.** The Lens card plays two loops, only while they are on screen: 9 s of the traffic camera on simulated traffic (no real footage), and 14 s of Lens filters on its four drawn demo scenes (a lake, a pixel-art game level, a rainy neon city and a sakura street), recorded from Lens's showcase tour.
- **Project screenshots.** Traffic Watch and Traffic Ask sit side by side on a wide screen, each with a still of its live page (a speed heatmap; an answered question with its chart and query).
- Responsive. With reduced motion turned on, movement becomes a 150 ms fade and the demo clip stays paused.

## Run locally

```bash
python3 -m http.server 8000
```
