# Sean Jho

Personal writing site published at `https://arthaszyb.github.io`.

## Stack

- [Astro 7](https://astro.build) (static output, zero default client JS) + TypeScript (strict)
- Content Collections (`src/content/blog/`) with a custom loader for reading-time
- [Pagefind](https://pagefind.app) for static full-text search (Chinese-aware)
- `@astrojs/sitemap` + `@astrojs/rss` for `sitemap-index.xml` / `rss.xml`
- Deployed via GitHub Actions → GitHub Pages; posts can also be written in [Pages CMS](https://pagescms.org)

## Directory structure

```
astro.config.mjs        Site config (site URL, sitemap integration, Shiki themes)
src/
  content.config.ts      Blog collection schema (see below)
  content/blog/          Article source, one Markdown file per post
  data/                  Site metadata, category display names, giscus config
  layouts/                BaseLayout.astro (head/nav/footer), PostLayout.astro
  lib/                    blog-loader.ts (content loader), posts.ts (slug/listing helpers)
  pages/                  Routes: /, /posts/, /posts/<slug>/, /topics/, /tags/<tag>/,
                           /archive/, /about/, /search/, /404, /rss.xml
  styles/                 global.css (design tokens, light/dark theme)
  components/             Shared UI (nav, post card, TOC, tag chips, etc.)
public/
  images/legacy/          Images carried over from the old Evernote-exported posts
  images/samples/         Misc sample images used by a few posts
  favicon.svg, robots.txt
docs/
  admin-guide.md           Pages CMS admin guide (writing, images, theme, analytics)
  content-editing-guide.md  Style and frontmatter rules for posts (controlled tag list)
  seo-geo-checklist.md    Search-engine indexing checklist
```

## Local development

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build      # astro build && pagefind --site dist
npm run preview    # serve the built dist/ locally
```

`npm run build` produces `dist/`, including the Pagefind search index. There is
no separate "build" vs "index" step — `pagefind --site dist` always runs as
part of `npm run build`.

## Deployment

`.github/workflows/pages.yml` builds and deploys on every push to `main`
(and via manual `workflow_dispatch`). It installs dependencies with Node 22
(`.nvmrc`), runs `astro check` and `npm run build`, then `actions/deploy-pages`
publishes `dist/`. Pull requests run the same checks without deploying.

## Writing a new post

Add a new Markdown file under `src/content/blog/`, e.g.:

```
src/content/blog/2026-07-12-my-new-post.md
```

with front matter matching the schema in `src/content.config.ts`:

| Field | Type | Notes |
|---|---|---|
| `title` | string | required |
| `date` | date (ISO string) | required |
| `description` | string | optional; shown in listings, RSS, and meta tags |
| `category` | string | required; one of the slugs in `src/data/categories.ts` (add a new display name there if introducing a new category) |
| `tags` | string[] | optional, defaults to `[]` |
| `draft` | boolean | optional, defaults to `false`; drafts are excluded from listings, RSS, and the sitemap |
| `source` | string | optional provenance marker (`evernote-local-db` marks posts imported from the 2013-2020 notes); omit for new posts |
| `lang` | `'zh' \| 'en'` | optional, defaults to `'zh'` |

`minutesRead` is **not** a field you write by hand — it's computed at build
time from the post body by `src/lib/blog-loader.ts` and injected into the
collection entry.

The route slug is derived from the filename (the `YYYY-MM-DD-` prefix is
stripped); see `src/lib/posts.ts` for the exact logic. Keep filenames
ASCII/lowercase/hyphenated and globally unique once the date prefix is
removed.

