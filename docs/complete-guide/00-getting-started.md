# 00. Getting Started & Architecture

This chapter walks through installing `eg-web-core`, understanding its layered architecture, importing styles, and bootstrapping your first application.

---

## 1. Architecture Overview

`eg-web-core` is structured into five decoupled layers exported from a single root barrel ([`src/index.ts`](../../src/index.ts)):

```mermaid
flowchart TD
    Tokens["1. Tokens & Contexts (tokens.css, ThemeContext, FirebaseContext)"] --> Services["2. Services & Hooks (DataCache, visitorTracker, sanitizer, adminAuth)"]
    Tokens --> Primitives["3. UI Primitives & Layout (Header, Footer, Button, Modal, Icons)"]
    Tokens --> Charts["4. Charts Suite (Bar, Line, Pie, Histogram, Scatter, Sparkline)"]
    Services --> Domain["5. Domain Modules (MarkdownViewer, DocsViewer, BlogList, ProductGrid, ContactForm)"]
    Primitives --> Domain
    Services --> Admin["6. Admin Suite & DataGrid (AdminAuthGuard, DataGrid, AdminAnalyticsView)"]
    Charts --> Admin
```

### Design Principles
1. **Website-Agnostic with Neutral Defaults:** Never hardcodes site-specific branding, emails, or routes. Consumer apps configure branding and collections via props or service registration methods.
2. **Minimal Runtime Dependencies:** `marked` is the sole runtime dependency in [`package.json`](../../package.json); `react` (`>=18.0.0`) and `react-dom` (`>=18.0.0`) are peer dependencies.
3. **Dual-Target Output:** Builds both a distributable npm library (`dist/index.js`, `dist/index.cjs`, `dist/index.d.ts`, `dist/style.css`) and a static interactive documentation portal (`dist-site/`).

---

## 2. Step-by-Step Setup

### Step 1: Install the Package
In your React 18 + TypeScript + Vite project:
```bash
# Local sibling package
npm install ../eg-web-core

# Or from npm registry
npm install eg-web-core
```

### Step 2: Import Stylesheet Once
Import the compiled design tokens and component CSS at your root entry point (`src/main.tsx`):
```tsx
import 'eg-web-core/style.css';
```

### Step 3: Prevent Theme Flash (FOUC) in `index.html`
Optional but recommended for instant dark/light theme painting before React mounts:
```ts
import { getFoucPreventScript } from 'eg-web-core';

// Outputs an inline <script> string reading localStorage('eg_theme')
const inlineScript = getFoucPreventScript('eg_theme', 'light-gray');
```

### Step 4: Bootstrap Application Shell
```tsx
import React from 'react';
import {
  ThemeProvider,
  FirebaseProvider,
  Header,
  Footer,
  Container,
  Section,
  PageHeader,
  Button,
  ConsentBanner,
  SmartScrollButton,
  useVisitorTracker,
} from 'eg-web-core';
import 'eg-web-core/style.css';

function HomeView() {
  useVisitorTracker({
    appName: 'my-portal',
    firestoreCollection: 'visitor_analytics',
  });

  return (
    <Container wide>
      <Section>
        <PageHeader
          badge="v1.0"
          title="Welcome to My Portal"
          subtitle="Built with EG-Web-Core components and design tokens."
        />
        <Button variant="primary" size="lg" onClick={() => alert('Ready!')}>
          Get Started
        </Button>
      </Section>
    </Container>
  );
}

export function App() {
  return (
    <ThemeProvider defaultTheme="light-gray" storageKey="my_app_theme">
      <FirebaseProvider
        appName="my-portal"
        config={{
          apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
          authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
          projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
        }}
      >
        <Header
          preset="generic"
          brandTitle="My Portal"
          brandSubtitle="Documentation & Apps"
          navLinks={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
        <main>
          <HomeView />
        </main>
        <Footer
          preset="generic"
          brandTitle="My Portal"
          aboutText="Powered by EG-Web-Core reusable React primitives."
          copyrightText="© 2026 My Portal."
        />
        <ConsentBanner privacyPolicyUrl="/privacy" />
        <SmartScrollButton />
      </FirebaseProvider>
    </ThemeProvider>
  );
}
```

---

## 3. Package Export Map

All public symbols are imported directly from `'eg-web-core'`:

| Export Group | Barrel Source | Key Exports |
| :--- | :--- | :--- |
| **Theme & Firebase** | [`src/theme/index.ts`](../../src/theme/index.ts) | `ThemeProvider`, `useTheme`, `THEMES`, `getFoucPreventScript`, `FirebaseProvider`, `useFirebase`, `DEFAULT_FIREBASE_COLLECTIONS` |
| **Layout** | [`src/components/index.ts`](../../src/components/index.ts) | `Header`, `Footer`, `ImageSlider`, `Container`, `Section`, `PageHeader` |
| **UI Primitives & Icons** | [`src/components/index.ts`](../../src/components/index.ts) | `Button`, `Badge`, `Modal`, `ShareModal`, `ThemeToggle`, `NotificationBell`, `CacheBuster`, `TotemTicker`, `ConsentBanner`, `ConsentControl`, `Logo`, `SmartScrollButton`, `SocialIcons`, `Icon` |
| **Content & Domain** | [`src/components/index.ts`](../../src/components/index.ts) | `MarkdownViewer` (`MdViewer`), `DocsViewer`, `BlogList`, `BlogCard`, `BlogPostView`, `BlogSidebar`, `ProductGrid`, `ProductCard`, `ProductDetail`, `UpdatesTimeline`, `ContactForm` |
| **Charts** | [`src/components/charts/index.ts`](../../src/components/charts/index.ts) | `BarChart`, `LineChart`, `PieChart`, `Histogram`, `ScatterPlot`, `Sparkline`, `ChartContainer`, `ChartTooltip`, `ChartLegend`, `chartUtils` |
| **Admin & DataGrid** | [`src/components/admin/index.ts`](../../src/components/admin/index.ts) | `AdminAuthGuard`, `AdminLoginForm`, `AdminLayout`, `StatCard`, `DataGrid`, `AdminAnalyticsView`, `AdminMessagesView`, `AdminBlogEditor` |
| **Hooks** | [`src/hooks/index.ts`](../../src/hooks/index.ts) | `useProducts`, `useBlogs`, `useNews`, `usePageContent`, `useVisitorTracker`, `useNotifications`, `useUpdates`, `useAdminAuth`, `useFirebase` |
| **Services** | [`src/services/index.ts`](../../src/services/index.ts) | `DataCache`, `DataCacheService`, `visitorTracker`, `adminAuthService`, `sanitizer`, `contactService`, `updatesService`, `firebase`, `markdownEnhancer` |

---

**Next Chapter:** [01. Theming, Tokens & Firebase Context →](./01-theming-and-tokens.md)
