# EG-Web-Core Library — Developer Documentation & Guide

[![Version](https://img.shields.io/badge/version-v1.3.0-10b981?style=flat-square)](../package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-2563eb?style=flat-square)](../LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](../tsconfig.json)
[![React](https://img.shields.io/badge/React-18%2B-087ea4?style=flat-square&logo=react&logoColor=white)](../package.json)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white)](../vite.config.ts)
[![CSS Tokens](https://img.shields.io/badge/Styling-CSS%20Tokens-1572B6?style=flat-square&logo=css3&logoColor=white)](../src/tokens/tokens.css)
[![Live Showcase](https://img.shields.io/badge/Showcase-web--core.eg1.in-059669?style=flat-square)](https://web-core.eg1.in/)

The **EG-Web-Core Library** (`eg-web-core`) provides shared UI components, design tokens, hooks, and client services across the EG1 web ecosystem ([`eg1.in`](https://github.com/EG1DOTIN/eg1.in), [`mchess.eg1.in`](https://github.com/EG1DOTIN/mchess.eg1.in), and [`av.eg1.in`](https://github.com/EG1DOTIN/av.eg1.in)) as reusable, type-safe React 18+ components.

---

## 🏗️ Architecture & Component Flow

```mermaid
graph TD
    subgraph CoreLayer["1. Tokens and Theming Engine"]
        Tokens["CSS Variables (tokens.css)"]
        ThemeCtx["ThemeContext and Provider (ThemeContext.tsx)"]
        Tokens --> ThemeCtx
    end

    subgraph ServiceLayer["2. Core Services and Hooks"]
        DataCache["DataCache Service (Zero Firestore Reads and GitHub Sync)"]
        VisitorTracker["Visitor Tracker Service (50-record Batched Bucket Pattern)"]
        AdminAuthSvc["Admin Auth Service (3-Tier 2FA and Lockout Defense)"]
        NotifyHook["useNotifications Hook (Unread Tracking and Persistence)"]
        Firebase["Firebase Context and SDK Helpers"]
    end

    subgraph UILayer["3. Reusable UI Primitives and Layout"]
        HeaderComp["Header and Navbar (Site-agnostic with presets)"]
        FooterComp["Footer (Dynamic About Loader and Links)"]
        SliderComp["ImageSlider (Crystal Themes)"]
        Controls["ThemeToggle / NotificationBell / CacheBuster / Modal / TotemTicker"]
    end

    subgraph DomainLayer["4. Domain Modules"]
        Blog["Blog Engine (BlogList, BlogPostView, MarkdownViewer)"]
        Docs["Docs Viewer (Sidebar and Search)"]
        Catalog["ProductGrid, ProductDetail, UpdatesTimeline, ContactForm"]
    end

    subgraph ChartsLayer["5. Charts & Data Visualization"]
        Charts["BarChart, LineChart, PieChart, Histogram, ScatterPlot, Sparkline"]
    end

    subgraph AdminLayer["6. Admin Suite and Security"]
        AdminAuthGuard["AdminAuthGuard and AdminLoginForm (2FA Security)"]
        AdminComponents["DataGrid (Multi-Sort, Filters, Bulk Actions, Export) and StatCard"]
        AdminViews["AdminLayout, AdminAnalyticsView, AdminMessagesView, AdminBlogEditor"]
    end

    CoreLayer --> ServiceLayer
    ServiceLayer --> UILayer
    UILayer --> DomainLayer
    UILayer --> ChartsLayer
    UILayer --> AdminLayer
    ChartsLayer --> AdminLayer
```

---

## 📦 Documentation Directory

| Document | Focus & Scope | Key Modules / Components Covered |
| :--- | :--- | :--- |
| **[Complete Documentation Handbook](./complete-guide/README.md)** | **Primary Source of Truth:** 11-chapter reference covering every class, method, component, hook, service, chart & DataGrid prop | [`./complete-guide/`](./complete-guide/README.md) |
| **[Release Notes (v1.3.0)](./progress/release-notes-v1.3.0.md)** | Security hardening, bug fixes, bundle optimizations, unit tests & new UI primitives | [`release-notes-v1.3.0.md`](./progress/release-notes-v1.3.0.md) |
| **[Developer & Release Quick Guide](./DEVELOPER_GUIDE.md)** | Contributor workflows, SemVer release procedures & verification commands | [`DEVELOPER_GUIDE.md`](./DEVELOPER_GUIDE.md), [`run_all_checks.py`](../automation-scripts/run_all_checks.py) |
| **[Admin Suite (Topic Overview)](./admin-suite.md)** | Hardened 2FA, lockout defense, DataGrid, analytics, inquiries & blog editor | [`admin-suite.md`](./admin-suite.md) |
| **[Charts & Data Visualization (Topic Overview)](./charts.md)** | Zero-dependency responsive SVG charts & inline sparklines | [`charts.md`](./charts.md) |
| **[Theming & Design Tokens (Topic Overview)](./theming-and-tokens.md)** | Unified design system & themes | [`theming-and-tokens.md`](./theming-and-tokens.md) |
| **[Core Hooks & Services (Topic Overview)](./hooks-and-services.md)** | Data caching, telemetry, notifications, 2FA admin auth | [`hooks-and-services.md`](./hooks-and-services.md) |
| **[Layout Components (Topic Overview)](./layout-components.md)** | Navigation, headers, footers, containers | [`layout-components.md`](./layout-components.md) |
| **[UI Primitives (Topic Overview)](./ui-primitives.md)** | Buttons, badges, dialog modals, smart scroll button, consent controls, procedural SVG icons | [`ui-primitives.md`](./ui-primitives.md) |
| **[Domain Feature Modules (Topic Overview)](./domain-modules.md)** | Blog engine, Markdown viewer, math CAPTCHA contact form, product showcase & docs viewer | [`domain-modules.md`](./domain-modules.md) |

---

## ⚡ Quickstart & Installation

### 1. Installation in Consumer Projects
In any sibling consumer project (such as `eg1.in`):
```bash
npm install ../eg-web-core
```

### 2. Import Styles
Import the compiled CSS variables and animations at your root entry point (e.g. `main.tsx` or `_app.tsx`):
```tsx
import 'eg-web-core/style.css';
```

### 3. Basic Application Shell Example
```tsx
import React from 'react';
import {
  ThemeProvider,
  Header,
  Footer,
  Container,
  ImageSlider,
  ConsentBanner,
} from 'eg-web-core';

export function App() {
  return (
    <ThemeProvider defaultTheme="light-gray">
      {/* Universal header supporting 'eg1', 'mchess', or 'clamui' */}
      <Header preset="eg1" />

      <main>
        <Container>
          <ImageSlider />
          {/* Your page content */}
        </Container>
      </main>

      <Footer preset="eg1" />
      <ConsentBanner />
    </ThemeProvider>
  );
}
```

---

## 🛠️ Build & Verification Commands

```bash
# Inside eg-web-core/
npm install          # Install dependencies
npm run build        # Build library bundle (ESM, CJS, Types, CSS)
npm test             # Run Node built-in unit tests (tests/*.test.mjs)
npm run build:site   # Build showcase & docs portal (dist-site/)
npm run dev          # Launch interactive playground at http://localhost:5173
```

---

## 🌐 Consumer Web Portals & Documentation Hubs

The following modernized portals consume `eg-web-core`:

| Consumer Portal | Documentation Hub | Core Features Consumed |
| :--- | :--- | :--- |
| **EG1 Portal** | [Documentation](https://github.com/EG1DOTIN/eg1.in#readme) | `Header` (eg1), `Footer` (eg1), `MarkdownViewer` (47 blogs), `AdminSuite` (2FA), `DataCache`, `ImageSlider` |
| **Marwadi Chess** | [Documentation](https://github.com/EG1DOTIN/mchess.eg1.in#readme) | `Header` (mchess), `Footer` (mchess), `ThemeProvider` (dark), `AdminSuite` (2FA), `VisitorTracker` |
| **pyEGClamUI** | [Documentation](https://github.com/EG1DOTIN/av.eg1.in#readme) | `Header` (av), `Footer` (av), `DocsViewer` (17 guides), `MarkdownViewer`, `VisitorTracker` |

