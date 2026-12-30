# About Me — Ilya Sotoodenia (`stn-ilya`)

A modern, bilingual (**English / فارسی**) personal portfolio built with vanilla **HTML5, CSS3, and JavaScript** and deployed on **GitHub Pages**.

Live site: **https://stn-ilya.github.io/About-me/**

## Features

- **Obsidian & Warm Gold Split-Pane Design** — Sticky profile sidebar, rim-lit bento cards, subtle ambient glow, and corner frosted-glass navigation.
- **Bilingual (`EN` / `FA`) with True `LTR` / `RTL` Switching** — Powered by `Poppins`, `JetBrains Mono`, and `Vazirmatn`.
- **Dark & Light Themes** — Smooth toggle persisted in `localStorage`.
- **Interactive Projects Showcase** — Category filter pills, bespoke **Higgsfield-generated** artwork, live GitHub star/repo enrichment, and a detailed project modal.
- **Journey Timeline, Animated Skill Bars & Static Contact Hub** — Quick copy buttons, email draft composer, and mobile-responsive bottom dock navigation.

## Structure

```text
├── index.html          # Main markup (5 interactive tabs + modal)
├── css/style.css       # Design system, themes, RTL layout & responsiveness
├── js/
│   ├── data.js         # Editable bilingual content config
│   └── script.js       # Routing, theme/lang toggles, modal & GitHub API sync
└── images/
    ├── logo_stn.png    # STN monogram favicon
    ├── stn.jpg         # Profile visual
    ├── hero-banner.png # Generated with Higgsfield
    ├── proj-fingilish.png
    ├── proj-symbolic-gp.png
    └── proj-todo-app.png
```

## Customizing

All personal details, links, projects, skills, and future certifications or CV PDF path (`cvUrl`) can be edited inside [`js/data.js`](js/data.js).
