# Guide

Detailed reference for `nitrowater-plugin-docs`. See [README](../README.md) for a quick start.

## Repository layout

```
nitrowater-plugin-docs/
├─ plugins/
│  └─ <id>/
│     ├─ plugin.json              # id / name / description / repo / order
│     └─ docs/                    # VitePress site
│        ├─ .vitepress/config.mts # base / outDir / title / locales
│        ├─ .vitepress/theme/     # nav, sidebar, custom.css
│        ├─ index.md, en/index.md
│        ├─ guide/, reference/
│        ├─ en/guide/, en/reference/
│        └─ public/               # favicon.svg / logo.svg
├─ scripts/
│  ├─ build.mjs                   # build every plugin -> dist/<id>/
│  └─ pages-landing.mjs           # GitHub Pages root nav + 404 page
├─ docker/nginx.conf
├─ Dockerfile
├─ .github/workflows/docs.yml     # build + push image to GHCR
├─ .github/workflows/pages.yml    # build + publish GitHub Pages
├─ docs/guide.md                  # this file
└─ .ai/                           # local AI context (gitignored)
```

## Output and URL contract

- One plugin = one VitePress build, because `base` is a single build-time value.
- Default: `plugins/<id>/docs` → `dist/<id>/` → URL `/<id>/`.
- With prefix: `DOCS_BASE_PREFIX=/docs` → `dist/docs/<id>/` → URL `/docs/<id>/`.
- `base` is derived in `config.mts` from `plugin.json` and `DOCS_BASE_PREFIX` (or `VITEPRESS_BASE` as an override).
- Markdown internal links use site-absolute paths (`/guide/...`); never write `/<id>/` or deploy prefixes by hand.
- Images go in `docs/public/` and are referenced as `/logo.svg`.
- `cleanUrls: false`: output keeps real `.html` files for static hosting.
- The image root `/usr/share/nginx/html` maps to `dist/`; `try_files $uri $uri/ $uri/index.html =404` (no SPA fallback, `/` is a real 404).
- HTML/JSON are not cached; hashed assets are cached long-term. `/healthz` is available.

### GitHub Pages

`pages.yml` builds with `DOCS_BASE_PREFIX=<repo-name>` and `DOCS_OUT_ROOT=dist`, so `dist/<id>/` maps to `/<repo>/<id>/`. Then `scripts/pages-landing.mjs` writes `dist/index.html` (root navigation) and `dist/404.html`.

- The artifact root is the site root `/<repo>/`; do not add another repo-name directory on disk.
- Root navigation exists only in Pages output; the image and default `npm run build` still have no home page.
- Workflow uses `fetch-depth: 0` so `lastUpdated` can read git history.
- First publish uses `enablement: true`; if org policy blocks it, set `Settings → Pages → Source` to **GitHub Actions** manually.

## Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `DOCS_BASE_PREFIX` | empty | Deployment prefix: empty = `/<id>/`, `docs` = `/docs/<id>/` |
| `VITEPRESS_BASE` | derived | Highest-priority direct override for `base` |
| `DOCS_OUT_DIR` | `dist/<prefix>/<id>` | Output directory for one site (injected by `build.mjs`) |
| `DOCS_OUT_ROOT` | `dist/<prefix>` | Output root; Pages uses `dist` so artifact root matches site root |

## Adding a plugin

1. Create `plugins/<id>/plugin.json` (`id`, `name`, `description`, `repo`, `order`).
2. Copy an existing `plugins/<id>/docs/` VitePress site and update titles, nav and sidebar.
3. Keep `config.mts` reading `plugin.json` and computing `base`/`outDir` from env vars.
4. Verify with `npx vitepress dev plugins/<id>/docs --port 6101`, then `npm run build` and check `dist/<id>/`.

No changes to `build.mjs`, nginx or the Dockerfile are needed.

## Content conventions

- Chinese is primary; English mirror lives in `docs/en/` with matching structure.
- UTF-8 without BOM, LF line endings (`.editorconfig`). `.ps1` files use UTF-8 with BOM.
- Follow plugin-specific theme/config conventions; shared theme is not abstracted yet.

## Docker and CI

- Docker build: Node 22 Alpine + git builds the sites, then nginx Alpine serves `dist/`. Git is required because `lastUpdated` reads `git log`; `.dockerignore` keeps `.git`.
- `docs.yml`: push `main` (or manual) → `npm ci` → `npm run build` → `docker build` → push `ghcr.io/<owner>/nitrowater-plugin-docs:latest` and `:<7-char sha>`.
- Running orchestration (compose, reverse proxy, portal) is outside this repo.

## Troubleshooting

- Assets 404 / blank page → check `base` matches the final URL prefix (`dist/<id>/index.html` should reference `/<id>/assets/...`).
- Deep pages 404 → link should point to real `.html` output, not a `cleanUrls`-style path.
- Image 404 → check `docker/nginx.conf` `try_files` and output path.
- Pages assets 404 → `DOCS_BASE_PREFIX` must equal the repo name.
- Pages `Get Pages site failed` → enable Pages with **GitHub Actions** as source, or check repo visibility/plan support.

## Notes

- `.ai/` and `.codegraph/` are currently gitignored local aids.
- `plugins/velochatx/docs/` was migrated from the archived `webs/velochatx-docs`; this repo is the source of truth.
