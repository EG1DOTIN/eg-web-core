# 09. Services: Contact, Updates, Firebase & Markdown

This chapter provides complete, method-by-method documentation for:
1. [`contactService.ts`](../../src/services/contactService.ts)
2. [`updatesService.ts`](../../src/services/updatesService.ts)
3. [`firebase.ts`](../../src/services/firebase.ts)
4. [`markdownEnhancer.ts`](../../src/services/markdownEnhancer.ts)

---

## 1. Contact & Anti-Spam Service (`contactService.ts`)

### Exported Constants
Cross-browser cloud rate-limit key prefixes stored in `analyticsCollection`:
- `CLOUD_HW_PREFIX = 'c_rl_hw_'`
- `CLOUD_HWCORE_PREFIX = 'c_rl_hwcore_'`
- `CLOUD_DEV_PREFIX = 'c_rl_dev_'`
- `CLOUD_EMAIL_PREFIX = 'c_rl_em_'`
- `CLOUD_PHONE_PREFIX = 'c_rl_ph_'`

### Complete Function Reference

#### `generateMathCaptcha(): MathCaptchaChallenge`
Generates a randomized arithmetic challenge (`+`, `-`, `*`) where subtraction never produces negative answers. Returns `{ num1, num2, op, expected, prompt }`.
```ts
import { generateMathCaptcha } from 'eg-web-core';

const challenge = generateMathCaptcha();
// e.g. { num1: 7, num2: 3, op: '+', expected: 10, prompt: '7 + 3 = ?' }
```

#### `getMachineFingerprint(): string`
Computes a deterministic FNV-1a machine/browser hash from hardware, screen, and a persisted client GUID (`localStorage`) to resist incognito/tab resets.

#### `normalizeGpuRenderer(raw: string): string`
Normalizes WebGL renderer strings across Chrome ANGLE and Firefox/WebKit into a consistent lowercase GPU chipset identifier.
```ts
normalizeGpuRenderer('ANGLE (Intel, Mesa Intel(R) UHD Graphics, OpenGL 4.6)');
// 'mesa intel uhd graphics'
```

#### `getHardwareCoreFingerprint(): string` & `getHardwareFingerprint(): string`
- `getHardwareCoreFingerprint()`: Cross-browser hash from screen geometry, timezone, platform, CPU cores, and touch points.
- `getHardwareFingerprint()`: Extended hardware hash adding normalized WebGL GPU renderer so rate limits hold across Chrome/Firefox/Edge/Incognito on the same machine. Memoized per session and explicitly releases its temporary WebGL context via `WEBGL_lose_context`.

#### `getUserIdentityHashes(name?: string, email?: string, contact?: string)`
Returns deterministic normalized FNV-1a hashes `{ emailHash, phoneHash, nameHash }` for synchronous local rate-limit checks without storing plaintext PII. Cloud rate-limit lookups and writes (`checkCloudContactRateLimit`, `recordCloudContactRateLimit`) use domain-separated Web Crypto `SHA-256` keys (`hashCloudIdentityKey`, truncated to 32 hex chars).

#### `checkContactRateLimit(optionsOrKey?, rateLimitHours = 24, allowLocalhostBypass = false)`
Checks `localStorage` and machine/identity rate-limit registries to see whether the client is currently rate-limited.
- Returns `{ allowed: boolean; hoursRemaining?: number; minutesRemaining?: number; message?: string }`.

#### `checkCloudContactRateLimit(db: any, options?: CheckCloudRateLimitOptions): Promise<CloudRateLimitResult>`
Queries Cloud Firestore (`analyticsCollection`, default `'visitor_analytics'`) against hardware and identity keys (`c_rl_hw_*`, `c_rl_em_*`, etc.) and returns `{ allowed, hoursRemaining?, minutesRemaining?, reason?, message? }`.

#### `recordCloudContactRateLimit(db: any, options): Promise<void>`
Persists rate-limit timestamps in Firestore after a successful inquiry submission.

#### `recordContactSubmissionTime(optionsOrKey?): void`
Records local rate-limit timestamp for machine fingerprint and contact credentials.

#### `clearContactRateLimit(rateLimitKey = 'lastMessageTime', db?: any, analyticsCollection = 'visitor_analytics'): Promise<void>`
Clears local (and optionally cloud) rate-limit records — useful in automated tests or admin reset tools.

#### `flushOfflineContactMessages(db: any, collectionName = 'messages', transformPayload?): Promise<number>`
Uploads any inquiries queued in `localStorage['eg_offline_contact_messages']` once network/Firestore connectivity returns, using Firestore `FieldValue.serverTimestamp()` (when available) so flushed writes satisfy `createdAt == request.time` security rules. Returns count of flushed messages.

#### `submitContactInquiry(payload: ContactMessagePayload, options?: SubmitContactOptions): Promise<SubmitContactResult>`
End-to-end submission pipeline:
1. Validates & sanitizes inputs.
2. Evaluates local + cloud rate limits (honors `allowLocalhostBypass` on `localhost` / `127.0.0.1` / `[::1]`).
3. Delegates to `options.onSubmit` if provided (recording local rate limit only on success), otherwise writes to Firestore (with `transformPayload` support) or falls back to the offline `localStorage` queue.
4. Flushes pending offline messages and records rate-limit timestamps.

```ts
import { submitContactInquiry } from 'eg-web-core';

const result = await submitContactInquiry(
  {
    name: 'Jane Doe',
    email: 'user@example.com',
    contact: '+1-555-0100',
    message: 'Interested in enterprise licensing.',
  },
  {
    collectionName: 'messages',
    rateLimitHours: 24,
    allowLocalhostBypass: true,
  }
);
console.log(result.success, result.message);
```

---

## 2. Updates & Releases Service (`updatesService.ts`)

### Complete Function Reference

| Function | Signature | Description & Example |
| :--- | :--- | :--- |
| **`formatBytes`** | `(bytes?: number) => string` | Formats raw bytes into human-readable units (`25690112` -> `'24.5 MB'`). |
| **`formatReleaseDate`** | `(isoDate?: string) => string` | Formats ISO timestamp into readable date (`'Oct 18, 2026'`). |
| **`detectPlatform`** | `(filename: string) => ReleaseAsset['platform']` | Infers `'windows' \| 'linux' \| 'macos' \| 'checksum' \| 'other'` from installer extensions (`.exe`, `.msi`, `.deb`, `.AppImage`, `.dmg`, `.sha256`). |
| **`extractHighlightsFromMarkdown`** | `(body?: string) => string[]` | Parses bullet points (`- `, `* `) from GitHub release notes into clean highlight strings. |
| **`normalizeCategory`** | `(cat?: string) => UpdateItem['category']` | Maps arbitrary category tags to `'FEATURE' \| 'ENHANCEMENT' \| 'BUG-FIX' \| 'OPTIMIZATION' \| 'SECURITY' \| 'APP' \| 'MAINTENANCE'`. |
| **`fetchGitHubReleases`** | `(repoSlug: string, options?: FetchGitHubReleasesOptions) => Promise<UpdateItem[]>` | Queries GitHub Releases REST API with `localStorage` TTL caching (default 15m) and automatic rate-limit backoff. |
| **`fetchUpdatesFromJson`** | `(url: string, options?) => Promise<UpdateItem[]>` | Fetches and normalizes static `data/updates.json`. |
| **`loadUpdates`** | `(options: LoadUpdatesOptions) => Promise<UpdateItem[]>` | Unified loader combining static JSON and/or GitHub Releases sorted chronologically. |

### Example
```ts
import { loadUpdates, formatBytes, detectPlatform } from 'eg-web-core';

const updates = await loadUpdates({
  updatesUrl: '/data/updates.json',
  githubRepo: 'example/desktop-app',
  preferGitHub: false,
  cacheTtlMs: 900_000,
});

updates.forEach((u) => {
  console.log(u.version, u.title, u.assets?.map((a) => `${detectPlatform(a.name)}: ${formatBytes(a.size)}`));
});
```

---

## 3. Firebase Loader Service (`firebase.ts`)

### Exported Constant & Functions
- **`DEFAULT_FIREBASE_CONFIG: FirebaseAppConfig`** — Empty placeholder config object (`apiKey`, `authDomain`, `projectId`, etc.).
- **`ensureFirebaseSDK(): Promise<any>`** — Dynamically injects Firebase compat `10.5.0` (`app` + `firestore`) scripts verified with SHA-384 Subresource Integrity (`integrity` + `crossOrigin="anonymous"`), waiting cleanly if an identical script tag is still loading.
- **`ensureFirebaseAuthSDK(): Promise<any>`** — Dynamically injects Firebase compat `10.5.0` (`app` + `firestore` + `auth`) scripts with SHA-384 SRI verification.
- **`initFirebase(config?: FirebaseAppConfig, appName?: string, options?: { includeAuth?: boolean })`** — Idempotently initializes named or default Firebase app and returns `{ app, db, auth }`.
- **`getFirestore(config?, appName?): Promise<any>`** — Convenience helper returning initialized Firestore `db` instance.
- **`getFirebaseAuth(config?, appName?): Promise<any>`** — Convenience helper returning initialized Firebase `auth` instance.

```ts
import { initFirebase, getFirestore } from 'eg-web-core';

const { db, auth } = await initFirebase(
  { apiKey: '...', authDomain: 'example.firebaseapp.com', projectId: 'example-id' },
  undefined,
  { includeAuth: true }
);
const sameDb = await getFirestore();
```

---

## 4. Markdown & Diagram Enhancer (`markdownEnhancer.ts`)

### Complete Function Reference

| Function | Signature | Description |
| :--- | :--- | :--- |
| **`slugify`** | `(text: string) => string` | Converts heading text into URL-safe anchor slug (`"API Guide v2"` -> `"api-guide-v2"`). |
| **`escapeHtmlEntities`** | `(str: string) => string` | Escapes `&`, `<`, `>`, `"`, and `'` to prevent HTML & attribute breakout injection. |
| **`parseFrontmatter`** | `(raw: string) => { meta: Record<string, any>; body: string }` | Shared YAML frontmatter parser supporting quoted strings, inline `[a, b]` arrays, and one-level nested maps. |
| **`extractTocHeadings`** | `(markdown: string, levels?: number[]) => TocHeading[]` | Extracts heading metadata (default H2/H3), skips fenced code blocks (` ``` ` / `~~~`), strips inline Markdown, reuses `slugify()`, and deduplicates repeated IDs (`-1`, `-2`). |
| **`ensureMermaidLoaded`** | `() => Promise<MermaidApi \| null>` | Lazy-loads Mermaid script (`/vendor/mermaid.min.js` -> pinned `10.9.3` CDN fallback with SHA-384 SRI) and initializes with `securityLevel: 'strict'` and active light/dark theme. Resets loading promise on failure. |
| **`ensurePrismLoaded`** | `() => Promise<PrismApi \| null>` | Lazy-loads optional Prism bundle (`/vendor/prism.bundle.js`). Resets loading promise on failure. |
| **`transformAlertCallouts`** | `(html: string) => string` | Converts `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, and `[!CAUTION]` blockquotes into styled callout cards. |
| **`highlightCode`** | `(rawCode: string, lang: string) => string` | Highlights TSX/TS/JS/Python/C++/Bash/JSON using Prism (if loaded) or the anchored single-pass procedural syntax highlighter (preserving URLs inside strings). |
| **`createCustomMarkedRenderer`** | `() => marked.Renderer` | Builds the `marked` renderer with deduplicated heading permalinks (matching `extractTocHeadings()`), Mermaid diagram wrappers, copyable code headers, responsive tables, lightbox images, and sanitized external links (`rel="noopener noreferrer"`). |
| **`parseMarkdownToHtml`** | `(markdown: string) => string` | Full pipeline: `marked` + `createCustomMarkedRenderer()` + `transformAlertCallouts()` + `sanitizeHtml()`. |
| **`openMermaidFullscreenModal`** | `(svgEl: SVGElement, title?: string) => void` | Opens interactive fullscreen pan/zoom modal (`+`, `-`, reset, mouse wheel zoom, drag-to-pan, `Esc` exit). |
| **`openImageLightbox`** | `(src: string, title?: string) => void` | Opens fullscreen image preview modal with caption and `Esc` close. |
| **`enhanceMarkdownContainer`** | `(container: HTMLElement \| null, onOpenDiagramModal?) => void` | Hydrates rendered Markdown DOM: renders Mermaid SVGs, wires code copy buttons, diagram source/fullscreen actions, and image lightbox clicks. |

### Example: Rendering Custom Markdown Manually
```tsx
import React, { useEffect, useRef } from 'react';
import { parseMarkdownToHtml, enhanceMarkdownContainer } from 'eg-web-core';

export function CustomMarkdownPanel({ markdown }: { markdown: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const html = parseMarkdownToHtml(markdown);

  useEffect(() => {
    enhanceMarkdownContainer(containerRef.current);
  }, [html]);

  return <div ref={containerRef} dangerouslySetInnerHTML={{ __html: html }} />;
}
```

---

**Previous:** [← 08. Services: DataCache, Sanitizer, AdminAuth & Telemetry](./08-services-datacache-and-security.md) | **Next:** [10. Build, Audits & Deployment →](./10-build-testing-and-deployment.md)
