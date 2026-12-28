# 08. Services: DataCache, Sanitizer, AdminAuth & Telemetry

This chapter provides complete method-by-method documentation for:
1. [`DataCacheService` & `DataCache`](../../src/services/DataCache.ts)
2. [`sanitizer.ts`](../../src/services/sanitizer.ts)
3. [`adminAuthService.ts`](../../src/services/adminAuthService.ts)
4. [`visitorTracker.ts`](../../src/services/visitorTracker.ts)

---

## 1. `DataCacheService` Class & `DataCache` Singleton

`DataCache` is the exported singleton instance of `DataCacheService`. It caches products, blogs, news, static pages, and GitHub version tags in memory (with TTL validation via `isMemoryFresh`) and `localStorage` with environment-aware TTLs (`60,000 ms` on localhost/file, `3,600,000 ms` in production). Passing `?nocache` or `?refresh` in the URL bypasses persisted reads.

### Public Properties
- `products: ProductItem[] | null`
- `blogs: BlogPostItem[] | null`
- `news: NewsItem[] | null`
- `pages: Record<string, PageContent> | null`
- `KNOWN_APP_SLUGS: string[]`
- `KNOWN_BLOG_IDS: string[]`

### Complete Method Reference

#### `registerStoragePrefix(prefix: string): void`
Registers a consumer `localStorage` key prefix (in addition to defaults `'cache_'`, `'gh_version_'`, `'analytics_'`, `'eg_apps_cache_'`, `'eg_website_content_'`, `'eg_blogs_cache_'`, `'eg_gh_releases_'`, `'eg_gh_ratelimit_'`) so `clearCache()` purges all library and consumer entries cleanly.
```ts
DataCache.registerStoragePrefix('myapp_cache_');
```

#### `registerStorageKey(key: string): void`
Registers an explicit `localStorage` key to be cleared when `clearCache()` runs.
```ts
DataCache.registerStorageKey('myapp_selected_locale');
```

#### `clearCache(type?: string): void`
Clears in-memory properties (`products`, `news`, `pages`, `blogs`) and removes all registered keys/prefixes from `localStorage` when `type` is omitted or `'ALL'`.
```ts
DataCache.clearCache();
```

#### `getWebsiteContent(contentUrl = 'data/website_content.json'): Promise<WebsiteContent | null>`
Fetches and caches site-wide JSON metadata (`news`, `pages`, intro copy).
```ts
const siteContent = await DataCache.getWebsiteContent('/data/website_content.json');
```

#### `getNews(contentUrl = 'data/website_content.json'): Promise<NewsItem[]>`
Extracts and caches `news` items from `website_content.json`.
```ts
const headlines = await DataCache.getNews('/data/website_content.json');
```

#### `getPageContent(pageKey: string, contentUrl = 'data/website_content.json'): Promise<PageContent | null>`
Reads a specific page block (e.g., `'about'`, `'contact'`, `'apps'`) from `website_content.json`.
```ts
const about = await DataCache.getPageContent('about');
```

#### `registerAppSlugs(slugs: string[]): void` & `registerBlogIds(ids: string[]): void`
Registers known Markdown app slugs or blog IDs for direct `.md` fallback loading when static JSON indexes are unavailable.
```ts
DataCache.registerAppSlugs(['tool-alpha', 'tool-beta']);
DataCache.registerBlogIds(['101', '102']);
```

#### `parseAppMarkdown(rawText: string, defaultSlug?: string): ProductItem | null`
Uses the shared `parseFrontmatter()` helper to parse YAML frontmatter + Markdown body of an application `.md` file, normalizes `assets/` paths, renders and sanitizes HTML via `parseMarkdownToHtml()` (supporting alert callouts, syntax highlighting, heading anchors, Mermaid diagrams, and safe external links), and returns a normalized `ProductItem`.
```ts
const product = DataCache.parseAppMarkdown(rawMarkdownText, 'my-tool');
```

#### `getRequestedAppSlug(): string | null`
Reads `?title=` or `?id=` from `window.location.search` and normalizes underscores to hyphens.
```ts
const slug = DataCache.getRequestedAppSlug();
```

#### `getProducts(optionsOrUrl = 'data/apps.json'): Promise<ProductItem[]>`
Accepts either a JSON URL string or `{ productsUrl?, mdDir?, slugs?, filterActive? }`. Attempts Markdown ingestion for registered/requested slugs first, sorts chronologically, and falls back to `apps.json`.
```ts
const activeProducts = await DataCache.getProducts({
  productsUrl: '/data/apps.json',
  filterActive: true,
});
```

#### `extractGithubRepo(url: string): string | null` & `findGithubRepoInProduct(product: ProductItem): string | null`
Extracts `'owner/repo'` from a GitHub URL or inspects `button1`, `button2`, and `webapp_link` on a `ProductItem`.
```ts
const repo = DataCache.extractGithubRepo('https://github.com/example/my-app.git'); // "example/my-app"
```

#### `getGithubVersion(repo: string): Promise<string | null>`
Queries GitHub `releases/latest` (or `tags?per_page=1` fallback), strips leading `v`, and caches the version in `localStorage`.
```ts
const latest = await DataCache.getGithubVersion('example/my-app');
```

#### `syncGithubVersions(products: ProductItem[], onVersionResolved?: (productId: string, version: string) => void): Promise<void>`
Background-fetches GitHub release versions for all products referencing a GitHub repository and invokes `onVersionResolved` as each resolves.

#### `resolveProductVersion(product: ProductItem): string`
Synchronously resolves the display version from cached GitHub tags, structured `rawVersion` frontmatter, or `product.version` (defaults to `'1.0.0'`).

#### `parseBlogMarkdown(rawText: string, defaultId?: string): BlogPostItem | null`
Parses YAML frontmatter + Markdown body of a blog `.md` file, calculates `readingTime` (`200 wpm`), derives excerpt `short_description`, and returns a `BlogPostItem`.

#### `getBlogs(indexUrl = 'data/blog-index.json', blogDir = 'data/blog/', blogIds?: string[]): Promise<BlogPostItem[]>`
Loads pre-indexed blog JSON (0 Firestore reads), normalizes tags/slugs, sorts descending by numeric ID or date, and falls back to parallel `.md` fetches.

### Exported Helper Functions
- `getAppSlug(product: ProductItem): string` — Returns normalized URL slug for a `ProductItem`.
- `getBlogSlug(blog: BlogPostItem): string` — Returns normalized URL slug for a `BlogPostItem`.

---

## 2. Sanitization Service (`sanitizer.ts`)

### `sanitizeUrl(url: unknown, defaultUrl = '#', allowImageDataUri = true): string`
Strips ASCII control characters (`\x00-\x1F`, `\x7F-\x9F`), returns the **cleaned** string (never raw), and blocks dangerous URI schemes (`javascript:`, `vbscript:`, `data:`, `blob:`, `file:`). Pass `allowImageDataUri = false` for navigation/form attributes (`href`, `action`, `formaction`, `ping`, `xlink:href`). Allows safe relative paths, `#anchors`, `http:`, `https:`, `mailto:`, and `tel:`.
```ts
import { sanitizeUrl } from 'eg-web-core';

sanitizeUrl('java\x00script:alert(1)');                          // '#'
sanitizeUrl('data:image/svg+xml;base64,PHN2Zz4=', '#', false);   // '#'
sanitizeUrl('https://example.com/docs');                         // 'https://example.com/docs'
sanitizeUrl('/blog?id=10');                                      // '/blog?id=10'
```

### `sanitizeHtml(html: string): string`
Defense-in-depth HTML sanitizer using regex stripping + sandboxed `DOMParser` DOM traversal to remove `<script>`, `<style>`, `<iframe>`, `<object>`, `<embed>`, `<applet>`, `<form>`, `<base>`, `<meta>`, `<link>`, inline `on*` event attributes, and unsafe URLs on `href`/`src`/`srcset`/`poster`/`background`/`action`/`formaction`/`ping`/`xlink:href`. Pass 1 delegates URL attribute rewriting directly to `sanitizeUrl()`, ensuring SSR/Node environments without `DOMParser` remain protected against control-character obfuscation and `data:text/html` payloads.
```ts
import { sanitizeHtml } from 'eg-web-core';

const safeHtml = sanitizeHtml('<p onclick="hack()">Hello</p><script>evil()</script>');
// '<p>Hello</p>'
```

---

## 3. Admin Authentication Service (`adminAuthService.ts`)

### Exported Constants
- `DEFAULT_PIN_SALT = 'EG_ADMIN_SALT_2026'`
- `DEFAULT_MAX_FAIL_ATTEMPTS = 3`
- `DEFAULT_LOCKOUT_DURATION_MS = 24 * 60 * 60 * 1000` (24 hours)
- `DEFAULT_SESSION_KEY = 'eg_admin_pin_verified_uid'`
- `LOGS_PER_BUCKET_DOC = 18`

### Exported Functions

| Function | Signature | Description & Example |
| :--- | :--- | :--- |
| **`computePinHash`** | `(pin: string, salt?: string) => Promise<string>` | Computes lowercase hex SHA-256 digest of `pin + salt` via `crypto.subtle.digest` (legacy compatibility). |
| **`computePinHashPBKDF2`** | `(pin: string, salt?: string, iterations?: number) => Promise<string>` | Computes key-stretched PBKDF2-HMAC-SHA-256 derived key (default `100000` iterations) for new admin credential provisioning. |
| **`getClientIP`** | `() => Promise<string>` | Fetches public IPv4 (`api.ipify.org`) with 3-second abort timeout; returns `'unknown'` offline. |
| **`sanitizeIPKey`** | `(ip: string) => string` | Converts `'103.12.34.56'` -> `'103_12_34_56'` for Firestore document IDs. |
| **`checkAdminLockout`** | `(ip: string, options?: { db?, lockoutCollection?, lockoutDurationMs? }) => Promise<AdminLockoutStatus>` | Checks whether IP is currently under a 24-hour brute-force block. |
| **`recordAdminFailedAttempt`** | `(ip: string, email: string, outcome: 'fail_unauthorized' \| 'fail_google' \| 'fail_pin', options?) => Promise<AdminLockoutStatus>` | Increments failure counter in `admin_lockout` and locks IP once threshold is reached. |
| **`clearAdminLockout`** | `(ip: string, options?) => Promise<void>` | Deletes/resets IP lockout document upon successful login. |
| **`logAdminLoginAttempt`** | `(attempt: AdminLoginAttempt, options?: { db?, logCollection? }) => Promise<void>` | Appends attempt using transactional 18-entries-per-document pagination (`meta` + `page_N`). |
| **`isAdminSessionVerified`** | `(uid: string, sessionKey?: string) => boolean` | Checks if `sessionStorage[sessionKey]` matches `uid`. |
| **`setAdminSessionVerified`** | `(uid: string, sessionKey?: string) => void` | Marks `uid` PIN-verified for the current browser tab session. |
| **`clearAdminSession`** | `(sessionKey?: string) => void` | Clears verified session flag from `sessionStorage`. |
| **`signInWithGooglePopup`** | `(config?: AdminAuthConfig) => Promise<AdminUser>` | Runs lockout check, Firebase Google OAuth popup, and fail-closed `allowedEmails` whitelist check (set `allowAnyGoogleAccount: true` only to opt out). |
| **`verifyAdminPin`** | `(pin: string, user: AdminUser, config?: AdminAuthConfig & AdminPinConfig & { db? }) => Promise<{ success: boolean; error?: string }>` | Validates 16-digit PIN hash using constant-time comparison against `expectedPinHash` or Firestore `admin_security/<uid>`. |
| **`adminSignOut`** | `(config?: { sessionKey?, firebaseConfig?, appName? }) => Promise<void>` | Signs out of Firebase Auth and clears `sessionStorage` PIN verification. |

### Example: Custom Server-Free Admin Auth Check
```ts
import {
  computePinHash,
  signInWithGooglePopup,
  verifyAdminPin,
  adminSignOut,
} from 'eg-web-core';

const expectedPinHash = await computePinHash('1234567890123456', 'MY_SECRET_SALT');
const user = await signInWithGooglePopup({ allowedEmails: ['admin@example.com'] });
const ok = await verifyAdminPin('1234567890123456', user, {
  pinSalt: 'MY_SECRET_SALT',
  expectedPinHash,
});
if (!ok) await adminSignOut();
```

---

## 4. Visitor Telemetry Service (`visitorTracker.ts`)

### Exported Constants
- `CONSENT_STORAGE_KEY = 'analytics_consent'`
- `SESSION_STORAGE_KEY = 'analytics_session'`
- `BUCKET_PAGE_SIZE = 50`

### Exported Functions

| Function | Signature | Purpose |
| :--- | :--- | :--- |
| **`getTodayDateString`** | `() => string` | Returns local calendar date as `YYYY-MM-DD`. |
| **`detectOS`** | `(ua: string) => string` | Parses OS name (`Windows`, `macOS`, `Linux`, `Android`, `iOS`) from User-Agent. |
| **`detectBrowser`** | `(ua: string) => string` | Parses browser name (`Chrome`, `Firefox`, `Safari`, `Edge`, etc.) from User-Agent. |
| **`fetchGeoLocation`** | `() => Promise<GeoLocation>` | Resolves city, region, country, postal, org, timezone, and IP via multi-tier GeoIP fallback. |
| **`isConsentDenied`** | `(storageKey?: string) => boolean` | Returns `true` if stored consent is `'denied'`. |
| **`isConsentGranted`** | `(storageKey?: string) => boolean` | Returns `true` if stored consent is `'granted'`. |
| **`isSessionLogged`** | `(sessionKey?: string) => boolean` | Returns `true` if `sessionStorage` already recorded a visit for this session. |
| **`markSessionLogged`** | `(sessionKey?: string) => void` | Marks current session as logged in `sessionStorage`. |
| **`assembleVisitorLog`** | `(appName?: string, options?: AssembleVisitorLogOptions) => Promise<VisitorLogEntry \| null>` | Builds a 16-field `VisitorLogEntry` if consent is allowed and session isn't logged yet. |
| **`writeVisitorLogToFirestore`** | `(db: any, logEntry: VisitorLogEntry, options?: FirestoreBucketWriterOptions) => Promise<boolean>` | Transactionally appends `logEntry` into 50-record bucket docs (`meta` + `page_N`). |

### Example: Manual Telemetry Recording
```ts
import { assembleVisitorLog, writeVisitorLogToFirestore, markSessionLogged, getFirestore } from 'eg-web-core';

const entry = await assembleVisitorLog('my-portal');
if (entry) {
  const db = await getFirestore();
  const saved = await writeVisitorLogToFirestore(db, entry, { collectionName: 'visitor_analytics' });
  if (saved) markSessionLogged();
}
```

---

**Previous:** [← 07. React Hooks API Reference](./07-hooks-api.md) | **Next:** [09. Services: Contact, Updates, Firebase & Markdown →](./09-services-contact-updates-firebase-markdown.md)
