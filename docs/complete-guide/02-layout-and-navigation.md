# 02. Layout & Navigation Components

Source files:
- [`src/components/layout/Header.tsx`](../../src/components/layout/Header.tsx)
- [`src/components/layout/Footer.tsx`](../../src/components/layout/Footer.tsx)
- [`src/components/layout/ImageSlider.tsx`](../../src/components/layout/ImageSlider.tsx)
- [`src/components/layout/Container.tsx`](../../src/components/layout/Container.tsx)

---

## 1. `Header`

Responsive sticky top navigation bar with desktop dropdown menus, mobile drawer, GitHub fork ribbon, `NotificationBell`, `ThemeToggle`, `CacheBuster`, and custom slots.

### `NavLinkItem`
```ts
export interface NavLinkItem {
  label: string;
  href: string;
  active?: boolean;
  external?: boolean;
  icon?: React.ReactNode;
  children?: NavLinkItem[];
  highlight?: boolean;
}
```

### `HeaderProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `preset` | `'generic' \| 'eg1' \| 'mchess' \| 'clamui' \| 'custom'` | `'generic'` | Preset defaults; pass `'custom'` or override any prop |
| `brandLogo` / `logoComponent` | `React.ReactNode` | `undefined` | Custom brand emblem node |
| `logoSize` | `number` | `undefined` | Logo badge size in px |
| `logoTheme` | `'light' \| 'dark' \| 'auto'` | `'auto'` | Logo contrast mode |
| `brandTitle` / `brandSubtitle` | `string` | `undefined` | Text shown next to logo |
| `brandUrl` | `string` | `'/'` | Link target when clicking brand |
| `navLinks` | `NavLinkItem[]` | `[]` | Top-level navigation links & dropdown `children` |
| `currentPath` | `string` | `undefined` | Highlights matching active route |
| `githubUrl` | `string` | `undefined` | Repository URL for header icon / fork ribbon |
| `showForkRibbon` | `boolean` | `false` | Displays corner fork ribbon |
| `forkRibbonUrl` / `forkRibbonText` / `forkRibbonPosition` | `string` / `'left' \| 'right'` | `'right'` | Ribbon link, label, and corner placement |
| `showNotificationBell` | `boolean` | `true` | Displays `NotificationBell` |
| `notificationFetchUrl` / `notificationStorageKey` | `string` | `'data/updates.json'` | Notification feed source & seen key |
| `showThemeToggle` | `boolean` | `true` | Displays `ThemeToggle` |
| `showCacheBuster` | `boolean` | `false` | Displays `CacheBuster` button |
| `quickAction` / `customControls` | `React.ReactNode` | `undefined` | Extra action button or control cluster |
| `containerMaxWidth` / `containerPadding` | `string \| number` | Token defaults | Inner container geometry |
| `onNavigate` | `(href: string) => void` | `undefined` | SPA router intercept callback |

### Example
```tsx
import React from 'react';
import { Header, Button, Logo } from 'eg-web-core';

export function TopNavbar({ navigate, path }: { navigate: (url: string) => void; path: string }) {
  return (
    <Header
      preset="custom"
      brandLogo={<Logo mainText="ACME" domainText=".dev" size={44} />}
      brandTitle="Acme Platform"
      brandSubtitle="Developer Suite"
      currentPath={path}
      onNavigate={navigate}
      showThemeToggle
      showNotificationBell
      showCacheBuster
      navLinks={[
        { label: 'Home', href: '/' },
        {
          label: 'Products',
          href: '/products',
          children: [
            { label: 'Analytics', href: '/products/analytics' },
            { label: 'DataGrid', href: '/products/datagrid' },
          ],
        },
        { label: 'Docs', href: '/docs', highlight: true },
        { label: 'GitHub', href: 'https://github.com/example/repo', external: true },
      ]}
      quickAction={
        <Button size="sm" variant="primary" onClick={() => navigate('/admin')}>
          Console
        </Button>
      }
    />
  );
}
```

---

## 2. `Footer`

Multi-column responsive footer with brand details, link sections, social icon bar, attribution link, and optional Back-to-Top button.

### `FooterProps` & Supporting Types
```ts
export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
  onClick?: () => void;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface SocialLinkItem {
  platform: 'github' | 'twitter' | 'x' | 'youtube' | 'linkedin' | 'discord' | 'telegram' | 'instagram' | 'facebook' | 'email' | 'website';
  url: string;
  label?: string;
}
```

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `preset` | `'generic' \| 'eg1' \| 'mchess' \| 'clamui' \| 'custom'` | `'generic'` | Footer preset defaults |
| `brandLogo` / `logoComponent` | `React.ReactNode` | `undefined` | Brand logo node |
| `brandTitle` / `brandSubtitle` / `aboutText` | `string` | `undefined` | Brand identity and description |
| `sections` | `FooterSection[]` | `undefined` | Columnar link groups |
| `socialLinks` | `SocialLinkItem[]` | `undefined` | Social platform icons |
| `copyrightText` | `string` | `undefined` | Bottom copyright string |
| `developedByText` / `developedByUrl` / `developedByPrefix` | `string` | `undefined` | Attribution link |
| `showBackToTop` | `boolean` | `true` | Shows Back-to-Top button |
| `onNavigate` | `(href: string) => void` | `undefined` | SPA route navigation callback |

### Example
```tsx
import React from 'react';
import { Footer } from 'eg-web-core';

export function AppFooter({ navigate }: { navigate: (href: string) => void }) {
  return (
    <Footer
      preset="custom"
      brandTitle="Acme Platform"
      brandSubtitle="Open Web Architecture"
      aboutText="Modular React primitives and telemetry dashboards."
      copyrightText="© 2026 Acme Platform."
      onNavigate={navigate}
      sections={[
        {
          title: 'Documentation',
          links: [
            { label: 'Getting Started', href: '/docs/getting-started' },
            { label: 'Charts Guide', href: '/docs/charts' },
          ],
        },
        {
          title: 'Resources',
          links: [
            { label: 'Privacy Policy', href: '/privacy' },
            { label: 'GitHub', href: 'https://github.com/example/repo', external: true },
          ],
        },
      ]}
      socialLinks={[
        { platform: 'github', url: 'https://github.com/example/repo', label: 'GitHub' },
        { platform: 'email', url: 'mailto:support@example.com', label: 'Email Support' },
      ]}
    />
  );
}
```

---

## 3. `ImageSlider`

Hero carousel banner utilizing `.crystal-theme-1..6` gradients with badges, subtitles, CTA buttons, and dot controls.

### `ImageSliderProps` & `SlideItem`
```ts
export interface SlideItem {
  id?: string;
  title: string;
  subtitle?: string;
  badge?: string;
  buttonLabel?: string;
  buttonHref?: string;
  crystalThemeIndex?: number;
}
```

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `slides` | `SlideItem[]` | Neutral default slides | Slide definitions |
| `intervalMs` | `number` | `6000` | Auto-advance interval in milliseconds |
| `autoPlay` | `boolean` | `true` | Enables automatic cycling |
| `onButtonClick` | `(slide: SlideItem) => void` | `undefined` | Action button handler |

### Example
```tsx
import React from 'react';
import { ImageSlider } from 'eg-web-core';

export function HeroBanner({ onExplore }: { onExplore: (href?: string) => void }) {
  return (
    <ImageSlider
      intervalMs={5000}
      slides={[
        {
          id: 'charts',
          badge: 'New Suite',
          title: 'Zero-Dependency SVG Charts',
          subtitle: 'Bar, Line, Pie, Histogram, ScatterPlot, and Sparkline powered by CSS tokens.',
          buttonLabel: 'Explore Charts',
          buttonHref: '#charts',
          crystalThemeIndex: 2,
        },
        {
          id: 'grid',
          badge: 'Admin Ready',
          title: 'Enterprise DataGrid',
          subtitle: 'Multi-sort, column filters, bulk actions, pinned columns, and CSV/JSON export.',
          buttonLabel: 'View DataGrid',
          buttonHref: '#datagrid',
          crystalThemeIndex: 4,
        },
      ]}
      onButtonClick={(slide) => onExplore(slide.buttonHref)}
    />
  );
}
```

---

## 4. `Container`, `Section`, & `PageHeader`

| Component | Props | Description |
| :--- | :--- | :--- |
| **`Container`** | `children`, `narrow?: boolean`, `wide?: boolean`, `fluid?: boolean`, `className`, `style` | Centered responsive layout container |
| **`Section`** | `children`, `id?: string`, `padded?: boolean` (`true`), `className`, `style` | Semantic `<section>` spacing wrapper |
| **`PageHeader`** | `title: ReactNode`, `subtitle?: ReactNode`, `badge?: ReactNode`, `className`, `style` | Standardized section/page title block |

### Example
```tsx
import React from 'react';
import { Container, Section, PageHeader } from 'eg-web-core';

export function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Container wide>
      <Section id="overview">
        <PageHeader
          badge="Reference"
          title="API Documentation"
          subtitle="Complete prop tables and examples."
        />
        {children}
      </Section>
    </Container>
  );
}
```

---

**Previous:** [← 01. Theming & Tokens](./01-theming-and-tokens.md) | **Next:** [03. UI Primitives & Iconography →](./03-ui-primitives-and-icons.md)
