# EG-Web-Core — Complete Library Documentation Handbook

Welcome to the official, step-by-step **Complete Reference Handbook** for **`eg-web-core`** — the shared React 18 + TypeScript component library, design token engine, charts suite, administrative console, and client services framework.

Every exported component, React hook, class, method, TypeScript interface, and utility helper is documented with full signatures, parameter tables, return types, and copy-pasteable production code snippets.

---

## 📚 Chapter Index

| Step | Guide | Topics Covered |
| :--- | :--- | :--- |
| **00** | **[Getting Started & Architecture](./00-getting-started.md)** | Installation, peer dependencies, CSS imports, full app shell tutorial, and package export map |
| **01** | **[Theming, Tokens & Firebase Context](./01-theming-and-tokens.md)** | `ThemeProvider`, `useTheme`, `getFoucPreventScript`, `FirebaseProvider`, `useFirebase`, all 6 themes, and `--eg-*` CSS variables |
| **02** | **[Layout & Navigation Components](./02-layout-and-navigation.md)** | `Header`, `Footer`, `ImageSlider`, `Container`, `Section`, and `PageHeader` |
| **03** | **[UI Primitives & Iconography](./03-ui-primitives-and-icons.md)** | `Button`, `Badge`, `Modal`, `ShareModal`, `ThemeToggle`, `NotificationBell`, `CacheBuster`, `TotemTicker`, `ConsentBanner`, `ConsentControl`, `Logo`, `SmartScrollButton`, `SocialIcons`, `Icons` |
| **04** | **[Content & Domain Modules](./04-content-and-domain-modules.md)** | `MarkdownViewer` (`MdViewer`), `normalizeMarkdown`, `DocsViewer`, `BlogList`, `BlogCard`, `BlogPostView`, `BlogSidebar`, `ProductGrid`, `ProductDetail`, `UpdatesTimeline`, `ContactForm` |
| **05** | **[Charts & Data Visualization](./05-charts-and-visualization.md)** | `ChartContainer`, `ChartTooltip`, `ChartLegend`, `BarChart`, `LineChart`, `PieChart`, `Histogram`, `ScatterPlot`, `Sparkline`, and every `chartUtils` function |
| **06** | **[Admin Suite & Enhanced DataGrid](./06-admin-suite-and-datagrid.md)** | 3-tier 2FA security, `AdminLoginForm`, `AdminAuthGuard`, `AdminLayout`, `StatCard`, `AdminAnalyticsView`, `AdminMessagesView`, `AdminBlogEditor`, `DataGrid<T>`, and every `dataGridUtils` function |
| **07** | **[React Hooks API Reference](./07-hooks-api.md)** | `useProducts`, `useBlogs`, `useNews`, `usePageContent`, `useVisitorTracker`, `useNotifications`, `useUpdates`, `useAdminAuth`, `useTheme`, `useFirebase`, `useContainerWidth` |
| **08** | **[Services: DataCache, Sanitizer, AdminAuth & Telemetry](./08-services-datacache-and-security.md)** | Every method of `DataCacheService` / `DataCache`, `sanitizer.ts`, `adminAuthService.ts`, and `visitorTracker.ts` |
| **09** | **[Services: Contact, Updates, Firebase & Markdown](./09-services-contact-updates-firebase-markdown.md)** | Every function of `contactService.ts`, `updatesService.ts`, `firebase.ts`, and `markdownEnhancer.ts` |
| **10** | **[Build, Audits & Deployment](./10-build-testing-and-deployment.md)** | `npm run build`, `npm run build:site`, `sync_docs_data.py`, `run_all_checks.py`, consumer integration, and troubleshooting |

---

## 🔗 Quick Links
- [Package Root README](../../README.md)
- [Docs Directory Index](../README.md)
- [Root Entrypoint (`src/index.ts`)](../../src/index.ts)
