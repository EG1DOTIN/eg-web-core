# Charts & Data Visualization Suite

The **EG-Web-Core Charts Suite** provides zero-dependency, responsive, theme-aware React 18+ SVG charts driven by the centralized `--eg-*` design tokens in [`tokens.css`](../src/tokens/tokens.css).

> **Complete Reference:** See [05. Charts & Data Visualization](./complete-guide/05-charts-and-visualization.md) for full `chartUtils` function signatures and TypeScript contracts, and [CHARTS_AND_DATAGRID_PLAN.md](./progress/CHARTS_AND_DATAGRID_PLAN.md) for the implementation record.

---

## 🔗 Source Files

| Component / Module | File Path | Focus |
| :--- | :--- | :--- |
| **Chart Types** | [`../src/components/charts/types.ts`](../src/components/charts/types.ts) | Shared props, series definitions, tooltip/legend contracts |
| **Scale & Export Utilities** | [`../src/components/charts/chartUtils.ts`](../src/components/charts/chartUtils.ts) | Nice-tick scales, histogram binning, OLS regression, SVG/PNG export |
| **Chart Primitives** | [`../src/components/charts/ChartContainer.tsx`](../src/components/charts/ChartContainer.tsx) | Responsive `ResizeObserver` card shell, loading/empty states, export actions |
| **Interactive Legend & Tooltip** | [`../src/components/charts/ChartLegend.tsx`](../src/components/charts/ChartLegend.tsx), [`../src/components/charts/ChartTooltip.tsx`](../src/components/charts/ChartTooltip.tsx) | Series visibility toggles & edge-clamped hover tooltips |
| **BarChart** | [`../src/components/charts/BarChart.tsx`](../src/components/charts/BarChart.tsx) | Vertical/horizontal, grouped & stacked bar charts |
| **LineChart** | [`../src/components/charts/LineChart.tsx`](../src/components/charts/LineChart.tsx) | Multi-series curves, area fills, threshold reference lines |
| **PieChart** | [`../src/components/charts/PieChart.tsx`](../src/components/charts/PieChart.tsx) | Pie & Donut charts with center KPI slot |
| **Histogram** | [`../src/components/charts/Histogram.tsx`](../src/components/charts/Histogram.tsx) | Auto/fixed binning, count/percent modes, mean & median markers |
| **ScatterPlot** | [`../src/components/charts/ScatterPlot.tsx`](../src/components/charts/ScatterPlot.tsx) | Numeric X/Y plots, grouped series, bubble weights, OLS trendline |
| **Sparkline** | [`../src/components/charts/Sparkline.tsx`](../src/components/charts/Sparkline.tsx) | Compact inline line, area, and bar micro-charts |

---

## 🏗️ Component Architecture

```mermaid
flowchart TD
    Tokens["Design Tokens (tokens.css)"] --> Container["ChartContainer (ResizeObserver + Export)"]
    Container --> Bar["BarChart"]
    Container --> Line["LineChart"]
    Container --> Pie["PieChart / Donut"]
    Container --> Hist["Histogram"]
    Container --> Scatter["ScatterPlot"]
    Spark["Sparkline (Inline Micro-Chart)"] --> StatCard["StatCard / DataGrid Cells"]
```

---

## 📊 Component Examples

### 1. `BarChart`
Supports `layout="vertical" | "horizontal"` and `variant="grouped" | "stacked"`, interactive legend toggling, and optional value labels.

```tsx
import { BarChart } from 'eg-web-core';

<BarChart
  title="Monthly Platform Requests"
  layout="vertical"
  variant="grouped"
  exportable
  data={[
    { label: 'Oct', web: 6100, mobile: 4400 },
    { label: 'Nov', web: 5900, mobile: 4700 },
    { label: 'Dec', web: 6800, mobile: 5200 },
  ]}
  series={[
    { key: 'web', label: 'Web App' },
    { key: 'mobile', label: 'Mobile' },
  ]}
/>
```

### 2. `LineChart`
Supports smooth or linear curves, gradient `showArea` fills, dashed strokes, crosshair tooltips, and horizontal `referenceLines`.

```tsx
import { LineChart } from 'eg-web-core';

<LineChart
  title="Weekly Active Sessions"
  curve="smooth"
  showArea
  referenceLines={[{ value: 5000, label: 'Target (5K)' }]}
  data={[
    { label: 'Mon', visits: 3800, unique: 2900 },
    { label: 'Tue', visits: 5200, unique: 3980 },
  ]}
  series={[
    { key: 'visits', label: 'Total Visits' },
    { key: 'unique', label: 'Unique Visitors', dashed: true },
  ]}
/>
```

### 3. `PieChart` (Pie & Donut)
Supports solid `pie` or `donut` mode with center KPI metrics and interactive slice filtering.

```tsx
import { PieChart } from 'eg-web-core';

<PieChart
  title="Traffic by Device"
  variant="donut"
  centerValue="28.4K"
  centerLabel="Total Visits"
  data={[
    { label: 'Desktop', value: 14200 },
    { label: 'Mobile', value: 10800 },
    { label: 'Tablet', value: 2300 },
  ]}
/>
```

### 4. `Histogram`
Automatically bins raw numeric samples (or uses explicit `bins` / `binWidth`) with optional `showMean` and `showMedian` reference markers.

```tsx
import { Histogram } from 'eg-web-core';

<Histogram
  title="API Response Latency (ms)"
  bins={8}
  showMean
  showMedian
  xAxisLabel="Latency (ms)"
  yAxisLabel="Requests"
  data={[14, 18, 21, 24, 29, 32, 35, 41, 47, 56, 68, 79]}
/>
```

### 5. `ScatterPlot`
Plots numeric `(x, y)` observations with optional `group` colors, `z` bubble radii, and `showTrendline` (Ordinary Least Squares regression with $R^2$ readout).

```tsx
import { ScatterPlot } from 'eg-web-core';

<ScatterPlot
  title="Session Duration vs. Pages Viewed"
  showTrendline
  xAxisLabel="Duration (min)"
  yAxisLabel="Pages"
  data={[
    { x: 1.2, y: 2, z: 14, group: 'Desktop', label: 'Bounce' },
    { x: 5.8, y: 9, z: 48, group: 'Desktop', label: 'Tutorial' },
    { x: 2.9, y: 3, z: 22, group: 'Mobile', label: 'Article' },
  ]}
/>
```

### 6. `Sparkline`
Compact axis-free micro-chart (`variant="line" | "area" | "bar"`) designed for `StatCard` and `DataGrid` cells.

```tsx
import { Sparkline, StatCard } from 'eg-web-core';

<StatCard
  title="Throughput"
  value="9,420 req/m"
  sparkline={
    <Sparkline
      data={[42, 48, 45, 53, 61, 67, 74, 88, 94]}
      variant="area"
      width="100%"
      height={36}
      showMinMaxDots
    />
  }
/>
```

---

## 🎨 Theming & Export Behavior

- **Automatic Theme Sync:** All charts inherit `--eg-bg-surface`, `--eg-border-default`, `--eg-text-primary`, `--eg-text-muted`, and semantic accent tokens (`--eg-color-primary`, `--eg-color-sky`, `--eg-color-amber`, `--eg-color-indigo`, `--eg-color-crimson`) defined in [`theming-and-tokens.md`](./theming-and-tokens.md).
- **SVG & PNG Export:** Passing `exportable` on any `ChartContainer`-backed chart adds **SVG** and **PNG** download buttons that resolve active CSS variables into standalone vector/raster exports.
