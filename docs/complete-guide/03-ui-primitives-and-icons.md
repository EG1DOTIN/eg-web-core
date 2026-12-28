# 03. UI Primitives & Iconography

Source files: [`src/components/common/`](../../src/components/common/Button.tsx)

Every primitive below uses `--eg-*` design tokens and works across all 6 themes automatically.

---

## 1. `Button`

Accessible action button extending native `React.ButtonHTMLAttributes<HTMLButtonElement>`.

### `ButtonProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger'` | `'primary'` | Visual button style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control padding and typography scale |
| `icon` | `React.ReactNode` | `undefined` | Optional leading icon node |
| `children` | `React.ReactNode` | `undefined` | Button label content |

### Example
```tsx
import React from 'react';
import { Button, ChartLineIcon } from 'eg-web-core';

export function ButtonShowcase() {
  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Button variant="primary" size="md" icon={<ChartLineIcon size={16} />} onClick={() => {}}>
        View Telemetry
      </Button>
      <Button variant="outline" size="sm">Cancel</Button>
      <Button variant="danger" size="lg">Delete Record</Button>
    </div>
  );
}
```

---

## 2. `Badge`

Compact semantic status pill.

### `BadgeProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `React.ReactNode` | **Required** | Badge text or inline content |
| `variant` | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'neutral'` | `'primary'` | Color palette |
| `size` | `'sm' \| 'md'` | `'md'` | Pill sizing |
| `className` / `style` | `string` / `CSSProperties` | `undefined` | Optional overrides |

### Example
```tsx
import React from 'react';
import { Badge } from 'eg-web-core';

export function StatusRow() {
  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      <Badge variant="success">Healthy</Badge>
      <Badge variant="warning" size="sm">Latency High</Badge>
      <Badge variant="danger">Offline</Badge>
    </div>
  );
}
```

---

## 3. `Modal`

Accessible dialog overlay supporting backdrop click close, Escape key close, focus trapping (`Tab`/`Shift+Tab`), focus restoration on close, `aria-labelledby`, ref-counted body scroll locking (safe for stacked modals), custom width, and footer actions. The `onClose` handler is stored in a ref so inline arrow callbacks never re-trigger focus or scroll effects during parent re-renders.

### `ModalProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `isOpen` | `boolean` | **Required** | Controls visibility |
| `onClose` | `() => void` | **Required** | Called when closing via backdrop, close button, or Escape |
| `title` | `React.ReactNode` | `undefined` | Modal header title (automatically linked via `aria-labelledby`) |
| `ariaLabel` | `string` | `'Dialog'` | Accessible label used when `title` is omitted |
| `children` | `React.ReactNode` | **Required** | Modal body content |
| `maxWidth` | `string` | `'560px'` | CSS `max-width` of the dialog box |
| `footer` | `React.ReactNode` | `undefined` | Optional sticky footer slot |

### Example
```tsx
import React, { useState } from 'react';
import { Modal, Button } from 'eg-web-core';

export function ConfirmDialogDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Confirm Export"
        maxWidth="480px"
        footer={
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Proceed</Button>
          </div>
        }
      >
        <p>Export all matching telemetry records to CSV?</p>
      </Modal>
    </>
  );
}
```

---

## 4. `ShareModal`

Pre-built social & clipboard sharing modal with 1-click copy link and social platform links.

### `ShareModalProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `isOpen` | `boolean` | **Required** | Controls modal visibility |
| `onClose` | `() => void` | **Required** | Close handler |
| `title` | `string` | **Required** | Share title / headline |
| `url` | `string` | Current `window.location.href` | Target canonical URL |
| `description` | `string` | `''` | Optional share summary text |
| `imageUrl` | `string` | `undefined` | Optional preview image URL |

### Example
```tsx
import React, { useState } from 'react';
import { ShareModal, Button, ShareIcon } from 'eg-web-core';

export function ArticleShareButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" icon={<ShareIcon size={15} />} onClick={() => setOpen(true)}>
        Share Article
      </Button>
      <ShareModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="EG-Web-Core Complete Guide"
        url="https://example.com/docs"
        description="Explore modular React UI components, charts, and DataGrid."
      />
    </>
  );
}
```

---

## 5. `ThemeToggle`

Interactive theme switcher connected to `useTheme()`.

### `ThemeToggleProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | `undefined` | Optional DOM element ID |
| `className` | `string` | `''` | Custom CSS class |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control size |
| `showLabel` | `boolean` | `false` | Shows active theme name beside icon |
| `mode` | `'toggle' \| 'cycle' \| 'auto'` | `'auto'` | Switch between light/dark toggle or full theme cycle |

### Example
```tsx
import React from 'react';
import { ThemeToggle } from 'eg-web-core';

export function HeaderThemeButton() {
  return <ThemeToggle size="md" showLabel mode="cycle" />;
}
```

---

## 6. `NotificationBell`

Bell trigger with unread counter badge and keyboard-accessible dropdown items (`role="button"`, `tabIndex={0}`, `Enter`/`Space` activation) backed by `useNotifications()`.

### `NotificationBellProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `storageKey` | `string` | `'eg_seen_updates'` | `localStorage` key storing seen notification IDs |
| `fetchUrl` | `string` | `'data/updates.json'` | JSON feed URL when `items` is omitted |
| `items` | `NotificationItem[]` | `undefined` | Optional static notification list |
| `allUpdatesUrl` | `string` | `'updates'` | Footer link destination ("View all updates") |
| `onNavigate` | `(href: string) => void` | `undefined` | SPA navigation callback |

### Example
```tsx
import React from 'react';
import { NotificationBell } from 'eg-web-core';

export function UpdatesBell({ navigate }: { navigate: (url: string) => void }) {
  return (
    <NotificationBell
      storageKey="portal_seen_updates"
      fetchUrl="/data/updates.json"
      allUpdatesUrl="/updates"
      onNavigate={navigate}
    />
  );
}
```

---

## 7. `CacheBuster`

Purges `DataCache` entries, browser `CacheStorage`, registered Service Workers, and custom `localStorage` keys so users can force-refresh stale cached data. Preserves saved `analytics_consent` and `analytics_optout` choices by default unless `resetConsent` is explicitly `true`. Styling lives in `CacheBuster.css` with `:hover` and `:focus-visible` states.

### `CacheBusterProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `className` | `string` | `''` | Custom CSS class |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size |
| `showLabel` | `boolean` | `false` | Displays `"Clear Cache"` text beside icon |
| `customKeys` | `string[]` | `[]` | Extra `localStorage` keys to purge |
| `resetConsent` | `boolean` | `false` | When `true`, also clears `analytics_consent` and `analytics_optout` |
| `onRefreshComplete` | `() => void` | `undefined` | Optional callback invoked before reload |

### Example
```tsx
import React from 'react';
import { CacheBuster } from 'eg-web-core';

export function RefreshCacheControl() {
  return (
    <CacheBuster
      size="sm"
      showLabel
      customKeys={['portal_custom_index']}
      onRefreshComplete={() => console.log('Cache cleared')}
    />
  );
}
```

---

## 8. `TotemTicker`

Rotating news/announcement banner ticker.

### `TotemTickerProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `items` | `NewsItem[]` | **Required** | Array of `{ id, title, description, date?, link?, category? }` |
| `intervalMs` | `number` | `5000` | Rotation interval in milliseconds |
| `label` | `string` | `'UPDATES'` | Leading badge label |
| `theme` | `'auto' \| 'light' \| 'dark'` | `'auto'` | Color mode override |
| `className` / `style` | `string` / `CSSProperties` | `undefined` | Container overrides |

### Example
```tsx
import React from 'react';
import { TotemTicker } from 'eg-web-core';

export function AnnouncementBar() {
  return (
    <TotemTicker
      label="NEW"
      intervalMs={4500}
      items={[
        { id: '1', title: 'Charts Suite Released', description: 'Zero-dependency SVG charts now included.' },
        { id: '2', title: 'DataGrid Enhanced', description: 'Supports multi-sort, filters, and JSON export.' },
      ]}
    />
  );
}
```

---

## 9. `ConsentBanner` & `ConsentControl`

GDPR-compliant analytics opt-in/opt-out components integrated with `visitorTracker`.

### `ConsentBannerProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `privacyPolicyUrl` | `string` | `'privacypolicy.html'` | Link to privacy policy page |
| `storageKey` | `string` | `'eg_analytics_consent'` | `localStorage` consent key |
| `message` | `React.ReactNode` | Standard telemetry text | Informational prompt |
| `privacyPolicyLabel` | `string` | `'Privacy Policy'` | Link label |
| `acceptLabel` / `declineLabel` | `string` | `'OK'` / `'Decline'` | Button labels |
| `onConsentChange` | `(consent: 'granted' \| 'denied') => void` | `undefined` | Callback on user choice |

### `ConsentControlProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `storageKey` | `string` | `'eg_analytics_consent'` | Primary consent key |
| `legacyKeys` | `string[]` | `[]` | Legacy keys synced on toggle |
| `sessionStorageKey` | `string` | `'eg_v_sess'` | Session key cleared on opt-out |
| `title` / `description` | `string` | Defaults | Card title and description |
| `showToggle` | `boolean` | `true` | Displays opt-in/opt-out switch |
| `showReopenBannerBtn` | `boolean` | `true` | Allows reopening `ConsentBanner` |
| `showResetBtn` | `boolean` | `true` | Clears stored preference |
| `onConsentChange` | `(consent: 'granted' \| 'denied') => void` | `undefined` | Change callback |

### Example
```tsx
import React from 'react';
import { ConsentBanner, ConsentControl } from 'eg-web-core';

export function PrivacyPanel() {
  return (
    <>
      <ConsentControl
        storageKey="eg_analytics_consent"
        showToggle
        showReopenBannerBtn
        showResetBtn
        onConsentChange={(status) => console.log('Consent:', status)}
      />
      <ConsentBanner privacyPolicyUrl="/privacy" />
    </>
  );
}
```

---

## 10. `Logo`

Configurable geometric brand emblem supporting circles, squares, rounded badges, inner rings, domain suffix hover reveal, and custom icons.

### Key `LogoProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `mainText` | `string` | `'BRAND'` | Primary letters or text |
| `domainText` | `string` | `undefined` | Secondary suffix (e.g. `'.in'`) |
| `hoverRevealDomain` | `boolean` | `true` | Dim domain text until hover |
| `bylineText` / `showByline` | `string` / `boolean` | `undefined` | Bottom micro-byline |
| `size` | `number` | `80` | Badge width & height in pixels |
| `shape` | `'circle' \| 'square' \| 'rounded' \| 'none'` | `'circle'` | Outer badge geometry |
| `innerRing` | `boolean` | `true` | Concentric inner outline ring |
| `icon` | `React.ReactNode` | `undefined` | Custom icon node inside badge |
| `textColor` / `badgeBg` / `ringBorder` | `string` | Token defaults | Explicit color overrides |

### Example
```tsx
import React from 'react';
import { Logo } from 'eg-web-core';

export function BrandBadge() {
  return (
    <Logo
      mainText="EG"
      domainText=".in"
      bylineText="PORTAL"
      size={56}
      shape="circle"
      innerRing
      hoverRevealDomain
    />
  );
}
```

---

## 11. `SmartScrollButton`

Floating scroll-aware button that scrolls down near the top of the page and scrolls back to top once scrolled past `threshold`.

### `SmartScrollButtonProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `'primary' \| 'accent' \| 'neutral'` | `'primary'` | Color preset |
| `threshold` | `number` | Auto | Scroll distance in px before flipping to Back-to-Top |
| `bottom` / `right` | `string \| number` | `'25px'` | Fixed viewport offsets |
| `backgroundColor` / `hoverBackgroundColor` / `color` | `string` | Theme tokens | Color overrides |

```tsx
import React from 'react';
import { SmartScrollButton } from 'eg-web-core';

export function FloatingScrollBtn() {
  return <SmartScrollButton variant="primary" bottom="24px" right="24px" />;
}
```

---

## 12. `SocialIcons` & `Icons`

All icons accept `IconProps` (`size?: number | string`, `color?: string`, `className?: string`, plus standard `<svg>` props).

- **Social Icons (`SocialIcons.tsx`):** `FacebookIcon`, `InstagramIcon`, `XTwitterIcon` (`TwitterIcon`), `YouTubeIcon`, `ChessKnightIcon` (`LichessIcon`), `ChessPawnIcon`, `ChessComIcon`, `PaperPlaneIcon` (`SendMailIcon`), `GitHubIcon`, `LinkedInIcon`, `DiscordIcon`, `TelegramIcon`, `WhatsAppIcon`, `RedditIcon`.
- **UI & Domain Icons (`Icons.tsx`):** `Icon` (`<Icon name="..." />`), `EyeIcon`, `EyeSlashIcon`, `CrownIcon`, `FireIcon` (`FlameIcon`), `ChartLineIcon` (`AnalyticsIcon`), `ClipboardIcon`, `MapPinIcon` (`MapMarkerIcon`), `MailIcon`, `ListIcon` (`ListAltIcon`), `HistoryIcon`, `SignalIcon`, `NetworkWiredIcon`, `BalanceScaleIcon` (`ScaleIcon`), `SkullIcon` (`SkullCrossbonesIcon`), `StopwatchIcon`, `LightbulbIcon`, `KeyboardIcon`, `LayerGroupIcon` (`LayersIcon`), `PaletteIcon`, `CrosshairsIcon`, `CutIcon` (`ScissorsIcon`), `CodeBranchIcon` (`ForkIcon`), `ShareIcon` (`ShareAltIcon`), `DoorOpenIcon` (`SignOutIcon`), `ChessQueenIcon`, `ChessKingIcon`, `ChessRookIcon`, `ChessBishopIcon`, `ChessBoardIcon`.

```tsx
import React from 'react';
import { GitHubIcon, ChartLineIcon, ChessKingIcon, Icon } from 'eg-web-core';

export function IconRow() {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <GitHubIcon size={20} />
      <ChartLineIcon size={20} color="var(--eg-color-primary)" />
      <ChessKingIcon size={20} />
      <Icon name="shield" size={20} />
    </div>
  );
}
```

---

## 13. `ToastProvider` & `useToast()`

Accessible toast notification system (`aria-live="polite"`, `role="status"` / `role="alert"`) supporting semantic variants, auto-dismiss, pause on hover, configurable screen corner, and `prefers-reduced-motion`.

Source: [`src/components/common/Toast.tsx`](../../src/components/common/Toast.tsx)

### `ToastProviderProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `React.ReactNode` | **Required** | Wrapped application subtree |
| `position` | `'bottom-right' \| 'bottom-left' \| 'top-right' \| 'top-left'` | `'bottom-right'` | Viewport corner where toasts stack |
| `maxToasts` | `number` | `5` | Maximum concurrent visible toasts |

### `useToast()` Return Value
| Method | Signature | Description |
| :--- | :--- | :--- |
| `showToast` | `(options: ToastOptions \| string) => string` | Enqueues a toast (`{ message, title?, variant?: 'info' \| 'success' \| 'warning' \| 'error', duration?: number }`, `0` persists) and returns its ID |
| `dismissToast` | `(id: string) => void` | Dismisses a specific toast |
| `clearToasts` | `() => void` | Clears all active toasts |

### Example
```tsx
import React from 'react';
import { ToastProvider, useToast, Button } from 'eg-web-core';

function SaveButton() {
  const { showToast } = useToast();
  return (
    <Button
      variant="primary"
      onClick={() => showToast({ title: 'Saved', message: 'Changes persisted.', variant: 'success' })}
    >
      Save
    </Button>
  );
}

export function App() {
  return (
    <ToastProvider position="bottom-right" maxToasts={5}>
      <SaveButton />
    </ToastProvider>
  );
}
```

---

## 14. `ErrorBoundary`

Generic React Error Boundary isolating rendering crashes behind a theme-aware fallback card with **Try Again** and **Clear Cache & Reload** recovery buttons.

Source: [`src/components/common/ErrorBoundary.tsx`](../../src/components/common/ErrorBoundary.tsx)

### `ErrorBoundaryProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `React.ReactNode` | **Required** | Protected component tree |
| `fallback` | `ReactNode \| ((error: Error, reset: () => void) => ReactNode)` | Built-in card | Custom fallback element or render prop |
| `title` | `string` | `'Something went wrong'` | Default fallback heading |
| `description` | `string` | Default recovery copy | Default fallback message |
| `onError` | `(error: Error, errorInfo: React.ErrorInfo) => void` | `undefined` | Optional logging/telemetry callback |

### Example
```tsx
import React from 'react';
import { ErrorBoundary } from 'eg-web-core';

export function SafeSection({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary
      title="Section unavailable"
      onError={(error) => console.error(error)}
    >
      {children}
    </ErrorBoundary>
  );
}
```

---

## 15. `Skeleton`, `CardSkeleton`, & `TableSkeleton`

Theme-aware loading placeholders using `--eg-bg-subtle` and respecting `prefers-reduced-motion`.

Source: [`src/components/common/Skeleton.tsx`](../../src/components/common/Skeleton.tsx)

### Component Props
| Component | Key Props & Defaults |
| :--- | :--- |
| **`Skeleton`** | `width?: string \| number` (`'100%'`), `height?: string \| number` (`16`), `circle?: boolean` (`false`), `className?`, `style?` |
| **`CardSkeleton`** | `lines?: number` (`3`), `showImage?: boolean` (`false`), `className?` |
| **`TableSkeleton`** | `rows?: number` (`5`), `columns?: number` (`4`), `className?` |

### Example
```tsx
import React from 'react';
import { Skeleton, CardSkeleton, TableSkeleton } from 'eg-web-core';

export function LoadingStates() {
  return (
    <div style={{ display: 'grid', gap: '16px' }}>
      <Skeleton circle width={40} height={40} />
      <CardSkeleton showImage lines={3} />
      <TableSkeleton rows={5} columns={4} />
    </div>
  );
}
```

---

## 16. `CommandPalette`

Keyboard-driven search and command modal (`Ctrl+K` / `Cmd+K`) built on `<Modal />` with grouped results, keyword filtering, and `ArrowUp` / `ArrowDown` / `Enter` keyboard navigation.

Source: [`src/components/common/CommandPalette.tsx`](../../src/components/common/CommandPalette.tsx)

### `CommandPaletteProps` & `CommandPaletteItem`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `items` | `CommandPaletteItem[]` | **Required** | Array of `{ id, label, description?, group?, keywords?, onSelect }` |
| `isOpen` | `boolean` | Uncontrolled | Controlled open state |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Fired when palette opens or closes |
| `enableShortcut` | `boolean` | `true` | Listens globally for `Ctrl+K` / `Cmd+K` |
| `placeholder` | `string` | `'Search commands, pages, or docs...'` | Input placeholder |
| `emptyMessage` | `string` | `'No matching commands found.'` | Empty search state message |

### Example
```tsx
import React from 'react';
import { CommandPalette, useTheme } from 'eg-web-core';

export function GlobalPalette({ navigate }: { navigate: (path: string) => void }) {
  const { toggleTheme } = useTheme();
  return (
    <CommandPalette
      items={[
        { id: 'docs', label: 'Open Docs', group: 'Navigation', keywords: ['guide'], onSelect: () => navigate('/docs') },
        { id: 'theme', label: 'Toggle Theme', group: 'Actions', onSelect: toggleTheme },
      ]}
    />
  );
}
```

---

**Previous:** [← 02. Layout & Navigation](./02-layout-and-navigation.md) | **Next:** [04. Content & Domain Modules →](./04-content-and-domain-modules.md)
