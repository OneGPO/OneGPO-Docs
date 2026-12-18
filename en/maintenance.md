# Maintenance guide

This site is a static [Docsify](https://docsify.js.org/) site: every page is Markdown stored in the repository,
the Chinese pages at the root and the English pages under `en/`.

## Layout

| Path | Purpose |
| --- | --- |
| `index.html` / `en/index.html` | Docsify entry points (sidebar, navbar, search, zoom, copy code) |
| `_sidebar.md`, `_navbar.md` | Navigation (generated; the navbar holds the 中文 / English switch) |
| `README.md`, `en/README.md` | Home page (generated from `tools/extras.mts` / `tools/extras-en.mts`) |
| `01-*.md` … `18-*.md`, `en/01-*.md` … `en/18-*.md` | Module pages (generated) |
| `演示视频.md`, `en/demo-videos.md` | Demo video catalogue (generated) |
| `media/` | Images and videos copied from `fe-master/public/help/` |
| `tools/build-docs.mts` | Generator: reads the in-app manual and writes the Markdown pages |
| `tools/extras.mts`, `tools/extras-en.mts` | Hand-written copy: home intro, per-module "Detailed steps / Demo", demo catalogue |
| `tools/serve.mjs` | Local preview server (supports video range requests) |
| `vendor/` | Vendored Docsify runtime and plugins (no CDN needed) |

## Source of truth

- The **bullet points** of every module are read from `HELP_MODULES_ZH` and `HELP_MODULES_EN` in
  `fe-master/src/views/help/helpContent.ts`, so the online manual can never drift from the in-app help centre.
- The **detailed steps and demos** live in `tools/extras.mts` (Chinese) and `tools/extras-en.mts` (English),
  keyed by module id and appended after the generated content.

## Regenerate

Run from the `fe-master` directory (reusing its `tsx` dependency):

```bash
cd ../WeKnora-080/fe-master
npx tsx ../../OneGPO-Docs/tools/build-docs.mts
```

- Media is copied from `fe-master/public/help/` into `media/`.
- Missing page mappings fail fast; missing media references are reported at the end.
- Override the paths with `HELP_CONTENT_TS` and `HELP_PUBLIC_DIR` when the folders live elsewhere.

## Add a module

1. Add the module to `HELP_MODULES_ZH` and `HELP_MODULES_EN` in `helpContent.ts`.
2. Register a file name in `PAGES_ZH` and `PAGES_EN` inside `tools/build-docs.mts` (the script throws without it).
3. Add the detailed steps to `EXTRAS` / `EXTRAS_EN` when you want more than the bullet points.
4. Regenerate, then commit and push.

## Add images / videos

1. Put the file under `fe-master/public/help/<module-id>/` (for example `fe-master/public/help/chat/input-box.png`).
   Use mp4 (H.264) or webm for video, and keep every file below 100MB (GitHub's hard limit).
2. To show it in the in-app manual as well, add it to the matching `media` array (or module `hero`) in `helpContent.ts`
   with a `src` starting with `/help/`.
3. Online-only media can be referenced directly in `extras.mts` / `extras-en.mts`
   (`media/...` on Chinese pages, `../media/...` on English pages) — remember to add a `DEMO_CATALOG` row too.
4. Regenerate: media is synced into `media/` automatically.

## Local preview

```bash
cd OneGPO-Docs
node tools/serve.mjs 4180        # open http://localhost:4180/ (English: http://localhost:4180/en/)
```

Docsify needs an HTTP server; opening `index.html` straight from disk shows nothing.

## Publish

GitHub Pages serves the `main` branch from the repository root, so pushing to `main` is enough:

```bash
cd OneGPO-Docs
git add -A
git commit -m "docs: refresh the user manual"
git push
```

- Chinese site: https://onegpo.github.io/OneGPO-Docs/
- English site: https://onegpo.github.io/OneGPO-Docs/en/
- Pages usually refreshes about a minute after the push; `.nojekyll` keeps `_sidebar.md` / `_navbar.md` in place.
