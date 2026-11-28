# CLAUDE.md — notes for editing alvaroaguirre.com

Personal site, built with [Astro](https://astro.build) and deployed to GitHub Pages
on every push to `master` (see `.github/workflows/deploy.yml`).

The site started in 2020 as a Jekyll page; in 2026 it was rebuilt from scratch, keeping
all the old posts, photos and URLs.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

## Design

Quiet and editorial: bone paper, soft ink, lots of white space, the owner's own 35mm photos
as the imagery. Inter Tight for all text, JetBrains Mono for small uppercase labels. No loud colours, nothing that shouts
"sport". All colours and fonts are tokens at the top of `src/styles/global.css`. Home-page
photos are picked at the top of `src/pages/index.astro`; the "Off the clock" list lives in
`src/data/site.ts`.

## Deploy and domain

- Push to `master` → GitHub Actions builds and publishes to GitHub Pages.
- One-time setup: repo **Settings → Pages → Source: GitHub Actions**, custom domain
  `alvaroaguirre.com`, "Enforce HTTPS" on. `public/CNAME` keeps the domain.
- The domain is registered at **Squarespace Domains** (migrated from Google Domains in 2024,
  auto-renews every August). Its DNS points at GitHub Pages; nothing to change there unless
  the site stops resolving. GitHub Pages expects A records `185.199.108.153`,
  `185.199.109.153`, `185.199.110.153`, `185.199.111.153` for `@` and a CNAME
  `www → alvaroaguirre.github.io`.

## Where things live

| What | Where |
| --- | --- |
| Name, role, email, nav, social links, **experience and education** | `src/data/site.ts` |
| Home page | `src/pages/index.astro` |
| Blog posts | `src/content/blog/*.md` (file name = URL: `/blog/<name>.html`) |
| Photos | files in `src/assets/photos/`, order, titles and **favourites** (`featured`) in `src/data/photos.ts` |
| Simple pages (projects, coffee, interests, R, …) | `src/pages/*.md` |
| Styles / colours / dark mode | `src/styles/global.css` |
| CV | `public/assets/docs/CV_AlvaroAguirre.pdf` |
| Static files served as-is (AeroPress app, café map, R seminars, post files) | `public/` |
| Build-time fixes to the 2020 café map | `scripts/patch-legacy.mjs` |
| Original photo uploads from 2020 (not all on the site yet) | GitHub issues #1–#5 "Images" |

## Common tasks

**New blog post**: create `src/content/blog/my-post.md`:

```md
---
title: "My post"
date: 2026-11-19
description: "One line shown in the list."
tags: [ai]
---

Text in Markdown. Maths with $$x^2$$.
```

Posts dated before 2023 automatically show the "written in 2020" note.

**New photo**: copy the file to `src/assets/photos/` and add `{ file, title }` to
`src/data/photos.ts`. Images are resized and converted to WebP at build time.

**Update the CV**: replace `public/assets/docs/CV_AlvaroAguirre.pdf` and the
`experience` list in `src/data/site.ts`.

**Mark a page as from the old site**: add `archive: true` (or a custom sentence) to the
front-matter of any page in `src/pages/*.md`.

## Conventions for Claude

- Keep `build.format: 'file'` and existing file names: old URLs (`/blog/NonlinearDynamics.html`,
  `/R.html`, `/AeroPressRecipe.html`, …) must keep working.
- Markdown images must use absolute paths (`/blog/...`, `/assets/...`), relative ones are
  treated as imports and break the build.
- Maths uses `$$...$$` only; a single `$` is plain text.
- Never edit `public/coffeemap.html` or `public/assets/map/maps.html`: they hold the public
  Mapbox token and GitHub push protection blocks any commit that changes them. Put fixes
  in `scripts/patch-legacy.mjs` instead.
- Tone of voice: low-key and personal, never salesy. No taglines about "helping
  organisations"; plain one-liners over CV bullet points.
- Run `npm run build` before committing; it must finish without errors.
- Deploys happen from `master`; work on a branch and merge when ready.
