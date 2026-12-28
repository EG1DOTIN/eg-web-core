# Codebase Audit & Improvement Roadmap — `eg-web-core` v1.2.0

> **Audit Date:** 2026-12-28  
> **Target Version:** `1.2.0` (`package.json`)  
> **Scope:** `eg-web-core` source (`src/`), build config, `dist/` output, `docs/firestore.rules.example`, `automation-scripts/`, and `.github/workflows/`  
> **Purpose:** Consolidated inventory of verified bugs, security/privacy gaps, performance optimizations, architectural enhancements, and high-impact low-effort features to guide upcoming releases (`v1.2.1` / `v1.3.0`).

---

## Executive Summary

| Category | Critical / High | Medium | Low | Total |
| :--- | :---: | :---: | :---: | :---: |
| **Bugs & Defects** | 5 | 8 | 5 | **18** |
| **Security & Privacy** | 6 | 5 | 3 | **14** |
| **Optimizations & Bundle** | 2 | 4 | 2 | **8** |
| **Enhancements & Quality** | 2 | 6 | 4 | **12** |
| **New High-Impact Features** | — | — | — | **10** |

**Top 5 Immediate Priorities (`v1.2.1` Hotfix Candidate):**
1. Fix `highlightCode()` language misclassification bug where `javascript`, `typescript`, `css`, and `scss` match the `isCpp` regex (`c`), and URLs inside strings break on comment regex (`src/services/markdownEnhancer.ts`).
2. Fix `sanitizeUrl()` returning `raw` instead of `cleaned`, plus attribute/quote escaping in `escapeHtmlEntities()` and `securityLevel: 'strict'` in Mermaid.
3. Align `docs/firestore.rules.example` with `src/services/contactService.ts` (currently cloud rate-limiting and offline message flushes silently fail against the example rules) and tighten overly permissive rules on `admin_lockout`, `admin_login_log`, and `visitor_analytics/meta`.
4. Fix GDPR consent inversion in `assembleVisitorLog()` (tracks when consent is unset rather than explicitly granted) and stop `CacheBuster` from wiping explicit opt-out flags.
5. Set `copyPublicDir: false` in `vite.config.ts` and exclude `src/dev` from `vite-plugin-dts` — removing **~3.3 MB** of showcase vendor assets and demo `.d.ts` files from `dist/`.

---

## 1. Bugs & Defects

### High Severity

| ID | File & Location | Issue Description | Recommended Fix |
| :--- | :--- | :--- | :--- |
| **B-01** | [`src/services/markdownEnhancer.ts`](../../src/services/markdownEnhancer.ts#L309-L313) | `const isCpp = /c\+\+\|cpp\|c\|csharp\|c#/i.test(language)` matches **any** language containing the letter `c` (`javascript`, `typescript`, `css`, `scss`, `docker`, etc.). While short tags (`js`, `ts`, `jsx`, `tsx`) work because they lack `c`, `javascript` and `typescript` set `isCpp = true` and `isJs = false`, skipping JS keywords/JSX/type highlighting; `css`/`scss` also trigger C++ preprocessor rules. | Use word-boundary anchored regex: `/^(c\|c\+\+\|cpp\|csharp\|c#\|cs\|h\|hpp)$/i`. |
| **B-02** | [`src/services/markdownEnhancer.ts`](../../src/services/markdownEnhancer.ts#L328-L347) | Comment regex (`//.*$`) runs **before** string matching. Any URL or double-slash inside string literals (e.g. `"https://example.com"`) is tokenized as a comment and breaks syntax highlighting. | Tokenize strings and comments in a single ordered alternation pass instead of sequential `.replace()` calls. |
| **B-03** | [`src/components/admin/AdminAnalyticsView.tsx`](../../src/components/admin/AdminAnalyticsView.tsx#L111-L212) | `handleBucketChange` calls both `setBucketPage(clamped)` and `loadAnalytics(clamped)`. Because `loadAnalytics` depends on `bucketPage` in `useCallback` and is called by `useEffect([loadAnalytics])`, every page change triggers **two duplicate Firestore reads** for the same bucket. | Remove the direct `loadAnalytics(clamped)` call in `handleBucketChange` and let the `useEffect` drive loading solely from `bucketPage`. |
| **B-04** | [`src/hooks/useAdminAuth.ts`](../../src/hooks/useAdminAuth.ts#L116-L168) | `auth.onAuthStateChanged(...)` returns an `unsubscribe` callback that is **never stored or invoked** in the `useEffect` cleanup, leaking auth listeners across remounts. Also `config.allowedEmails` is missing from the effect dependency array (stale closure). | Capture `const unsubscribe = auth.onAuthStateChanged(...)` and call `unsubscribe?.()` in cleanup; stabilize config refs or include needed fields in deps. |
| **B-05** | [`src/hooks/useDataCache.ts`](../../src/hooks/useDataCache.ts#L34) | In `useProducts`, `DataCache.getProducts(options.productsUrl \|\| productsUrlOrOptions)` drops `mdDir`, `slugs`, and `filterActive` whenever `options.productsUrl` is provided alongside them in an options object. | Pass `options` directly to `DataCache.getProducts(options)` (omitting `syncGithub` if desired). |

### Medium Severity

| ID | File & Location | Issue Description | Recommended Fix |
| :--- | :--- | :--- | :--- |
| **B-06** | [`src/services/DataCache.ts`](../../src/services/DataCache.ts#L109-L185) | `clearCache()` only removes keys matching `['cache_', 'gh_version_', 'analytics_']`, leaving `eg_apps_cache_v6_*`, `eg_website_content_v2_*`, `eg_blogs_cache_v3_*`, `eg_gh_releases_*`, and `eg_gh_ratelimit_*` stale in `localStorage`. | Register `'eg_apps_cache_'`, `'eg_website_content_'`, `'eg_blogs_cache_'`, `'eg_gh_releases_'`, and `'eg_gh_ratelimit_'` in default prefixes. |
| **B-07** | [`src/services/DataCache.ts`](../../src/services/DataCache.ts#L104-L108) | In-memory caches (`this.products`, `this.blogs`, `this.news`) have **no TTL check**, unlike `localStorage`. Long-lived SPA tabs never refresh expired data without a full reload. | Store `{ data, cachedAt }` timestamps for in-memory entries and validate against `this.getTTL()`. |
| **B-08** | [`src/services/contactService.ts`](../../src/services/contactService.ts#L858-L916) | Two bugs in `submitContactInquiry`: (1) `allowLocalhostBypass` is accepted everywhere and documented in JSDoc ([`ContactForm.tsx`](../../src/components/content/ContactForm.tsx#L53) even states default `true` while defaulting to `false`), yet is **never checked** inside `checkContactRateLimit()`; (2) when custom `onSubmit` is provided, `recordContactSubmissionTime()` runs **even when `onSubmit` returns `{ success: false }`**. | Either implement the localhost bypass check cleanly or deprecate/remove the prop and align JSDoc; only record submission time when `customRes?.success !== false`. |
| **B-09** | [`src/services/contactService.ts`](../../src/services/contactService.ts#L186-L214) | `getHardwareFingerprint()` creates a new WebGL context on every rate-limit check/record/clear call without releasing it via `WEBGL_lose_context`. Browsers cap active WebGL contexts (~8–16), risking console warnings and context loss. | Cache the computed hardware fingerprint in a module variable and call `gl.getExtension('WEBGL_lose_context')?.loseContext()` immediately after reading renderer info. |
| **B-10** | [`src/services/visitorTracker.ts`](../../src/services/visitorTracker.ts#L117-L135) | In `fetchGeoLocation()`, `clearTimeout(timeoutId)` is not inside a `finally` block, and the fallback `fetch('https://ipwho.is/')` has **no `AbortController` timeout**, so blocked networks can hang indefinitely. | Move `clearTimeout` into `finally` and add an `AbortController` timeout to the secondary fallback request. |
| **B-11** | [`src/services/visitorTracker.ts`](../../src/services/visitorTracker.ts#L376) & [`src/services/adminAuthService.ts`](../../src/services/adminAuthService.ts#L332-L337) | When `FieldValue.arrayUnion` is unavailable, both writers (and the direct batch fallback in `visitorTracker.ts`) set `logs: [safeEntry]` with `{ merge: true }`, which **overwrites the entire historical `logs` array** in Firestore instead of appending. | Read existing `logs` inside the transaction/fallback and append before writing when `arrayUnion` is absent. |
| **B-12** | [`src/components/content/MarkdownViewer.tsx`](../../src/components/content/MarkdownViewer.tsx#L378-L393) & [`src/components/content/DocsViewer.tsx`](../../src/components/content/DocsViewer.tsx#L103-L124) | Table of Contents extraction (1) does **not** skip fenced code blocks (` ``` `), so `#` / `##` comments inside bash/python snippets leak into the TOC; (2) `MarkdownViewer` uses a different slug algorithm than `markdownEnhancer.ts`'s `slugify()`, breaking anchor jumps on headings with trailing punctuation or inline formatting; (3) duplicate heading slugs are not deduplicated. | Share a single `extractTocHeadings(markdown)` helper in `markdownEnhancer.ts` that skips fenced code blocks, strips inline markdown, reuses `slugify()`, and appends `-1`/`-2` suffixes for duplicates. |
| **B-13** | [`src/services/markdownEnhancer.ts`](../../src/services/markdownEnhancer.ts#L75-L134), [L164-L188](../../src/services/markdownEnhancer.ts#L164-L188) | `ensureMermaidLoaded()` and `ensurePrismLoaded()` never reset their cached `LoadingPromise` on failure, so a transient offline error permanently disables Mermaid/Prism for the rest of the session. | Reset `mermaidLoadingPromise = null` / `prismLoadingPromise = null` in the final `onerror` branch. |

### Low Severity

| ID | File & Location | Issue Description | Recommended Fix |
| :--- | :--- | :--- | :--- |
| **B-14** | [`src/hooks/useNotifications.ts`](../../src/hooks/useNotifications.ts#L93-L99) | Fallback `id` uses `Math.random()` on every memo recompute, and `read: readIds.includes(item.id)` checks raw `item.id` rather than the computed `id`. | Use deterministic fallback ID (`item.id \|\| String(anyItem.version ?? item.title ?? idx)`) and check `readIds.includes(resolvedId)`. |
| **B-15** | [`src/hooks/useUpdates.ts`](../../src/hooks/useUpdates.ts#L44-L60) | No `active` mount guard or cancellation flag, so rapid option changes or unmounts during fetch can cause stale state updates / race conditions. | Track a request sequence ref or `AbortController` and ignore stale responses. |
| **B-16** | [`src/components/content/DocsViewer.tsx`](../../src/components/content/DocsViewer.tsx#L48-L54) | `showToast()` creates an untracked `setTimeout` that is never cleared on unmount or when a second toast replaces the first. | Store the timer ID in a `useRef` and clear it before rescheduling and on unmount. |
| **B-17** | [`src/components/admin/AdminLoginForm.tsx`](../../src/components/admin/AdminLoginForm.tsx#L100-L104) | Focus `setTimeout(..., 100)` is not cleared on unmount. | Return `() => clearTimeout(timer)` from the `useEffect`. |
| **B-18** | [`src/components/admin/dataGridUtils.ts`](../../src/components/admin/dataGridUtils.ts#L80-L90) | `downloadTextFile()` calls `URL.revokeObjectURL(url)` synchronously right after `link.click()`, which can cancel downloads in some browsers (e.g., Safari). | Defer revocation with `setTimeout(() => URL.revokeObjectURL(url), 1000)`. |

---

## 2. Security & Privacy Findings

### High / Critical Severity

| ID | File & Location | Risk & Impact | Remediation |
| :--- | :--- | :--- | :--- |
| **S-01** | [`src/services/sanitizer.ts`](../../src/services/sanitizer.ts#L25-L57) | **Control-character bypass in `sanitizeUrl()`:** Control chars (`\x00-\x1F`, `\x7F-\x9F`) are stripped into `cleaned` for validation, but the function **`return raw;`** instead of returning `cleaned`. Additionally, inside `sanitizeHtml()` DOMParser pass (lines 146–149), attributes are only rewritten when `safe === '#'`, so normalized URLs are discarded. | Return `cleaned` from `sanitizeUrl()`, always apply `el.setAttribute(attr.name, safe)` in the DOMParser pass, and block `srcset`/`poster`/`background`/`ping` dangerous schemes as well. |
| **S-02** | [`src/services/markdownEnhancer.ts`](../../src/services/markdownEnhancer.ts#L61-L62), [L457](../../src/services/markdownEnhancer.ts#L457), [L543](../../src/services/markdownEnhancer.ts#L543), [L565-L566](../../src/services/markdownEnhancer.ts#L565-L566), [L631-L632](../../src/services/markdownEnhancer.ts#L631-L632) | **HTML Attribute Breakout & Incomplete Escaping:** `escapeHtmlEntities()` only escapes `&`, `<`, and `>` — **not `"` or `'`**. User/markdown-controlled strings in `aria-label`, `alt`, `title`, `class="language-${lang}"`, and `#anchor` `href` can break out of attributes. | Escape `"` → `&quot;` and `'` → `&#39;` in `escapeHtmlEntities()`, sanitize `lang` with `/[^a-zA-Z0-9_-]/g`, and escape `#anchor` `href` values. |
| **S-03** | [`src/services/markdownEnhancer.ts`](../../src/services/markdownEnhancer.ts#L156) | **Mermaid `securityLevel: 'loose'`:** Disables Mermaid's built-in XSS sandbox for diagrams rendered from arbitrary Markdown files. | Default to `securityLevel: 'strict'` (expose an opt-in override only if a consumer explicitly needs interactive click handlers). |
| **S-04** | [`docs/firestore.rules.example`](../firestore.rules.example#L27-L102) vs [`src/services/contactService.ts`](../../src/services/contactService.ts#L812), [L901-L903](../../src/services/contactService.ts#L901-L903) | **Broken & Overly Permissive Firestore Rules:** (1) `visitor_analytics` allows non-admin `create, update` only on `^page_[0-9]+$` and restricts `read` to admins, so **both** `checkCloudContactRateLimit()` and `recordCloudContactRateLimit()` (`c_rl_*`) silently fail with permission-denied against the example rules; (2) rules cap `email <= 100`, `contact <= 20`, `message <= 2000`, while `contactService.ts` slices to `255`/`50`/`5000`; (3) `flushOfflineContactMessages()` sends client timestamps, violating `createdAt == request.time`; (4) `admin_lockout` allows `read, create, update: if true` (any attacker can reset lockouts or DoS admins); (5) `admin_login_log` allows `create, update: if true` (log poisoning/overwrite); (6) `visitor_analytics/meta` allows unvalidated overwrites. | Align field length limits and rate-limit collection rules across code & template; use `FieldValue.serverTimestamp()` during offline flush; move lockout/audit-log writes behind Cloud Functions or enforce strict schema + append-only rules. |
| **S-05** | [`src/services/adminAuthService.ts`](../../src/services/adminAuthService.ts#L87-L94), [L143](../../src/services/adminAuthService.ts#L143), [L198](../../src/services/adminAuthService.ts#L198), [L440](../../src/services/adminAuthService.ts#L440), [L505](../../src/services/adminAuthService.ts#L505) | **Admin Auth Hardening Gaps:** (1) `computePinHash()` uses single-round `SHA-256(pin + salt)` instead of PBKDF2 key stretching; (2) `signInWithGooglePopup()` allows **any** Google account when `allowedEmails` is empty/undefined (fail-open whitelist); (3) `checkAdminLockout()` fails open on errors and skips lockout completely when `ip === 'unknown'` (e.g. if `api.ipify.org` is blocked by an ad-blocker); (4) `verifyAdminPin()` compares hashes with `===` instead of constant-time comparison. | Offer optional PBKDF2 helper (`computePinHashPBKDF2`, keeping legacy compat); require explicit `allowAnyGoogleAccount: true` opt-in rather than fail-open empty whitelist; consider fail-closed or device/account-scoped lockout fallback. |
| **S-06** | [`src/services/visitorTracker.ts`](../../src/services/visitorTracker.ts#L246) & [`src/components/common/CacheBuster.tsx`](../../src/components/common/CacheBuster.tsx#L42-L44) | **GDPR Opt-In / Opt-Out Violations:** (1) `assembleVisitorLog()` only blocks when `isConsentDenied()` (tracks users before they respond); (2) [`useVisitorTracker()`](../../src/hooks/useVisitorTracker.ts#L23-L62) defaults `requireExplicitConsent` to `false` (and JSDoc cites `'eg_analytics_consent'` while code uses `'analytics_consent'`); (3) `CacheBuster` deletes `analytics_consent` and `analytics_optout` on cache clear, wiping an explicit user **opt-out**. | Default `requireExplicitConsent` to `true` (opt-in) in a minor/major bump (or document clearly), align JSDoc key names, and preserve `analytics_optout` / `analytics_consent` in `CacheBuster`. |

### Medium Severity

| ID | File & Location | Risk & Impact | Remediation |
| :--- | :--- | :--- | :--- |
| **S-07** | [`src/components/admin/dataGridUtils.ts`](../../src/components/admin/dataGridUtils.ts#L68-L75) | **CSV Formula Injection:** `formatCsvCell()` does not neutralize values starting with `=`, `+`, `-`, `@`, `\t`, or `\r`. Malicious contact form messages or referrers can execute spreadsheet formulas when exported by admins. | Prefix dangerous leading characters with a single quote (`'`) or tab before CSV quoting (opt-out flag optional). |
| **S-08** | [`src/services/contactService.ts`](../../src/services/contactService.ts#L96-L103), [L501-L503](../../src/services/contactService.ts#L501-L503), [L610](../../src/services/contactService.ts#L610) | **Weak 32-bit Hash for Cloud Identity Keys:** `hashString()` uses 32-bit FNV-1a for `c_rl_em_*` and `c_rl_ph_*` keys. In consumer configs that allow open reads on `visitor_analytics` (per the comment at [L36-L38](../../src/services/contactService.ts#L36-L38)), these 32-bit hashes are trivial to brute-force/reverse offline for emails and phone numbers, and prone to collisions. | Use Web Crypto `SHA-256` (truncated to e.g. 32 hex chars) with a domain prefix for cloud rate-limit keys. |
| **S-09** | [`src/services/firebase.ts`](../../src/services/firebase.ts#L60-L61), [L100-L102](../../src/services/firebase.ts#L100-L102) & [`src/services/markdownEnhancer.ts`](../../src/services/markdownEnhancer.ts#L116) | **External CDN Scripts Without SRI:** Firebase compat SDK `10.5.0` (outdated minor) and unpinned `mermaid@10` CDN fallback are injected dynamically without `integrity` hashes. | Pin exact versions, add `script.integrity = 'sha384-...'` attributes, and keep `crossOrigin = 'anonymous'`. |
| **S-10** | [`src/components/content/MarkdownViewer.tsx`](../../src/components/content/MarkdownViewer.tsx#L633) & [`src/components/layout/Header.tsx`](../../src/components/layout/Header.tsx#L181) | **Unsanitized `src` / `href` Props:** `MarkdownViewer` renders `<img src={resolvedImageUrl}>` and `Header` renders `<a href={forkRibbonUrl}>` without passing them through `sanitizeUrl()`. | Wrap both URLs with `sanitizeUrl()`. |
| **S-11** | [`src/services/sanitizer.ts`](../../src/services/sanitizer.ts#L93-L104) | **SSR / Non-DOM `<form>` Bypass:** `FORBIDDEN_TAGS` removes `<form>` during the `DOMParser` pass, but the regex pass omits `<form>`. In SSR/Node environments without `DOMParser`, `<form>` tags survive. | Add `<form>` stripping to pass 1 and ensure consistent tag/attribute allowlisting. |

### Low Severity

| ID | File & Location | Risk & Impact | Remediation |
| :--- | :--- | :--- | :--- |
| **S-12** | [`src/services/sanitizer.ts`](../../src/services/sanitizer.ts#L36) | `sanitizeUrl()` permits `data:image/svg+xml;base64,...` globally even in anchor `href` attributes. | Restrict `data:image/*` allowance strictly to image contexts (`src` on `<img>`), not navigation `href`/`action`. |
| **S-13** | [`src/theme/ThemeContext.tsx`](../../src/theme/ThemeContext.tsx#L165-L174) | `getFoucPreventScript(storageKey, defaultTheme)` interpolates strings directly inside single quotes without escaping. | Use `JSON.stringify(storageKey)` and `JSON.stringify(defaultTheme)` instead of raw interpolation. |
| **S-14** | [`automation-scripts/audits/audit_security_rules.py`](../../automation-scripts/audits/audit_security_rules.py#L29-L41) | Audit script skips `dangerouslySetInnerHTML` checks whenever the word `marked` appears anywhere in the file, and misses multi-line JSX `<a>` attributes or `rel=""` values. | Require `sanitizeHtml(` near `dangerouslySetInnerHTML` (or explicit allowlist comment) and use multiline regex / AST-style checks. |

---

## 3. Optimizations & Bundle Performance

### Measured Library Output (`dist/` & `dist-site/`)

Current `eg-web-core/dist/` breakdown:
- `dist/vendor/` — **3.3 MB** (`mermaid.min.js` is 3.2 MB, `prism.bundle.js` is 40 KB)
- `dist/index.js` — **732 KB** (+ **1.5 MB** `.map`)
- `dist/index.cjs` — **464 KB** (+ **1.5 MB** `.map`)
- `dist/style.css` — **76 KB**
- `dist/components/` — **252 KB** (`.d.ts` files)
- `dist/dev/` — **12 KB** (showcase `.d.ts` leaked into library!)
- `dist/robots.txt`, `dist/sitemap.xml` — showcase files leaked into library!
- `dist-site/assets/` — **606 KB JS** + **74 KB CSS** (single monolithic chunk)

| ID | Area | Issue / Bottleneck | Optimization & Expected Impact |
| :--- | :--- | :--- | :--- |
| **O-01** | [`vite.config.ts`](../../vite.config.ts#L7-L42) | Library build copies the entire `public/` directory (`vendor/mermaid.min.js`, `robots.txt`, `sitemap.xml`) into `dist/`, adding **~3.3 MB** of non-library payload for every consumer installing from GitHub. | Add `build.copyPublicDir: false` in `vite.config.ts` (keep `public/` copy only in `vite.config.site.ts`). |
| **O-02** | [`vite.config.ts`](../../vite.config.ts#L10-L13) | `vite-plugin-dts` uses `include: ['src']`, emitting showcase demo types into `dist/dev/`. | Add `exclude: ['src/dev']` to `dts({ ... })`. |
| **O-03** | [`package.json`](../../package.json#L8-L21) | No `exports` subpath entrypoints and no `sideEffects` hint. Importing a single primitive (e.g. `Button`) pulls in all charts, admin console, `marked`, and markdown enhancer. | Add modular subpath exports (`./charts`, `./admin`, `./markdown`, `./services`, `./hooks`, `./tokens.css`) and `"sideEffects": ["*.css"]` while keeping root `"."` 100% backward compatible. |
| **O-04** | [`vite.config.ts`](../../vite.config.ts#L29-L36) | `marked` is declared in `dependencies` yet bundled directly into both `index.js` and `index.cjs` instead of kept external — increasing bundle size and risking duplicate `marked` copies in consumer apps. | Externalize `marked` in `rollupOptions.external` (since it's already in `dependencies`), cutting ~40–50 KB from both outputs. |
| **O-05** | [`src/services/DataCache.ts`](../../src/services/DataCache.ts#L405-L427) | Slugs load in parallel (`Promise.all`), but for each slug `getProducts()` tries up to **4 candidate URLs sequentially** (`/${dir}${slug.toLowerCase()}.md`, `/${dir}${slug}.md`, `${dir}${slug.toLowerCase()}.md`, `${dir}${slug}.md`). Missing slugs incur 4× 404 latency. | Prefer a single canonical path (or optional `apps-index.json` manifest) and avoid redundant casing/prefix retries when `res.status !== 404`. |
| **O-06** | [`src/components/common/CacheBuster.tsx`](../../src/components/common/CacheBuster.tsx#L126-L131) & [`src/components/content/MarkdownViewer.tsx`](../../src/components/content/MarkdownViewer.tsx#L721) | Components inject inline `<style>` tags on every mount instead of importing shared CSS files. | Move keyframes and article markdown rules into companion CSS files (`CacheBuster.css` / `MarkdownViewer.css`). |
| **O-07** | [`firebase.json`](../../firebase.json#L17-L34) | Uses `Cache-Control: max-age=86400` for all `**/*.@(css\|js)` (including content-hashed Vite bundles in `/assets/**`). Missing `Strict-Transport-Security` header. | Set `public, max-age=31536000, immutable` for `assets/**`, short TTL / `no-cache` for `index.html`, and add `Strict-Transport-Security`. |
| **O-08** | [`src/components/common/ConsentBanner.tsx`](../../src/components/common/ConsentBanner.tsx#L75-L84) & [`src/hooks/useVisitorTracker.ts`](../../src/hooks/useVisitorTracker.ts#L158) | Passing inline `onLogReady` or `config` objects re-runs effects / re-attaches window event listeners on every render. | Store callbacks in `useRef` so listeners attach once per mount. |

---

## 4. Code Quality, Maintainability & Enhancements

### DRY / Duplicate Code Consolidation
- **E-01 — Duplicate `slugify()`:** Exists separately in [`src/services/markdownEnhancer.ts`](../../src/services/markdownEnhancer.ts#L52) and [`src/components/admin/AdminBlogEditor.tsx`](../../src/components/admin/AdminBlogEditor.tsx#L45). Import from a single shared helper.
- **E-02 — Duplicate `getTodayIsoDate()` / `getTodayDateString()`:** Exists in 3 places — [`visitorTracker.ts`](../../src/services/visitorTracker.ts#L48), [`AdminBlogEditor.tsx`](../../src/components/admin/AdminBlogEditor.tsx#L54), and [`AdminAnalyticsView.tsx`](../../src/components/admin/AdminAnalyticsView.tsx#L65). Reuse `getTodayDateString()`.
- **E-03 — Duplicate YAML Frontmatter Parsers:** Three separate ad-hoc frontmatter parsers exist across `DataCache.parseAppMarkdown()`, `DataCache.parseBlogMarkdown()`, and `MarkdownViewer.tsx`'s `parseFrontmatter()`. Extract one shared, well-tested `parseFrontmatter()` utility supporting quoted strings, arrays, booleans, numbers, and one-level nested objects.
- **E-04 — `parseAppMarkdown()` Bypasses `parseMarkdownToHtml()`:** [`DataCache.ts`](../../src/services/DataCache.ts#L303) calls raw `marked.parse()` instead of `parseMarkdownToHtml()`, so app descriptions miss GitHub alert callouts, syntax-highlighted code headers, heading anchors, safe `target="_blank" rel="noopener noreferrer"` links, and Mermaid diagrams.

### Type Safety (`any` Cleanup)
`src/` currently contains **100+ `any` usages**, concentrated in:
- `src/services/adminAuthService.ts` (25)
- `src/services/contactService.ts` (22)
- `src/services/markdownEnhancer.ts` (14)
- `src/services/firebase.ts` (13)
- `src/services/visitorTracker.ts` (8)
- `src/components/admin/DataGrid.tsx` (7)

Introducing minimal `FirestoreLike` / `FirebaseAuthLike` interfaces in `src/services/firebase.ts` would eliminate the majority of `any` casts across services, hooks, and admin components.

### Genericness & Zero Site Branding
- **E-05 — Hardcoded Brand Key in `ThemeContext.tsx`:** [`src/theme/ThemeContext.tsx`](../../src/theme/ThemeContext.tsx#L91-L94) explicitly writes `localStorage.setItem('mchess_theme', ...)` inside core theme logic. Move this sync to a generic `onThemeChange?: (theme: EgTheme, isDark: boolean) => void` prop (or `syncStorageKeys?: string[]`) while preserving backward compatibility via deprecation notice.
- **E-06 — Site-Specific Preset Names & JSDoc Examples:** `Header.tsx`, `Footer.tsx`, `SmartScrollButton.tsx`, `tokens.css` (`clamui-dark`), and `markdown.css` still carry legacy consumer-specific preset names (`'eg1' | 'mchess' | 'clamui'`). Keep aliases for backward compatibility while documenting canonical neutral names (`'generic'`, `'slate-dark'`, `'accent'`).

### Accessibility (a11y)
- **E-07 — `Modal.tsx`:** Add focus trapping (`Tab`/`Shift+Tab`), restore focus to the previously focused element on close, support `aria-labelledby`, and use a ref-counted body scroll lock so closing a nested modal doesn't unlock scroll for the parent modal.
- **E-08 — `NotificationBell.tsx`:** Replace clickable `<div onClick={...}>` items ([line 262-264](../../src/components/common/NotificationBell.tsx#L262-L264)) with semantic `<button>` or keyboard-accessible elements (`role="menuitem"` + `Enter`/`Space` handling).
- **E-09 — `Header.tsx` & `MarkdownViewer.tsx`:** Ensure `handleLinkClick` checks `sanitizeUrl()`, and replace inline `onMouseEnter`/`onMouseLeave` style mutations across `CacheBuster`, `NotificationBell`, `ShareModal`, and `Header` with CSS `:hover` and `:focus-visible` states (so keyboard focus gets matching feedback).

### Testing & CI Automation Gaps
- **E-10 — Zero Automated Unit Tests:** `eg-web-core` currently has **no** unit tests (no `vitest` / `jest` config or `"test"` script in `package.json`). Pure utilities like `sanitizer.ts`, `chartUtils.ts`, `dataGridUtils.ts`, `DataCache.parseAppMarkdown()`, `updatesService.ts`, and `markdownEnhancer.highlightCode()` are ideal fast-win test targets that would immediately prevent regressions like **B-01**, **B-02**, and **S-01**.
- **E-11 — Outdated `audit_exports.py` Symbol List:** [`automation-scripts/audits/audit_exports.py`](../../automation-scripts/audits/audit_exports.py#L64-L72) hardcodes only 28 symbols and does **not** verify any v1.2.0 charts, `dataGridUtils`, `chartUtils`, `useUpdates`, `useNotifications`, `ShareModal`, `ThemeToggle`, `ProductDetail`, `UpdatesTimeline`, or `FirebaseProvider`.
- **E-12 — CI Does Not Build Showcase Site or Audit Dependencies:** [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) runs `run_all_checks.py` (library build) but skips `npm run build:site` and `npm audit --omit=dev`.

---

## 5. High-Impact, Easy-to-Add New Features

All features below fit naturally into `eg-web-core`'s zero-dependency React 18 + CSS tokens philosophy and require modest effort:

| # | Feature | Effort | Impact | Description & Integration Point |
| :---: | :--- | :---: | :---: | :--- |
| **F-01** | **`ToastProvider` & `useToast()`** | Low | High | Currently `DocsViewer`, `MarkdownViewer`, and `DataGrid` handle feedback ad-hoc with inline timers/badges. A lightweight accessible toast stack (`aria-live="polite"`, auto-dismiss, pause on hover, variants: `info \| success \| warning \| error`) eliminates duplicated toast code across all consumer sites. |
| **F-02** | **`ErrorBoundary` Component** | Low | High | Generic fallback UI with "Retry" and "Clear Cache & Reload" actions, theme-aware via `--eg-*` tokens, plus optional `onError` callback. Protects consumers from blank white screens during runtime failures. |
| **F-03** | **Global `CommandPalette` (`Ctrl+K` / `Cmd+K`)** | Medium | High | Fuzzy search modal indexing nav links, docs articles, apps, and theme toggle actions. Reuses `Modal` and keyboard navigation — huge UX upgrade for both `DocsViewer` and consumer portals. |
| **F-04** | **URL Deep-Linking in `DocsViewer`** | Low | High | Sync active article ID and heading anchor to URL query/hash (`?doc=...#section`) and handle `popstate`, so users can bookmark and share exact documentation sections directly. |
| **F-05** | **System Color-Scheme Auto-Detection (`usePrefersColorScheme`)** | Low | Medium | Add optional `defaultTheme="system"` / `respectSystemTheme` to `ThemeProvider` (plus matchMedia listener) and update `getFoucPreventScript()` to honor `prefers-color-scheme`. |
| **F-06** | **Skeleton Loaders (`Skeleton`, `CardSkeleton`, `TableSkeleton`)** | Low | Medium | Shimmer/pulse placeholder primitives using `--eg-bg-subtle` and `@media (prefers-reduced-motion: reduce)` support for `ProductGrid`, `BlogList`, `AdminAnalyticsView`, and `MarkdownViewer` loading states. |
| **F-07** | **Reading Progress Bar** | Low | Medium | Thin sticky top progress indicator hooked to scroll position (optional prop `showReadingProgress` on `MarkdownViewer` and `DocsViewer`). |
| **F-08** | **Heading Auto-Highlight (Scroll Spy) in `DocsViewer`** | Low | Medium | Use `IntersectionObserver` to highlight the currently visible section in the "On This Page" Table of Contents sidebar. |
| **F-09** | **Print-Friendly Stylesheet (`@media print`)** | Low | Medium | Hide header/footer/sidebars/copy buttons and expand collapsed code/table wrappers when printing docs, blog posts, or admin analytics reports. |
| **F-10** | **`Vitest` Starter Suite for Core Utilities** | Low | High | Add `vitest` dev dependency + `"test"` script covering `sanitizer`, `markdownEnhancer`, `dataGridUtils`, `chartUtils`, `DataCache`, and `updatesService`, wired into `run_all_checks.py` and CI. |

---

## 6. Recommended Phased Action Plan

```mermaid
flowchart LR
    P1["Phase 1: v1.2.1 Hotfixes (Bugs & Security)"] --> P2["Phase 2: Bundle, DRY & Tests"]
    P2 --> P3["Phase 3: v1.3.0 High-Impact Features"]
    P1 -.->|"Verify"| V1["All consumer builds + run_all_checks.py"]
    P2 -.->|"Verify"| V2["Vitest suite + dist/ size check"]
    P3 -.->|"Verify"| V3["Showcase site + a11y checks"]
```

### Phase 1 — `v1.2.1` Stability & Security Hotfix
- [x] ✅ Fix **B-01** (`isCpp` regex) & **B-02** (URL/comment tokenizing) in `markdownEnhancer.ts`.
- [x] ✅ Fix **S-01** (`sanitizeUrl` returning `cleaned`), **S-02** (quote escaping in `escapeHtmlEntities`), and **S-03** (Mermaid `securityLevel: 'strict'`).
- [x] ✅ Fix **B-03** (duplicate Firestore read in `AdminAnalyticsView`), **B-04** (`onAuthStateChanged` cleanup in `useAdminAuth`), **B-05** (`useProducts` options passthrough).
- [x] ✅ Fix **S-04** (`docs/firestore.rules.example` alignment with `contactService.ts` + harden lockout/log rules + `serverTimestamp` in offline flush).
- [x] ✅ Fix **S-06** (`CacheBuster` preserving opt-out + GDPR doc alignment; `requireExplicitConsent` kept `false` by default for consumer non-regression) and **S-07** (CSV formula injection in `formatCsvCell`).
- [x] ✅ Fix **B-06** (`DataCache.clearCache()` default prefixes), **B-08** (`onSubmit` failure recording + `allowLocalhostBypass`), and **B-09** (WebGL context leak).
- [x] ✅ Fix **B-10**–**B-18** and **S-10**–**S-13** (plus **S-05** fail-closed whitelist opt-in, `computePinHashPBKDF2`, and constant-time compare).
- [x] ✅ Fix remaining Phase 1 follow-ups: **B-07** (in-memory cache TTL in `DataCache.ts`), **S-08** (domain-separated Web Crypto SHA-256 cloud rate-limit keys in `contactService.ts`), **S-09** (verified SHA-384 SRI hashes on Firebase 10.5.0 & pinned Mermaid 10.9.3 CDN scripts), and **S-14** (stricter `audit_security_rules.py` regex & sanitizer checks).

### Phase 2 — Bundle Optimization, DRY Refactor & Test Foundation
- [x] ✅ Apply **O-01** (`copyPublicDir: false` — removed **3.3 MB** `dist/vendor/`, `robots.txt`, `sitemap.xml` from `dist/`), **O-02** (`exclude: ['src/dev']`), **O-04** (externalized `marked`), **O-06** (`CacheBuster.css`), **O-07** (`firebase.json` immutable `/assets/**` + `no-cache` `index.html` + `HSTS`), and **O-08** (`onLogReady` ref in `useVisitorTracker.ts`).
- [ ] **O-03** deferred: subpath exports + `"sideEffects"` require multi-entry Rollup builds and module-level CSS imports (a naive `"sideEffects": ["*.css"]` caused Vite to drop `src/styles/markdown.css` from `dist-site`, so it was reverted to protect consumer styling).
- [x] ✅ Consolidate **E-01**–**E-04** (`slugify`, `getTodayDateString`, shared `parseFrontmatter`, `extractTocHeadings`, `parseAppMarkdown` -> `parseMarkdownToHtml`).
- [x] ✅ Add zero-dependency Node built-in unit test suite (`tests/core-utils.test.mjs`, `npm test`, **14/14 passing**) wired into `run_all_checks.py` and CI (**E-10** / **F-10**).
- [x] ✅ Expand `audit_exports.py` (**E-11**), tighten `audit_security_rules.py` (**S-14**), and add unit tests + `build:site` + `npm audit` to `.github/workflows/ci.yml` (**E-12**).
- [x] ✅ Improve `Modal` (focus trap, focus restore, `aria-labelledby`, ref-counted scroll lock) and `NotificationBell` (keyboard `role="button"` + `Enter`/`Space`) accessibility (**E-07**, **E-08**), fix `ConsentBanner` stale closure/cleanup (**E-09** partial), and generalize `ThemeContext` with `syncStorageKeys` + `onThemeChange` (**E-05**).
- [ ] Ongoing follow-ups: **O-05** (canonical single-path app `.md` fetch), **E-06** (deprecate legacy brand preset names), and incremental `any` cleanup (`FirestoreLike` / `FirebaseAuthLike` interfaces).

### Phase 3 — `v1.3.0` High-Impact Features
- [x] ✅ Add `ToastProvider` & `useToast` (**F-01**), `ErrorBoundary` (**F-02**), and `CommandPalette` (`Ctrl+K` / `Cmd+K`) (**F-03**).
- [x] ✅ Add `DocsViewer` URL deep-linking (`syncUrl`) (**F-04**), TOC scroll spy (`IntersectionObserver`) (**F-08**), and reading progress bar (`showReadingProgress`) in `DocsViewer` & `MarkdownViewer` (**F-07**).
- [x] ✅ Add `Skeleton`, `CardSkeleton`, `TableSkeleton` (**F-06**), system theme preference (`defaultTheme="system"`, `usePrefersColorScheme`) (**F-05**), and `@media print` styling (**F-09**).

---

## 7. Notes & Verification Checklist

All findings above were verified directly against `eg-web-core` source files at commit `HEAD` (`v1.2.0`). Before releasing any batch of fixes:
- Run `python3 automation-scripts/run_all_checks.py`
- Run `npm run build` and `npm run build:site`
- Verify `dist/` no longer contains `dev/`, `vendor/`, `robots.txt`, or `sitemap.xml` (after **O-01** & **O-02**)
- Re-run `python3 automation-scripts/sync_docs_data.py` after any documentation updates
- Build and smoke-test all downstream consumer applications for non-regression
