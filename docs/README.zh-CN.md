# nitrowater-plugin-docs

[English](../README.md) | **简体中文**

## 介绍

NitroWater 生态的插件文档构建仓。每个 Minecraft 插件在 `plugins/<id>/docs/` 下拥有独立的 VitePress 站点；本仓负责将所有站点构建为静态产物，并打包为单个 nginx 镜像，同时通过 GitHub Pages 提供在线预览。

- 静态产物：`dist/<id>/...` → URL `/<id>/...`
- 交付物：`Dockerfile`（nginx 静态镜像）
- Pages 预览：`https://<owner>.github.io/nitrowater-plugin-docs/`
- 构建产物与镜像**不生成**门户首页，`/` 返回 404；入口由下游负责

## 快速开始

需要 Node.js ≥ 20。

```powershell
npm install

# 本地开发 VeloChatX 文档
npm run dev:velochatx
# -> http://localhost:6101/velochatx/
```

## 如何构建

```powershell
# 构建全部插件 -> dist/<id>/，URL = /<id>/
npm run build

# 带 URL 前缀构建 -> /docs/<id>/
$env:DOCS_BASE_PREFIX="docs"; npm run build

# 构建交付镜像
npm run docker:build
```

GitHub Pages 布局：

```powershell
$env:DOCS_BASE_PREFIX="nitrowater-plugin-docs"
$env:DOCS_OUT_ROOT="dist"
npm run build
node scripts/pages-landing.mjs
```

## 文档导航

- [详细指南](./guide.md) — 目录结构、产物契约、环境变量、新增插件、CI 与排障
- [贡献指南](../CONTRIBUTING.md) — 文档修改与 PR 简明说明（英文）
- [AGENTS.md](../AGENTS.md) — 面向 AI 与贡献者的精简约定
