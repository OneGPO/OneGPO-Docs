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
| `tools/build-faq.mjs` | Generator: builds the standalone FAQ pages `faq.html` / `en/faq.html` |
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

## Standalone FAQ page

When you only need the FAQ, skip the full site server and build a single HTML file:

```bash
node tools/build-faq.mjs
```

- Builds `faq.html` from `18-常见问题.md` and `en/faq.html` from `en/18-troubleshooting.md`.
- CSS and search script are inlined, so the file opens straight in a browser and can be uploaded to any static host.
- Re-run the script after editing the FAQ Markdown.

## Local preview

```bash
cd OneGPO-Docs
node tools/serve.mjs 4180        # open http://127.0.0.1:4180/ (English: http://127.0.0.1:4180/en/)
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

## Intranet deployment (node112 / node111: `/docs/`)

Only port 32001 is open on the intranet, so the docs site is mounted under the OneGPO frontend nginx at `/docs/` (same origin as the AI widget, plain HTTP, so no mixed-content blocking). The same setup runs on node112 (`http://onegpo.lenovo.com:32001/docs/`) and node111 (`http://onegpo-sub.lenovo.com:32001/docs/`):

| Location (node112) | Purpose |
| --- | --- |
| `/home/platforms/code/docs/site/` | Site files (this repository without `.git`, including `media/` videos) |
| `/home/platforms/code/docs/default.conf.template` | Copy of the image's nginx template with `/docs/`, `/docs/media/` and `/docs/vendor/` locations appended |
| `/home/platforms/code/docker-compose.yml` | Two read-only mounts added to the frontend service: `./docs/site:/usr/share/nginx/html/docs:ro` and `./docs/default.conf.template:/etc/nginx/templates/default.conf.template:ro` |

To refresh the site, re-pack this repository, copy it to node112 and replace `docs/site/` — static files take effect immediately, no container restart needed:

```bash
# local / WSL
cd /mnt/d/Workspaces/Vibe_Coding/Knowledge_System
tar --exclude=.git -czf /tmp/onegpo-docs.tgz OneGPO-Docs
scp /tmp/onegpo-docs.tgz root@10.109.249.112:/tmp/
# node112
cd /home/platforms/code/docs && rm -rf site && mkdir site \
  && tar -xzf /tmp/onegpo-docs.tgz -C site --strip-components=1
```

Notes:

- Always pass `-p weknora-080` to `docker compose` (the running containers belong to that project; without it compose creates a `code_*` network and fails on the container-name conflict). Validate with `docker compose -p weknora-080 config -q`, then `docker compose -p weknora-080 up -d --no-deps frontend`.
- The chat window in the bottom-right corner is the floating widget of node111 channel `7c6fdfe9-5d6e-485e-9f56-1ede7fd901e9` (OneGPO Platform Assistant), injected by the shared `chat-widget.js` at the site root: `index.html` / `faq.html` use `<script src="chat-widget.js">`, `en/index.html` / `en/faq.html` use `<script src="../chat-widget.js">` (`tools/build-faq.mjs` picks the right path per output folder).
- What `chat-widget.js` does: loads `http://onegpo-sub.lenovo.com:32001/weknora-widget.js` (with `data-channel` / `data-token` `em_6jNOd…` / `data-position="bottom-right"` / `data-primary-color="#951114"` / `data-title="OneGPO 平台助手"`); after load it restyles the default 400×600 popup into a **full-height right-hand dock** (`top/bottom: 0`, square corners); adds an 8px drag handle on the panel's left edge so the width can be resized (default 480px, min 360px, max 85% of the viewport, remembered in `localStorage` under `onegpo.docs.chatDockWidth`); moves the launcher to the left of the panel while open and back to the bottom-right corner when closed.
- The channel allowlist (node111 `embed_channels.allowed_origins`) must contain **bare origins**: `http://onegpo-sub.lenovo.com:32001` and `http://10.109.249.111:32001`. An entry with a path such as `…:32001/docs` never matches and the panel shows `origin not allowed`.
- `chat-widget.js` only runs on HTTP sites (it returns immediately when `location.protocol === 'https:'`), so GitHub Pages (HTTPS) never tries the `http://` script and reports no mixed-content error.
- Earlier revisions used the node112 widget (channel `2623d1a8…`) and then the node111 iframe embed (channel `89a79249…`); both were replaced by the widget above. The `/docs/` copy on node112 still has the older files — re-sync `docs/site/` if both should match.
