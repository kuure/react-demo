# MDX site (Vite + React + TypeScript)

Pages and navigation are generated from `.mdx` files in `content/`.
Site-wide metadata lives in `src/site.config.ts`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then builds to dist/
```

## How it fits together

| File | Role |
| --- | --- |
| `vite.config.ts` | Compiles `.mdx` to React components; frontmatter becomes `export const frontmatter` |
| `src/site.config.ts` | Site title, description, URL, author, social links |
| `.env`, `.env.production` | `VITE_SITE_URL`, the only per-environment value |
| `src/content.ts` | Globs `content/**/*.mdx`, builds `pages`, `nav` and `readingOrder` |
| `src/App.tsx` | One route per page |
| `src/components/PageHead.tsx` | Per-page `<title>` and meta tags (site config as fallback) |
| `src/mdx-components.tsx` | Components available in every `.mdx` file without an import |

## Content rules

```
content/
  index.mdx                 → /
  about.mdx                 → /about           (top-level nav link)
  guides/
    index.mdx               → /guides          (section title + order)
    getting-started.mdx     → /guides/getting-started
```

Frontmatter fields (all optional):

```yaml
---
title: Installing the CLI   # nav label + <title>; defaults to the file name
order: 2                    # sort position, lowest first; default 999
description: Short summary  # <meta name="description">; defaults to site.description
draft: true                 # dev only, left out of production builds
hidden: true                # routed, but not in the nav
---
```

The nav supports top-level pages plus one level of folders.

MDX notes: `{` and `<` are JSX in MDX, so write `\{` or wrap them in backticks.
Link between pages with absolute paths (`/guides/install`); they use client-side routing.

## Adding a field

Add it to the `Frontmatter` interface in `src/content.ts`, copy it onto `Page`,
and use it anywhere. Site-wide fields go in `src/site.config.ts`.

## Deploying

- Served from a subpath? Set `base` in `vite.config.ts`; the router picks it up.
- It's an SPA: configure the host to serve `index.html` for unknown paths.
- Link previews (Slack, X…) read raw HTML, so they show no per-page tags
  unless you pre-render routes (e.g. vite-react-ssg).

## Bigger sites

All pages are bundled up front (`eager: true`). That's fine for dozens of pages.
For hundreds, use a lazy glob for the components with `React.lazy`, and keep the
nav metadata in a separate eager source, such as a small Vite plugin that reads only frontmatter.
An eager glob of `import: 'frontmatter'` on the same files puts them all in the
main bundle anyway.
