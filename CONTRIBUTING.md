# Contributing

Thanks for improving the NitroWater plugin documentation! Most contributions are just Markdown edits.

## Editing docs

- Chinese pages: `plugins/<id>/docs/**/*.md`
- English pages: `plugins/<id>/docs/en/**/*.md` — keep both languages in sync
- Internal links use site-absolute paths (`/guide/intro/get-start`), never `/<id>/` or a domain
- Images go in `plugins/<id>/docs/public/` and are referenced as `/logo.svg`
- Do not edit `dist/` (generated output); report plugin bugs in the plugin repository instead

## Verify locally

```powershell
npm install
npm run dev:velochatx     # preview -> http://localhost:6101/velochatx/
npm run build             # required before opening a PR
```

## Commits and PRs

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) (`docs(config): clarify main options`, `fix(links): repair guide links`). Keep PRs focused on one change and fill in the verification table. See [AGENTS.md](./AGENTS.md) and [docs/guide.md](./docs/guide.md) for rules and build details.
