# Contributing

Thanks for helping. This page covers the development setup, tests, how the code is laid out, and
how releases work. User documentation lives on the
[docs site](https://markdown-pdf.matinfo.tech/).

## Development setup

You need Node.js 20 or newer and Google Chrome or Microsoft Edge. From the repository root:

```sh
npm install
node cli.mjs test-fixtures/sample.md -o /tmp/sample.pdf
node cli.mjs doctor
node cli.mjs studio
```

## npm scripts

| Script | What it does |
|---|---|
| `npm run check` | Syntax check of the entry files |
| `npm run lint` | ESLint |
| `npm run build` | Check, bundle the KaTeX CSS into `vendor/`, check the settings schema is up to date |
| `npm run build:schema` | Regenerate `schema/settings.schema.json` and the docs copy |
| `npm test` | Unit tests (`node --test lib/__tests__/*.test.mjs`) |
| `npm run test:export` | End-to-end export of the test fixtures (needs a browser) |
| `npm run test:all` | Unit and end-to-end tests |
| `npm run smoke:pack` | Build the npm tarball, install it in a clean folder, run the CLI and MCP server |
| `npm run ci` | Lint, build and all tests, as CI runs them |

Run `npm run build:schema` after changing a setting, or `npm run build` will fail.
`./test-mcp-init.sh` checks the MCP handshake. [TESTING.md](TESTING.md) has more detail.

## Testing in an editor

Point a task or an MCP entry at your checkout instead of `npx`:

- VS Code task: `node /path/to/repo/cli.mjs ${file}`
- Zed task: `node /path/to/repo/cli.mjs $ZED_FILE`
- MCP server: `node /path/to/repo/mcp.mjs`

Then open `test-fixtures/sample.md` and run the task, or ask the assistant "Export this file to PDF".

## Project structure

```
cli.mjs              the markdown-pdf-export command
export.mjs           core: Markdown to HTML to PDF, doctor, browser lookup
mcp.mjs              MCP server on stdio
tool-schemas.mjs     options shared by CLI flags and MCP tools
default.css          built-in stylesheet (the Clean style)
looks/               CSS for the Report, Academic, Compact and Technical styles
templates/           starting settings files for init --template
studio/              the Studio page (HTML, CSS, browser code, sample document)
lib/                 settings, front matter, header/footer, editor setup, Studio server
lib/__tests__/       unit tests
schema/              generated JSON schema for the settings file
scripts/             build and packaging scripts
vendor/              generated KaTeX CSS
test-fixtures/       sample documents and the end-to-end test
docs/                documentation site (VitePress)
server.json          MCP registry metadata
```

## Architecture

- One Node.js package with two front ends: the CLI (`cli.mjs`) and the MCP server (`mcp.mjs`).
  Both call the core in `export.mjs`, which has no side effects at import.
- CLI flags are generated from the same schemas as the MCP tools (`tool-schemas.mjs`), so they
  cannot drift apart.
- Rendering: `markdown-it` with highlight.js, KaTeX, emoji and contents-list plugins builds HTML;
  Chromium prints it to PDF.
- Settings: the user file, then the nearest `.markdown-pdf.json`, then CLI flags or tool
  arguments, then the document's front matter `pdf:` block. Later wins.
- Browser: Chrome, then Edge, then Playwright's Chromium if installed. Nothing is downloaded at run
  time.
- Studio (`lib/studio-server.mjs`) listens on 127.0.0.1 only, needs a per-launch token, writes only
  to the settings file and its `assets/` folder, and stops when the page has been closed.

## Why Chromium and Playwright

Playwright gives a full browser engine: real CSS (flexbox, grid, web fonts, `@media print`), reliable
page breaks, page numbers in headers and footers, and local images and fonts. Playwright can only
make PDFs with Chromium, so Firefox and Safari cannot be used. We use `playwright-core` and the
Chrome or Edge already installed, so no browser is bundled.

## Editor extensions

A task plus the MCP server works in any editor, with one settings file for all of them. Two thin
extensions build on this package:

- [VS Code](https://github.com/matinfo-tech/vscode-markdown-pdf-export), also installed in Cursor
  from Open VSX: live PDF preview, Studio in a panel, export, and the MCP tools for Copilot Chat. It
  bundles this package.
- [Zed](https://github.com/matinfo-tech/zed-markdown-pdf-export): the MCP tools for Zed's Agent. It
  downloads this package from npm. Zed's registry no longer takes new MCP-server extensions, so it
  installs as a dev extension.

## Docs site

```sh
cd docs && bun install && bun run dev
```

The site is in English, French, German and Spanish. English pages sit at the root of `docs/`;
each other language has the same pages under `docs/<lang>/`. When you change an English page,
make the same change in each language, or at least keep its headings and links in step:
`npm test` (`lib/__tests__/docs-l10n.test.mjs`) fails if they drift.

- **Headings:** a translated heading keeps the English anchor, `## Polices {#fonts}`, so links
  and the language switch land on the same section.
- **Links** to other pages carry the language: `/fr/advanced/content`. Files in `docs/public`
  (`/img/`, `/samples/`, `/schema/`) are shared and keep their path.
- **The settings reference** (`reference/settings.md`) is generated in English only; each
  language's copy includes it.
- **Menus, sidebar, search box:** `docs/.vitepress/locales/<lang>.mts`.
- **Text of the home page and the online designer:** `docs/.vitepress/theme/i18n/<lang>.json`.
  Labels shared with Studio come from Studio's translation, `i18n/studio.fr.json`, copied from
  the VS Code extension's `l10n/bundle.l10n.fr.json`.

A new language needs a `locales/<lang>.mts` added to `LANGS` in `docs/.vitepress/config.mts`, an
`i18n/<lang>.json` registered in `docs/.vitepress/theme/lib/i18n.ts`, and the pages.

## Releases

`.github/workflows/npm-publish.yml` publishes to npm and to the MCP Registry when a tag
`v<version>` is pushed. It uses npm trusted publishing (OIDC), so no token is stored.

1. Bump `version` in `package.json` (and `server.json`; `npm run smoke:pack` checks they match),
   and move the `Unreleased` notes in `CHANGELOG.md` under the new version.
2. Push the tag: `git tag v<version> && git push origin v<version>`.

The first version had to be published by hand before trusted publishing could be set up on npmjs.com.
