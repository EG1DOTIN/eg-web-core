# Release Notes — `eg-web-core` v1.3.0

> **Release Date:** 2026-12-28  
> **Version:** `1.3.0` (upgraded from `1.2.0`)  
> **Audit Reference:** [`audit-findings-v1.2.0.md`](./audit-findings-v1.2.0.md)

---

## ✨ New Features

### 1. Accessible Feedback, Resilience & Navigation Primitives
- **`ToastProvider` & `useToast()`** ([`src/components/common/Toast.tsx`](../../src/components/common/Toast.tsx)): Stacked `aria-live="polite"` notifications with `info | success | warning | error` variants, auto-dismiss, hover pause, and `prefers-reduced-motion` support.
- **`ErrorBoundary`** ([`src/components/common/ErrorBoundary.tsx`](../../src/components/common/ErrorBoundary.tsx)): Generic theme-aware fallback UI with **Try Again** and **Clear Cache & Reload** recovery actions plus `onError` hook.
- **`Skeleton`, `CardSkeleton`, `TableSkeleton`** ([`src/components/common/Skeleton.tsx`](../../src/components/common/Skeleton.tsx)): Accessible pulse placeholders respecting `prefers-reduced-motion`.
- **`CommandPalette`** ([`src/components/common/CommandPalette.tsx`](../../src/components/common/CommandPalette.tsx)): Keyboard-driven `Ctrl+K` / `Cmd+K` search palette built on `<Modal />` with Arrow/Enter navigation and grouped results.

### 2. Documentation, Reading & Print Enhancements
- **`DocsViewer` URL Deep-Linking (`syncUrl`)**: Optional `?doc=<id>` query parameter sync with `popstate` support.
- **`DocsViewer` TOC Scroll Spy**: Active heading highlight via `IntersectionObserver` (with safe `CSS.escape` fallback and state reset on article switch).
- **Reading Progress Bar (`showReadingProgress`)**: Optional sticky top scroll progress bar in both `DocsViewer` and `MarkdownViewer`.
- **System Color Scheme (`defaultTheme="system"` & `usePrefersColorScheme`)**: Optional OS theme preference detection and FOUC script support in [`ThemeContext.tsx`](../../src/theme/ThemeContext.tsx).
- **Print-Friendly Stylesheet (`@media print`)**: Added in [`src/styles/markdown.css`](../../src/styles/markdown.css) to hide navigation/controls and prevent clipped code blocks/tables when printing.

### 3. Security & Auth Utilities
- **`computePinHashPBKDF2()`**: Web Crypto PBKDF2-HMAC-SHA-256 helper added alongside legacy `computePinHash()` for backward compatibility.
- **Shared `parseFrontmatter()` & `extractTocHeadings()`**: Reusable Markdown utilities in [`markdownEnhancer.ts`](../../src/services/markdownEnhancer.ts).

---

## 🔒 Security & Privacy Hardening
- **`sanitizer.ts`:** `sanitizeUrl()` now returns the control-character-stripped `cleaned` string (not `raw`) and supports `allowImageDataUri`; `sanitizeHtml()` strips `<form>` and delegates URL attribute checks directly to `sanitizeUrl()` in both SSR regex and `DOMParser` passes (closing `JaVa\x00ScRiPt` and `data:text/html` bypasses).
- **`markdownEnhancer.ts`:** `escapeHtmlEntities()` now escapes `"` and `'`; Mermaid defaults to `securityLevel: 'strict'`; `lang`/`href`/`src`/heading `aria-label` attributes are properly escaped; pinned Mermaid CDN fallback (`10.9.3`) carries a verified SHA-384 SRI hash.
- **`firebase.ts`:** Firebase compat `10.5.0` CDN scripts now carry verified SHA-384 SRI hashes and handle in-flight duplicate script tags cleanly.
- **`contactService.ts`:** Cloud rate-limit email/phone keys now use domain-separated Web Crypto `SHA-256` hashing (`hashCloudIdentityKey`); temporary WebGL contexts are explicitly released and memoized.
- **`adminAuthService.ts` & `useAdminAuth.ts`:** Fail-closed Google email whitelist (`allowAnyGoogleAccount?: boolean` opt-in), constant-time hash comparison, `onAuthStateChanged` cleanup, and timeout cleanup in `finally`.
- **`dataGridUtils.ts`:** Neutralized CSV formula injection (`=`, `+`, `-`, `@`, `\t`, `\r`).
- **`CacheBuster.tsx`:** Preserves user `analytics_consent` and `analytics_optout` choices by default (opt-in `resetConsent?: boolean`).
- **`ThemeContext.tsx`:** Removed hardcoded brand storage key mirroring (`syncStorageKeys` + `onThemeChange` props) and escaped `getFoucPreventScript()` via `JSON.stringify()`.
- **`docs/firestore.rules.example`:** Aligned `messages` field caps with `contactService.ts`, allowed `get`/validated writes for `c_rl_*` markers (no listing), restricted `admin_login_log` doc paths, and enforced monotonic `failCount` on `admin_lockout`.
- **`Header.tsx` & `MarkdownViewer.tsx`:** Wrapped `forkRibbonUrl` and `resolvedImageUrl` with `sanitizeUrl()`.

---

## 🐛 Bug Fixes & Accessibility
- Fixed `highlightCode()` language regexes (`javascript`/`typescript`/`css`/`scss` were matching C++ regex) and tokenized comments/strings in a single ordered pass so URLs inside strings render properly.
- Deduplicated heading IDs in `createCustomMarkedRenderer()` so HTML IDs match `extractTocHeadings()` (and skipped fenced code blocks during TOC extraction).
- Fixed `Modal` focus stealing and scroll-lock churn when callers pass inline `onClose` handlers; added focus trap, focus restoration, `aria-labelledby`, and ref-counted scroll lock.
- Fixed duplicate Firestore read on bucket pagination in `AdminAnalyticsView`.
- Fixed dropped options in `useProducts`, deterministic notification IDs/read checks in `useNotifications`, race/unmount guard in `useUpdates`, toast timer cleanup in `DocsViewer`, and focus timer cleanup in `AdminLoginForm`.
- Fixed `DataCache.clearCache()` default prefixes, added in-memory cache TTL checks, prevented `logs` array overwrite when `FieldValue.arrayUnion` is absent, added abort timeout on `ipwho.is` fallback, and deferred `URL.revokeObjectURL` in `downloadTextFile`.
- Fixed `submitContactInquiry()` so custom `onSubmit` failures do not trigger rate limiting, implemented `allowLocalhostBypass`, and switched offline message flushes to `serverTimestamp`.
- Fixed keyboard accessibility (`role="button"`, `Enter`/`Space`) on `NotificationBell` items and stabilized `ConsentBanner` / `useVisitorTracker` event/callback refs.

---

## ⚡ Build, Optimizations & Testing
- **`vite.config.ts`:** Added `copyPublicDir: false` (removed **3.3 MB** of showcase `vendor/` assets, `robots.txt`, and `sitemap.xml` from `dist/`), excluded `src/dev` from `.d.ts` output, and externalized `marked`.
- **`firebase.json`:** Added `no-cache` for `/index.html`, 1-year `immutable` caching for `/assets/**`, and `Strict-Transport-Security`.
- **`tests/core-utils.test.mjs`:** Added zero-dependency Node built-in unit tests (`npm test`), wired into `run_all_checks.py` and `.github/workflows/ci.yml` alongside `build:site` and `npm audit`.
- **Audits:** Expanded `audit_exports.py` and tightened `audit_security_rules.py` for multi-line JSX and strict sanitizer checks.
- **Note on `sideEffects`:** Tested and intentionally omitted `"sideEffects": ["*.css"]` in `package.json` because Vite/Rollup dropped `src/styles/markdown.css` from `dist-site` when enabled; full multi-entry subpath exports are deferred to a future release.

---

## ✅ Verification
- `python3 automation-scripts/sync_docs_data.py`
- `python3 automation-scripts/run_all_checks.py` (Exports, Doc Links, Design Tokens, Security Rules, TypeScript + Vite bundle, Unit Tests)
- `npm run build:site`
- `npm audit --omit=dev --audit-level=high` (`0 vulnerabilities`)
