# Release Notes — `eg-web-core` v1.2.0

> **Release Date:** 2026-12-10  
> **Version:** `1.2.0` (upgraded from `1.1.0`)

---

## ✨ What's New

### 1. Zero-Dependency SVG Charts & Data Visualization Suite
Added a theme-aware, responsive React 18 + SVG charting suite under [`src/components/charts/`](../../src/components/charts/index.ts):
- **`BarChart`:** Vertical & horizontal layouts, grouped & stacked multi-series modes, value labels, interactive legend toggling, and `onBarClick`.
- **`LineChart`:** Single & multi-series lines, smooth Catmull-Rom or linear curves, gradient area fills, dashed strokes, threshold `referenceLines`, and crosshair hover tooltips.
- **`PieChart`:** Pie and Donut modes with center KPI slot (`centerValue`, `centerLabel`), slice labels (`percent`, `value`, `label`, `none`), and interactive slice/legend filtering.
- **`Histogram`:** Automatic Sturges or fixed-count/width binning, count/percent modes, and optional Mean & Median markers.
- **`ScatterPlot`:** Numeric X/Y nice scales, grouped series coloring, optional `z` bubble sizing, and Ordinary Least Squares regression trendline ($R^2$).
- **`Sparkline`:** Compact inline micro-chart (`line`, `area`, `bar`) for embedding inside `StatCard` and `DataGrid` cells.
- **Shared Primitives & Utilities:** `ChartContainer` (`ResizeObserver` responsive sizing + SVG / 2× Retina PNG export), `ChartTooltip`, `ChartLegend`, and math/scale utilities in [`chartUtils.ts`](../../src/components/charts/chartUtils.ts).

### 2. Enhanced `DataGrid<T>` & `dataGridUtils`
Upgraded [`DataGrid.tsx`](../../src/components/admin/DataGrid.tsx) and [`DataGrid.css`](../../src/components/admin/DataGrid.css) with 100% backward compatibility:
- **Theme Token & A11y Modernization:** Aligned styling with canonical `--eg-*` CSS custom properties in [`tokens.css`](../../src/tokens/tokens.css), added `aria-sort`, keyboard sort buttons, `:focus-visible` outlines, and touch-friendly 44×44px controls.
- **Row Selection & Bulk Actions:** `selectable`, controlled/uncontrolled `selectedKeys`, `isRowSelectable`, and `bulkActionsSlot`.
- **Per-Column Filtering & Multi-Sort:** `filterable` columns (`text`, `select`, `number-range`, `date-range`), active filter chips, "Clear all", and Shift+Click `multiSort` priority badges.
- **Columns, Pinning, Layout & Expansion:** `columnVisibilityToggle` popover, `pinned: 'left' | 'right'`, `stickyHeader`, `maxHeight`, `density` switcher (`compact` / `comfortable` / `spacious`), optional `storageKey` persistence, `copyable` cells, and `renderExpandedRow`.
- **Server-Side Mode, Export & Mobile Layout:** `manualPagination`, `manualSorting`, `manualFiltering`, CSV + JSON export (`exportFormats`), and responsive `mobileCardView`.

### 3. Admin & Showcase Integrations
- **`StatCard`:** Added optional `sparkline` slot in [`StatCard.tsx`](../../src/components/admin/StatCard.tsx).
- **`AdminAnalyticsView`:** Added collapsible `showCharts` telemetry charts (`LineChart`, `BarChart`, `PieChart`, and `Sparkline`) derived from active bucket logs with zero extra database reads.
- **Interactive Playground & Sample App:** Added Charts Showcase, Enhanced DataGrid demo, and **Store Telemetry & Sales Insights** mock graphs inside the **Acme Demo Store** sample app in [`src/dev/main.tsx`](../../src/dev/main.tsx).

### 4. Complete Documentation Handbook & Tooling
- Created the 11-chapter handbook in [`docs/complete-guide/`](../complete-guide/README.md) documenting every component, hook, class, method, and utility with full TypeScript signatures and examples.
- Added [`sync_docs_data.py`](../../automation-scripts/sync_docs_data.py) and updated [`audit_doc_links.py`](../../automation-scripts/audits/audit_doc_links.py) to recursively validate nested guides and sync [`src/dev/docsData.ts`](../../src/dev/docsData.ts) for the online `DocsViewer`.
- Updated [`README.md`](../../README.md) with version, license, and tech-stack badges, refreshed [`docs/README.md`](../README.md) and [`DEVELOPER_GUIDE.md`](../DEVELOPER_GUIDE.md), and bumped [`package.json`](../../package.json) to `1.2.0`.

---

## ✅ Verification
- `python3 automation-scripts/sync_docs_data.py` (`14` articles synced)
- `python3 automation-scripts/run_all_checks.py` (Exports, Doc Links, Design Tokens, Security Rules, TypeScript & Vite bundle)
- `npm run build` & `npm run build:site`
