# Lavas — Astro + Markdown

This project keeps the existing Lavas visual identity (CSS, images, typography, card treatments and responsive layout) and moves the site to Astro static generation.

🔗**[DEMO — Visit Blog](https://imod668.github.io/blog/)**

## Requirements

- Node.js 22.23.4 or newer (the GitHub Actions workflow uses Node 24)
- npm

## Local development

```bash
npm install
npm run dev
```

Build the static site:

```bash
npm run build
npm run preview
```

Astro writes the production website to `dist/`. GitHub Pages serves only that generated output; it does not run Astro in the browser.

## Where to edit content

### Blog posts

Add or edit Markdown files in:

```text
src/content/posts/home/
```

Each post needs frontmatter like:

```yaml
---
title: "A clear title"
description: "A short SEO description."
date: "2026-12-02"
category: "Design"
cover: "images/my-cover.jpg"
cover_alt: "Describe the image"
---

Write the article in Markdown here.
```

Every Markdown file in `src/content/posts/` is included in the Blog page and gets its own URL at `posts/<filename>.html`. Files added under `home/` are included on Home by default (`home: true` is the schema default); Home sorts those by date (newest first) and displays the latest six. Set `home: false` to keep a post in Blog without featuring it on Home. When a seventh file is added, the oldest one drops off Home automatically but remains in Blog and keeps its article URL.

### Page tabs

The copy and content data for the tabs are stored in:

```text
src/content/pages/home.md
src/content/pages/blog.md
src/content/pages/about.md
src/content/pages/join.md
src/content/pages/podcast.md
src/content/pages/404.md
```

The `.astro` files in `src/pages/` control layout and presentation. Edit the Markdown page files to change titles, descriptions, page copy, About values, Join text, and Podcast episode data without changing the shared layout.

### Images and styles

- Put site images in `public/images/`.
- Main stylesheet: `public/css/styles.css`.
- Existing interaction script: `public/js/main.js`.

## GitHub Pages deployment

1. Push this project to the repository's `main` branch.
2. In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. The workflow at `.github/workflows/deploy.yml` installs dependencies, builds Astro and deploys `dist/`.

The Astro config detects `GITHUB_REPOSITORY` during Actions builds. It automatically sets the repository subpath for project Pages sites and leaves the base path unset for `<owner>.github.io` sites. If using a custom domain, set `SITE_URL` and `BASE_PATH` as repository Actions variables (for example `SITE_URL=https://example.com`, `BASE_PATH=/`).

## Existing URL compatibility

The original page and article URLs are retained: `blog.html`, `about.html`, `join.html`, `podcast.html`, and `posts/<slug>.html`. Astro is configured with `build.format: "file"` so these routes are emitted as `.html` files.

## Current source-content limitation

The original Blog HTML displayed twelve cards, but the uploaded project contains only six actual article HTML files. This migration converts those six existing articles. The other six cards did not have corresponding article files, so they have not been recreated with invented copy.

## Newsletter form

The Join form and footer signup remain front-end demo forms, as in the original project. They do not subscribe addresses until connected to a form provider or backend endpoint.
