# 01. Theming, Design Tokens & Firebase Context

Source files:
- [`src/tokens/tokens.css`](../../src/tokens/tokens.css)
- [`src/theme/ThemeContext.tsx`](../../src/theme/ThemeContext.tsx)
- [`src/theme/FirebaseContext.tsx`](../../src/theme/FirebaseContext.tsx)

---

## 1. `ThemeProvider`, `useTheme()`, and Constants

### Exported Types & Constants
```ts
export type EgTheme = 'light' | 'light-gray' | 'dark' | 'crystal' | 'clamui-dark' | 'slate-dark';

export const THEMES: EgTheme[] = ['light', 'light-gray', 'dark', 'crystal', 'slate-dark', 'clamui-dark'];
export const STORAGE_KEY = 'eg_theme';
```

### `ThemeProviderProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `React.ReactNode` | **Required** | Wrapped application subtree |
| `defaultTheme` | `EgTheme \| 'system'` | `'light-gray'` | Initial theme when no saved preference exists in `localStorage`. Pass `'system'` to follow OS `prefers-color-scheme`. |
| `storageKey` | `string` | `'eg_theme'` | `localStorage` key used to persist active theme |
| `allowedThemes` | `EgTheme[]` | `THEMES` | Restricts selectable/cycled themes |
| `syncStorageKeys` | `string[]` | `undefined` | Optional additional `localStorage` keys mirrored with `'dark' \| 'light'` on theme change |
| `onThemeChange` | `(theme: EgTheme, isDark: boolean) => void` | `undefined` | Optional callback invoked whenever the active theme changes |

### `ThemeContextValue` (Returned by `useTheme()`)
| Property / Method | Type | Description |
| :--- | :--- | :--- |
| `theme` | `EgTheme` | Active theme identifier |
| `setTheme` | `(theme: EgTheme) => void` | Sets theme and updates `document.documentElement[data-theme]` & `document.body` classes |
| `toggleTheme` | `() => void` | Toggles between light and dark presets (or between the two entries in `allowedThemes`) |
| `cycleTheme` | `() => void` | Cycles sequentially through `allowedThemes` |
| `isDark` | `boolean` | `true` for `'dark'`, `'crystal'`, `'clamui-dark'`, and `'slate-dark'` |
| `allowedThemes` | `EgTheme[]` | Active theme list configured on `<ThemeProvider>` |

### `usePrefersColorScheme()`
Subscribes to OS `prefers-color-scheme: dark` media query changes with automatic cleanup:
```ts
import { usePrefersColorScheme } from 'eg-web-core';

const osScheme = usePrefersColorScheme(); // 'dark' | 'light'
```

### Example: Theme Switcher Component
```tsx
import React from 'react';
import { ThemeProvider, useTheme, THEMES, Button } from 'eg-web-core';

function ThemeControlPanel() {
  const { theme, setTheme, toggleTheme, cycleTheme, isDark, allowedThemes } = useTheme();

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
      <span>
        Active: <strong>{theme}</strong> ({isDark ? 'Dark' : 'Light'})
      </span>
      <Button size="sm" variant="outline" onClick={toggleTheme}>
        Toggle Theme
      </Button>
      <Button size="sm" variant="outline" onClick={cycleTheme}>
        Cycle Theme
      </Button>
      {allowedThemes.map((t) => (
        <Button
          key={t}
          size="sm"
          variant={theme === t ? 'primary' : 'ghost'}
          onClick={() => setTheme(t)}
        >
          {t}
        </Button>
      ))}
    </div>
  );
}

export function AppRoot() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="portal_theme">
      <ThemeControlPanel />
    </ThemeProvider>
  );
}
```

### `getFoucPreventScript(storageKey?, defaultTheme?)`
Returns an inline script string you can inject into `<head>` during SSR or static HTML generation. Parameters are safely escaped with `JSON.stringify()`, and passing `'system'` resolves `prefers-color-scheme`:
```tsx
import { getFoucPreventScript } from 'eg-web-core';

const scriptContent = getFoucPreventScript('portal_theme', 'system');
// <script dangerouslySetInnerHTML={{ __html: scriptContent }} />
```

---

## 2. Complete Design Tokens Reference (`--eg-*`)

All components consume CSS custom properties from [`tokens.css`](../../src/tokens/tokens.css). Override any variable inside `[data-theme="..."]` or `:root` in your consumer stylesheet to rebrand your app without touching component code.

### Typography, Spacing, Radii & Motion
| Token | Value / Scale |
| :--- | :--- |
| `--eg-font-sans` | `'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` |
| `--eg-font-mono` | `'JetBrains Mono', 'Fira Code', 'SF Mono', Consolas, monospace` |
| `--eg-font-brand` | `var(--eg-font-sans)` |
| `--eg-text-xs` .. `--eg-text-4xl` | Fluid `clamp()` scales (`0.75rem` up to `2.875rem`) |
| `--eg-space-1` .. `--eg-space-16` | `0.25rem` (`4px`) up to `4rem` (`64px`) |
| `--eg-radius-xs` .. `--eg-radius-pill` | `4px`, `6px`, `10px`, `14px`, `20px`, `9999px` |
| `--eg-transition-fast / normal / slow` | `150ms` / `220ms` / `350ms` `cubic-bezier(0.4, 0, 0.2, 1)` |
| `--eg-container-max / wide / narrow` | `min(1536px, 94%)`, `min(1680px, 96%)`, `880px` |

### Surface, Border, Text & Semantic Color Tokens
| Token | Light (`light` / `light-gray`) | Dark (`dark`) | Slate (`slate-dark` / `clamui-dark`) |
| :--- | :--- | :--- | :--- |
| `--eg-bg-canvas` | `#f8fafc` | `#090d16` | `#0b0b0e` |
| `--eg-bg-subtle` | `#f1f5f9` | `#0f172a` | `#101015` |
| `--eg-bg-surface` | `#ffffff` | `#131d31` | `#15151c` |
| `--eg-bg-surface-elevated` | `#ffffff` | `#1a2742` | `#1b1b24` |
| `--eg-bg-surface-hover` | `#f8fafc` | `#223254` | `#22222d` |
| `--eg-bg-input` | `#ffffff` | `#152238` | `#1e1e27` |
| `--eg-border-subtle` | `rgba(0, 0, 0, 0.06)` | `rgba(255, 255, 255, 0.07)` | `rgba(255, 255, 255, 0.07)` |
| `--eg-border-default` | `rgba(0, 0, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | `rgba(255, 255, 255, 0.12)` |
| `--eg-border-hover` | `rgba(0, 0, 0, 0.24)` | `rgba(255, 255, 255, 0.25)` | `rgba(255, 255, 255, 0.22)` |
| `--eg-text-primary` | `#0f172a` | `#f8fafc` | `#f4f4f6` |
| `--eg-text-secondary` | `#475569` | `#cbd5e1` | `#a0a0ab` |
| `--eg-text-muted` | `#64748b` | `#64748b` | `#6e6e7c` |
| `--eg-color-primary` | `#10b981` | `#10b981` | `#10b981` |
| `--eg-color-sky` | `#0284c7` | `#38bdf8` | `#38bdf8` |
| `--eg-color-emerald` | `#059669` | `#00dc82` | `#00dc82` |
| `--eg-color-amber` | `#d97706` | `#f59e0b` | `#f59e0b` |
| `--eg-color-crimson` | `#dc2626` | `#ef4444` | `#ef4444` |

### Overriding Tokens in Your Consumer App
```css
/* consumer/src/styles/brand.css */
:root {
  --eg-color-primary: #6366f1;
  --eg-color-primary-hover: #4f46e5;
  --eg-border-focus: #6366f1;
}
```

---

## 3. `FirebaseProvider` & `useFirebase()`

Provides centralized Firebase initialization (`app`, `db`, `auth`) and configurable Firestore collection names for `AdminAnalyticsView`, `AdminMessagesView`, `ContactForm`, and `useVisitorTracker`.

### `FirebaseCollectionsConfig` & Defaults
```ts
export const DEFAULT_FIREBASE_COLLECTIONS = {
  analytics: 'visitor_analytics',
  messages: 'messages',
  adminLockout: 'admin_lockout',
  adminLoginLog: 'admin_login_log',
  adminSecurity: 'admin_security',
};
```

### `FirebaseProviderProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `config` | `FirebaseAppConfig` | `undefined` | Firebase project credentials (`apiKey`, `authDomain`, `projectId`, etc.) |
| `appName` | `string` | `'web-app'` | Logical application identifier used by telemetry & contact forms |
| `collections` | `FirebaseCollectionsConfig` | `DEFAULT_FIREBASE_COLLECTIONS` | Override any Firestore collection name |
| `autoInit` | `boolean` | `true` | Automatically loads Firebase compat SDK and initializes instances |
| `children` | `React.ReactNode` | **Required** | Child tree |

### Example
```tsx
import React from 'react';
import { FirebaseProvider, useFirebase } from 'eg-web-core';

function StatusBadge() {
  const { initialized, appName, collections } = useFirebase();
  return (
    <div>
      App: {appName} | Firebase: {initialized ? 'Connected' : 'Initializing'} | Analytics:{' '}
      {collections.analytics}
    </div>
  );
}

export function WrappedApp() {
  return (
    <FirebaseProvider
      appName="docs-portal"
      collections={{ analytics: 'site_telemetry', messages: 'contact_inbox' }}
      config={{
        apiKey: 'YOUR_API_KEY',
        authDomain: 'example.firebaseapp.com',
        projectId: 'example-id',
      }}
    >
      <StatusBadge />
    </FirebaseProvider>
  );
}
```

---

**Previous:** [← 00. Getting Started](./00-getting-started.md) | **Next:** [02. Layout & Navigation Components →](./02-layout-and-navigation.md)
