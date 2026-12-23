# AGENTS.md — nitrowater-plugin-docs

Highest-priority repo conventions. If a global skill conflicts with this file, follow this file and note the conflict in your reply.

## Project

Static documentation build repo for NitroWater plugins: multiple VitePress sites under `plugins/<id>/`, built into `dist/<id>/`, delivered as a single nginx image and published to GitHub Pages. Details: [docs/guide.md](./docs/guide.md).

## Commands

```powershell
npm install
npx vitepress dev plugins/<id>/docs --port 6101   # one plugin
npm run build                                     # all -> dist/<id>/, URL /<id>/
npm run docker:build                              # nitrowater-plugin-docs:local
```

Minimum verification after content/config changes: `npm run build` passes and `dist/<id>/index.html` references assets under `/<id>/`.

## Rules

- One plugin = one VitePress build. `base` must equal the final URL prefix (`/<id>/` by default, prefixed by `DOCS_BASE_PREFIX`).
- In Markdown, use site-absolute links like `/guide/...`; never hardcode `/<id>/` or a domain.
- Keep `cleanUrls: false` (real `.html` files in output).
- Do not generate a portal home page, manifest, or root redirect in `dist/` or the image (`/` must be 404). GitHub Pages is the only exception via `scripts/pages-landing.mjs`.
- Add a plugin only under `plugins/<id>/`; do not add plugin-specific branches to shared scripts.
- Source of truth is `plugins/**`; never edit `dist/` or commit `node_modules/`, `dist/`, or VitePress cache.
- Files are UTF-8 without BOM, LF line endings. `.ps1` files use UTF-8 with BOM.
- Details, layout, env vars, CI and troubleshooting: [docs/guide.md](./docs/guide.md).

## AI context

`.ai/` and `.codegraph/` are gitignored local aids. Update `.ai/PROJECT.md` when structure changes, and append events to `.ai/context/events.log` per the log-context skill. CodeGraph (`codegraph explore`) can be used to locate scripts and configs.
