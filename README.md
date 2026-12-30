# Donald Liang — Personal Portfolio (`my-site`)

Personal portfolio built with **Astro 5** and an optical **Liquid Glass** design system (Dark Obsidian + Daylight Crystal Glass), self-hosting **HarmonyOS Sans** (`woff2`) and showcasing four signature projects:

1. **EndfieldHUD (v1.4.0)** — Native macOS (Swift/Metal), Windows (C++/Direct3D 11), and shared Rust 3D desktop overlay
2. **Sounds of Yunnan** — Bilingual digital gallery adopted by the Yunnan Nationalities Museum (with live field-recording playback)
3. **Sino-Tibetan Language Divergence Database** — Open-source historical-linguistics full-stack platform with EdUHK
4. **KSPB 91.9 FM** — Student radio website, 8-tier badge & achievement directory, and RCS Zetta studio playout automation

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321/my-site/
npm run build    # Static build into dist/
```

## Replacing Optional Images & Contact Info

- **Personal Portrait**: Replace `public/media/sinotibetan/fw-mountains.jpg` or drop your photo at `public/media/portrait.jpg` and update `portraitFallback` in `src/data/site.ts`.
- **Public Email**: Set `email: 'you@example.com'` in `src/data/site.ts` to automatically enable an **Email** button in the footer and switch the navigation dock label from `Links` to `Contact`.

## Deployment

Pushing to `main` automatically builds and deploys the site to GitHub Pages via `.github/workflows/deploy.yml`.
