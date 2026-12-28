# 07. React Hooks API Reference

Source files: [`src/hooks/`](../../src/hooks/index.ts), [`src/theme/`](../../src/theme/index.ts), [`src/components/charts/chartUtils.ts`](../../src/components/charts/chartUtils.ts)

This chapter documents every React hook exported by `eg-web-core`, including exact parameter signatures, return shapes, and runnable usage examples.

---

## 1. `useProducts`

Fetches the products/applications catalog via `DataCache.getProducts()`, caches results in memory and `localStorage`, and optionally synchronizes live GitHub release tags in the background.

### Signature
```ts
function useProducts(
  productsUrlOrOptions?:
    | string
    | {
        productsUrl?: string;
        mdDir?: string;
        slugs?: string[];
        filterActive?: boolean;
        syncGithub?: boolean;
      }
): {
  products: ProductItem[];
  loading: boolean;
  error: Error | null;
  refresh: () => Promise<void>;
}
```

### Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `productsUrlOrOptions` | `string \| object` | `'data/apps.json'` | Static JSON URL or configuration object (`productsUrl`, `mdDir`, `slugs`, `filterActive`, `syncGithub`) |

### Example
```tsx
import React from 'react';
import { useProducts, ProductGrid, Button } from 'eg-web-core';

export function ApplicationsCatalog() {
  const { products, loading, error, refresh } = useProducts({
    productsUrl: 'data/apps.json',
    filterActive: true,
    syncGithub: false,
  });

  if (loading) return <p>Loading applications...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <Button size="sm" variant="outline" onClick={refresh}>Refresh Catalog</Button>
      <ProductGrid products={products} />
    </div>
  );
}
```

---

## 2. `useBlogs`

Loads blog articles via `DataCache.getBlogs()` from a pre-indexed JSON manifest or fallback `.md` files.

### Signature
```ts
function useBlogs(
  indexUrl?: string,
  blogDir?: string,
  blogIds?: string[]
): {
  blogs: BlogPostItem[];
  loading: boolean;
  error: Error | null;
  refresh: () => Promise<void>;
}
```

### Example
```tsx
import React from 'react';
import { useBlogs, BlogList } from 'eg-web-core';

export function ArticlesFeed() {
  const { blogs, loading, error } = useBlogs('data/blog-index.json', 'data/blog/', ['1', '2']);

  if (loading) return <p>Loading articles...</p>;
  if (error) return <p>Failed to load articles: {error.message}</p>;

  return <BlogList posts={blogs} pageSize={6} showExcerpt />;
}
```

---

## 3. `useNews` & `usePageContent`

Lightweight hooks for reading site ticker announcements and static page intro snippets from `website_content.json`.

### Signatures
```ts
function useNews(contentUrl?: string): {
  news: NewsItem[];
  loading: boolean;
}

function usePageContent(pageKey: string, contentUrl?: string): {
  content: PageContent | null;
  loading: boolean;
}
```

### Example
```tsx
import React from 'react';
import { useNews, usePageContent, TotemTicker } from 'eg-web-core';

export function HomeOverview() {
  const { news, loading: newsLoading } = useNews('data/website_content.json');
  const { content: aboutIntro } = usePageContent('about', 'data/website_content.json');

  return (
    <div>
      {!newsLoading && news.length > 0 && <TotemTicker items={news} />}
      {aboutIntro && (
        <section>
          <h2>{aboutIntro.title}</h2>
          <p>{aboutIntro.description}</p>
        </section>
      )}
    </div>
  );
}
```

---

## 4. `useVisitorTracker`

Executes privacy-preserving visitor telemetry once per browser session using the 50-record Batched Bucket Pattern in Cloud Firestore. Respects `ConsentBanner` / `ConsentControl` choices automatically.

### Signature
```ts
function useVisitorTracker(options?: UseVisitorTrackerOptions): void
```

### `UseVisitorTrackerOptions`
| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `appName` | `string` | `window.location.hostname` | Logical app/domain identifier |
| `firebaseConfig` | `FirebaseAppConfig` | From `FirebaseProvider` | Explicit Firebase credentials override |
| `firestoreCollection` | `string` | `'visitor_analytics'` | Target Firestore collection |
| `consentStorageKey` | `string` | `'analytics_consent'` | `localStorage` key checked for consent |
| `sessionStorageKey` | `string` | `'analytics_session'` | `sessionStorage` key preventing duplicate writes per tab session |
| `onLogReady` | `(entry: VisitorLogEntry) => void \| Promise<void>` | `undefined` | Callback invoked with assembled telemetry record |
| `enabled` | `boolean` | `true` | Toggles tracking execution |
| `requireExplicitConsent` | `boolean` | `false` | When `true`, waits until consent equals `'granted'` (instead of opt-out mode) |

### Example
```tsx
import React from 'react';
import { useVisitorTracker } from 'eg-web-core';

export function TelemetryTracker() {
  useVisitorTracker({
    appName: 'docs-portal',
    firestoreCollection: 'visitor_analytics',
    requireExplicitConsent: false,
    onLogReady: (entry) => {
      console.log('Recorded visit from:', entry.city, entry.os, entry.browser);
    },
  });

  return null;
}
```

---

## 5. `useNotifications`

Fetches update/news items and manages unread state with `localStorage` persistence.

### Signature & Return Shape
```ts
function useNotifications(options?: UseNotificationsOptions): {
  notifications: NotificationItem[];
  unreadCount: number;
  hasUnread: boolean;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  setItems: React.Dispatch<React.SetStateAction<NewsItem[]>>;
}
```

### `UseNotificationsOptions`
| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `storageKey` | `string` | `'notifications_seen_v1'` | Key storing seen notification IDs |
| `initialItems` | `NewsItem[]` | `[]` | Initial static feed items |
| `fetchUrl` | `string` | `undefined` | Optional JSON URL (`array`, `{ news }`, or `{ updates }`) |
| `maxItems` | `number` | `5` | Maximum number of notifications returned |

### Example
```tsx
import React from 'react';
import { useNotifications, Button } from 'eg-web-core';

export function CustomInboxBell() {
  const { notifications, unreadCount, hasUnread, markAsRead, markAllAsRead } = useNotifications({
    fetchUrl: 'data/updates.json',
    storageKey: 'portal_seen_notifications',
    maxItems: 8,
  });

  return (
    <div>
      <span>Unread: {unreadCount}</span>
      {hasUnread && <Button size="sm" onClick={markAllAsRead}>Mark all read</Button>}
      <ul>
        {notifications.map((n) => (
          <li key={n.id} onClick={() => markAsRead(n.id)}>
            <strong>{n.title}</strong> {n.read ? '(Read)' : '(New)'}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

## 6. `useUpdates`

Loads and normalizes changelog entries from static JSON, live GitHub Releases, or both via `updatesService.loadUpdates()`.

### Signature & Return Shape
```ts
function useUpdates(
  optionsOrUrl?: string | UseUpdatesOptions
): {
  updates: UpdateItem[];
  loading: boolean;
  error: Error | null;
  refresh: () => Promise<void>;
}
```

### Example
```tsx
import React from 'react';
import { useUpdates, UpdatesTimeline, Button } from 'eg-web-core';

export function ReleaseFeed() {
  const { updates, loading, error, refresh } = useUpdates({
    updatesUrl: 'data/updates.json',
    githubRepo: 'example/project',
    preferGitHub: false,
    cacheTtlMs: 900_000,
  });

  if (loading) return <p>Loading releases...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <Button size="sm" onClick={refresh}>Force Sync Releases</Button>
      <UpdatesTimeline updates={updates} />
    </div>
  );
}
```

---

## 7. `useAdminAuth`

Manages the three-tier administrative authentication flow (Google OAuth whitelist, 16-digit salted SHA-256 PIN, IP lockout checks, and audit logging).

### Signature
```ts
function useAdminAuth(config?: AdminAuthConfig): UseAdminAuthResult
```

### `UseAdminAuthResult`
| Property / Method | Type | Description |
| :--- | :--- | :--- |
| `user` | `AdminUser \| null` | Authenticated Google user profile |
| `isPinVerified` | `boolean` | `true` once 16-digit PIN is verified in current session |
| `isAuthenticated` | `boolean` | `true` only when both `user` and `isPinVerified` are satisfied |
| `isLoading` | `boolean` | Active loading state during auth checks |
| `error` | `string \| null` | Latest user-facing error message |
| `lockout` | `AdminLockoutStatus` | `{ locked, unlocksAt, failCount, hoursRemaining }` |
| `clientIP` | `string` | Detected client public IPv4 address |
| `loginWithGoogle` | `() => Promise<AdminUser \| null>` | Opens Google popup with whitelist check |
| `verifyPin` | `(pin: string, pinConfig?: AdminPinConfig) => Promise<boolean>` | Verifies 16-digit PIN via Web Crypto SHA-256 |
| `logout` | `() => Promise<void>` | Signs out and clears session verification |
| `resetPinPrompt` | `() => void` | Re-prompts PIN without signing out of Google |
| `refreshLockout` | `() => Promise<void>` | Re-fetches lockout state from Firestore |
| `clearError` | `() => void` | Clears active error banner |

### Example
```tsx
import React, { useState } from 'react';
import { useAdminAuth, Button } from 'eg-web-core';

export function CustomAdminGate() {
  const [pin, setPin] = useState('');
  const { user, isAuthenticated, lockout, error, loginWithGoogle, verifyPin, logout } = useAdminAuth({
    allowedEmails: ['admin@example.com'],
    pinSalt: 'YOUR_PIN_SALT_SECRET',
  });

  if (lockout.locked) return <p>Locked out for {lockout.hoursRemaining}h.</p>;
  if (!user) return <Button onClick={loginWithGoogle}>Sign in with Google</Button>;
  if (!isAuthenticated) {
    return (
      <div>
        {error && <p>{error}</p>}
        <input value={pin} onChange={(e) => setPin(e.target.value)} placeholder="16-digit PIN" />
        <Button onClick={() => verifyPin(pin)}>Verify PIN</Button>
      </div>
    );
  }
  return <Button onClick={logout}>Sign Out ({user.email})</Button>;
}
```

---

## 8. `useTheme`, `usePrefersColorScheme`, `useToast`, `useFirebase`, & `useContainerWidth`

- **`useTheme()`** (from `ThemeContext.tsx`): Returns `{ theme, setTheme, toggleTheme, cycleTheme, isDark, allowedThemes }`. See [01. Theming & Tokens](./01-theming-and-tokens.md).
- **`usePrefersColorScheme()`** (from `ThemeContext.tsx`): Tracks live OS `prefers-color-scheme: dark` preference (`'dark' | 'light'`). See [01. Theming & Tokens](./01-theming-and-tokens.md).
- **`useToast()`** (from `Toast.tsx`): Returns `{ showToast, dismissToast, clearToasts }` inside `<ToastProvider />`. See [03. UI Primitives & Icons](./03-ui-primitives-and-icons.md).
- **`useFirebase()`** (from `FirebaseContext.tsx`): Returns `{ config, appName, collections, db, isReady, error }`. See [01. Theming & Tokens](./01-theming-and-tokens.md).
- **`useContainerWidth(ref, fallbackWidth?)`** (from `chartUtils.ts`): Tracks live element width via `ResizeObserver` with automatic cleanup. See [05. Charts & Data Visualization](./05-charts-and-visualization.md).

---

**Previous:** [← 06. Admin Suite & Enhanced DataGrid](./06-admin-suite-and-datagrid.md) | **Next:** [08. Services: DataCache, Sanitizer, AdminAuth & Telemetry →](./08-services-datacache-and-security.md)
