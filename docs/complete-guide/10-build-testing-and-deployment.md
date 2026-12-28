# 10. Build, Audits & Deployment

This chapter covers building the npm distribution bundle and online documentation portal, running automated quality audits, integrating with consumer repositories, and troubleshooting common issues.

---

## 1. Dual-Target Build Commands

Run all commands from inside `eg-web-core/`:

| Command | Output Directory | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | Local Vite dev server | Interactive playground & live documentation at `http://localhost:5173` |
| `npm run build` | `dist/` | Runs `tsc && vite build` generating ESM (`index.js`), CJS (`index.cjs`), types (`index.d.ts`), and `style.css` (`copyPublicDir: false`, `src/dev` excluded, `marked` externalized) |
| `npm run build:lib` | `dist/` | Alias for library build (`tsc && vite build`) |
| `npm test` | Console TAP report | Runs zero-dependency Node built-in unit tests (`node --test tests/*.test.mjs`) against `dist/index.js` |
| `npm run build:site` | `dist-site/` | Builds the static showcase & online documentation portal via `vite.config.site.ts` |
| `npm run preview:site` | Local preview server | Previews built `dist-site/` production bundle locally |

---

## 2. Automated Verification & Doc Sync Scripts

All automation scripts reside under `automation-scripts/`:

```bash
# 1. Regenerate src/dev/docsData.ts from docs/*.md and docs/complete-guide/*.md
python3 automation-scripts/sync_docs_data.py

# 2. Run the unified verification dashboard (exports, markdown links, tokens, security, TypeScript build, unit tests)
python3 automation-scripts/run_all_checks.py

# 3. Run unit tests standalone
npm test

# 4. Audit production dependencies
npm audit --omit=dev --audit-level=high
```

### Individual Audit Scripts
| Script | Responsibility |
| :--- | :--- |
| [`automation-scripts/audits/audit_exports.py`](../../automation-scripts/audits/audit_exports.py) | Verifies essential components, hooks, services, and theme exports from `src/index.ts` |
| [`automation-scripts/audits/audit_doc_links.py`](../../automation-scripts/audits/audit_doc_links.py) | Recursively audits all relative file links and heading anchors across Markdown docs |
| [`automation-scripts/audits/audit_token_integrity.py`](../../automation-scripts/audits/audit_token_integrity.py) | Verifies `--eg-*` CSS custom property definitions in `tokens.css` |
| [`automation-scripts/audits/audit_security_rules.py`](../../automation-scripts/audits/audit_security_rules.py) | Scans source files for XSS/sanitizer compliance and multi-line `target="_blank"` `rel="noopener noreferrer"` |
| [`tests/core-utils.test.mjs`](../../tests/core-utils.test.mjs) | Node built-in unit tests covering sanitizer, SSR XSS, `highlightCode`, `extractTocHeadings`, duplicate heading IDs, `parseFrontmatter`, `DataCache`, charts, updates, and visitor helpers |
| [`automation-scripts/sync_docs_data.py`](../../automation-scripts/sync_docs_data.py) | Syncs Markdown guides into `src/dev/docsData.ts` for online `DocsViewer` |

---

## 3. Publishing & Deployment Checklist

### npm Package Release
1. Update `"version"` in [`package.json`](../../package.json) following SemVer (`MAJOR.MINOR.PATCH`).
2. Run `npm run build` and inspect `npm pack --dry-run`.
3. Verify all downstream consumer apps build cleanly (`tsc && vite build`).
4. Publish via `npm publish --access public` (or push release tag for CI).

### Online Documentation Site (`dist-site/`)
1. Edit or add Markdown chapters under `docs/` or `docs/complete-guide/`.
2. Run `python3 automation-scripts/sync_docs_data.py` to update `src/dev/docsData.ts`.
3. Run `npm run build:site` to rebuild `dist-site/index.html` and hashed assets.
4. Deploy `dist-site/` via Firebase Hosting (`firebase deploy --only hosting` using [`firebase.json`](../../firebase.json), which sets `no-cache` on `/index.html`, 1-year `immutable` caching on `/assets/**`, `Strict-Transport-Security`, and security headers).

> **CI Pipeline (`.github/workflows/ci.yml`):** Runs on Node.js `22` and executes `run_all_checks.py`, `node --test tests/*.test.mjs`, `npm run build:site`, and `npm audit --omit=dev --audit-level=high`.

---

## 4. Troubleshooting

- **Charts appear unstyled or DataGrid looks dark on light themes:** Confirm `import 'eg-web-core/style.css';` is imported once in your application's root entry (`src/main.tsx`) and `<ThemeProvider>` wraps the app.
- **Online `DocsViewer` shows outdated docs:** Run `python3 automation-scripts/sync_docs_data.py` followed by `npm run build:site`.
- **Consumer TypeScript error after adding new exports in `eg-web-core`:** Rebuild `eg-web-core` (`npm run build`) so `dist/index.d.ts` regenerates before building the consumer application.

---

**Previous:** [← 09. Services: Contact, Updates, Firebase & Markdown](./09-services-contact-updates-firebase-markdown.md) | **Back to:** [Complete Guide Index](./README.md)
