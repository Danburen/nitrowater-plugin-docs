# nitrowater-plugin-docs

## Introduction

Documentation build repository for the NitroWater ecosystem. Each Minecraft plugin has its own VitePress site under `plugins/<id>/docs/`. This repo builds all sites into static files and ships them as a single nginx image, with GitHub Pages as an online preview.

- Static output: `dist/<id>/...` → URL `/<id>/...`
- Delivery: `Dockerfile` (nginx static image)
- Pages preview: `https://<owner>.github.io/nitrowater-plugin-docs/`
- The build and image do **not** generate a portal home page; `/` returns 404. Entry points are managed downstream.

## Getting Started

Requires Node.js ≥ 20.

```powershell
npm install

# Local development for VeloChatX docs
npm run dev:velochatx
# -> http://localhost:6101/velochatx/
```

## How to Build

```powershell
# Build all plugins -> dist/<id>/, URL = /<id>/
npm run build

# Build with a URL prefix -> /docs/<id>/
$env:DOCS_BASE_PREFIX="docs"; npm run build

# Build the delivery image
npm run docker:build
```

GitHub Pages layout:

```powershell
$env:DOCS_BASE_PREFIX="nitrowater-plugin-docs"
$env:DOCS_OUT_ROOT="dist"
npm run build
node scripts/pages-landing.mjs
```

## Documentation

- [简体中文 README](./docs/README.zh-CN.md) — 中文版快速开始与构建说明
- [Guide](./docs/guide.md) — repository layout, output contract, environment variables, adding plugins, CI and troubleshooting
- [Contributing](./CONTRIBUTING.md) — concise guide for editing docs and opening PRs
- [AGENTS.md](./AGENTS.md) — concise rules for AI and human contributors
