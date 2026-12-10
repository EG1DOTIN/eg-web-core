# 05. Charts & Data Visualization Suite

Source files: [`src/components/charts/`](../../src/components/charts/index.ts)

All charts are **zero-dependency React 18 + SVG** components driven by `--eg-*` design tokens, `ResizeObserver` responsiveness, floating tooltips, interactive legends, and SVG / 2× Retina PNG export.

---

## 1. Shared Types & `BaseChartProps`

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` / `subtitle` | `string` | `undefined` | Card title and subtitle |
| `height` | `number` | `300` | SVG canvas height in pixels |
| `colors` | `string[]` | `DEFAULT_CHART_COLORS` | Custom color palette |
| `loading` | `boolean` | `false` | Renders spinner placeholder |
| `emptyMessage` | `string` | Chart-specific | Shown when data is empty |
| `showLegend` / `interactiveLegend` | `boolean` | `true` / `true` | Controls legend display and click/keyboard toggling |
| `exportable` / `exportFileName` | `boolean` / `string` | `false` / `'chart'` | Adds SVG & PNG export buttons |
| `headerAction` | `React.ReactNode` | `undefined` | Custom control in header right slot |
| `ariaLabel` | `string` | `title` | Accessible label on `<svg role="img">` |

---

## 2. Shared Chart Primitives (`ChartContainer`, `ChartTooltip`, `ChartLegend`)

### `ChartContainer`
Responsive wrapper providing `ResizeObserver` width measurement via a render-prop child.
- **Props:** `title?`, `subtitle?`, `height?` (`300`), `loading?`, `isEmpty?`, `emptyMessage?`, `exportable?`, `exportFileName?`, `headerAction?`, `legend?`, `svgRef?`, `children: (width: number) => ReactNode`.

```tsx
import React, { useRef } from 'react';
import { ChartContainer, ChartLegend } from 'eg-web-core';

export function CustomSvgPlot() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  return (
    <ChartContainer
      title="Custom SVG Plot"
      height={200}
      exportable
      svgRef={svgRef}
      legend={<ChartLegend items={[{ key: 's1', label: 'Series A', color: '#10b981' }]} interactive={false} />}
    >
      {(width) => (
        <svg ref={svgRef} width={width} height={200}>
          <rect x={20} y={40} width={Math.max(40, width - 40)} height={120} rx={8} fill="var(--eg-color-primary)" />
        </svg>
      )}
    </ChartContainer>
  );
}
```

### `ChartTooltip`
Edge-clamped floating tooltip (`tooltip: ChartTooltipState | null`, `containerWidth: number`).

### `ChartLegend`
Interactive legend pills (`items: ChartLegendItem[]`, `interactive?: boolean`, `onToggle?: (key: string) => void`).

---

## 3. `BarChart<T>`

Supports `layout?: 'vertical' | 'horizontal'`, `variant?: 'grouped' | 'stacked'`, `xKey`, `series`, `showGrid`, `showValues`, `barRadius`, `xAxisLabel`, `yAxisLabel`, `valueFormatter`, and `onBarClick`.

```tsx
import React from 'react';
import { BarChart } from 'eg-web-core';

export function MonthlyRequestsChart() {
  return (
    <BarChart
      title="Platform Requests"
      layout="vertical"
      variant="grouped"
      showValues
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
      onBarClick={(row, key, idx) => console.log('Bar clicked:', row, key, idx)}
    />
  );
}
```

---

## 4. `LineChart<T>`

Supports single/multi-series lines, `curve?: 'linear' | 'smooth'`, `showArea`, `showDots`, `strokeWidth`, `referenceLines`, `includeZero`, `valueFormatter`, and `onPointClick`.

```tsx
import React from 'react';
import { LineChart } from 'eg-web-core';

export function TrafficTrendChart() {
  return (
    <LineChart
      title="Weekly Visitors"
      curve="smooth"
      showArea
      referenceLines={[{ value: 5000, label: 'Target (5K)' }]}
      data={[
        { label: 'Mon', visits: 3800, unique: 2900 },
        { label: 'Tue', visits: 5200, unique: 3980 },
        { label: 'Wed', visits: 6150, unique: 4680 },
      ]}
      series={[
        { key: 'visits', label: 'Total Visits' },
        { key: 'unique', label: 'Unique Visitors', dashed: true },
      ]}
    />
  );
}
```

---

## 5. `PieChart` (Pie & Donut)

Supports `variant?: 'pie' | 'donut'`, `innerRadiusRatio`, `labelMode?: 'none' | 'percent' | 'value' | 'label'`, `centerValue`, `centerLabel`, `valueFormatter`, and `onSliceClick`.

```tsx
import React from 'react';
import { PieChart } from 'eg-web-core';

export function DeviceShareChart() {
  return (
    <PieChart
      title="Device Distribution"
      variant="donut"
      centerValue="28.4K"
      centerLabel="Total Visits"
      data={[
        { label: 'Desktop', value: 14200 },
        { label: 'Mobile', value: 10800 },
        { label: 'Tablet', value: 2300 },
      ]}
    />
  );
}
```

---

## 6. `Histogram`

Automatically bins raw `number[]` arrays (or uses explicit `bins` / `binWidth`) with `mode?: 'count' | 'percent'`, `showValues`, `showMean`, `showMedian`, and `onBinClick`.

```tsx
import React from 'react';
import { Histogram } from 'eg-web-core';

export function LatencyHistogram() {
  return (
    <Histogram
      title="API Latency Distribution (ms)"
      bins={8}
      mode="count"
      showMean
      showMedian
      xAxisLabel="Latency (ms)"
      yAxisLabel="Requests"
      data={[14, 18, 21, 24, 29, 32, 35, 41, 47, 56, 68, 79]}
    />
  );
}
```

---

## 7. `ScatterPlot`

Plots numeric `(x, y)` observations (`ScatterPoint[]`) with optional `group`, `z` bubble radii (`minBubbleRadius`, `maxBubbleRadius`), `showTrendline` (OLS regression + $R^2$), `xFormatter`, `yFormatter`, `zFormatter`, and `onPointClick`.

```tsx
import React from 'react';
import { ScatterPlot } from 'eg-web-core';

export function EngagementScatter() {
  return (
    <ScatterPlot
      title="Duration vs. Pages Viewed"
      showTrendline
      xAxisLabel="Minutes"
      yAxisLabel="Pages"
      data={[
        { x: 1.2, y: 2, z: 14, group: 'Desktop', label: 'Bounce' },
        { x: 5.8, y: 9, z: 48, group: 'Desktop', label: 'Tutorial' },
        { x: 2.9, y: 3, z: 22, group: 'Mobile', label: 'Article' },
      ]}
    />
  );
}
```

---

## 8. `Sparkline`

Axis-free inline micro-chart (`variant?: 'line' | 'area' | 'bar'`, `width`, `height`, `color`, `strokeWidth`, `curve`, `showLastDot`, `showMinMaxDots`).

```tsx
import React from 'react';
import { Sparkline } from 'eg-web-core';

export function InlineTrend() {
  return <Sparkline data={[12, 18, 15, 24, 29, 36]} variant="area" width={120} height={32} showMinMaxDots />;
}
```

---

## 9. `chartUtils.ts` Complete Function & Hook API

Source: [`src/components/charts/chartUtils.ts`](../../src/components/charts/chartUtils.ts)

### `DEFAULT_CHART_COLORS` & `getSeriesColor(index, explicitColor?, customPalette?)`
- **`DEFAULT_CHART_COLORS: string[]`**: Default theme-token palette.
- **`getSeriesColor(index: number, explicitColor?: string, customPalette?: string[]): string`**: Returns `explicitColor` if set, otherwise cycles through `customPalette` or `DEFAULT_CHART_COLORS`.

### `computeNiceScale(rawMin, rawMax, maxTicks?, includeZero?)`
- **Parameters:** `rawMin: number`, `rawMax: number`, `maxTicks = 5`, `includeZero = true`.
- **Returns:** `NiceScaleResult` (`{ min: number; max: number; step: number; ticks: number[] }`).
```ts
import { computeNiceScale } from 'eg-web-core';
const scale = computeNiceScale(3, 94, 5, true); // { min: 0, max: 100, step: 25, ticks: [0, 25, 50, 75, 100] }
```

### `formatCompactNumber(value: number): string`
Formats numbers for axis ticks and labels (`12500 -> "12.5K"`, `2500000 -> "2.5M"`, `1000000000 -> "1B"`).

### `buildLinePath(points, smooth?)`
- **Parameters:** `points: Array<{ x: number; y: number }>`, `smooth = true`.
- **Returns:** SVG path `d` string (linear `M...L...` or Catmull-Rom cubic bezier `C...`).

### `polarToCartesian(cx, cy, radius, angleInDegrees)` & `describeArcSector(cx, cy, outerRadius, innerRadius, startAngle, endAngle)`
- `polarToCartesian`: Converts clockwise angle from 12 o'clock into `{ x: number; y: number }`.
- `describeArcSector`: Generates SVG sector path `d` for Pie/Donut slices (automatically handles full `360°` single slices).

### `computeHistogramBins(rawValues, binCount?, binWidth?, formatEdge?)`
- **Parameters:** `rawValues: number[]`, `binCount?: number`, `binWidth?: number`, `formatEdge = formatCompactNumber`.
- **Returns:** `HistogramSummary` (`{ bins: HistogramBin[], min: number, max: number, mean: number, median: number }`).
```ts
import { computeHistogramBins } from 'eg-web-core';
const summary = computeHistogramBins([10, 15, 22, 28, 35, 42], 4);
console.log(summary.mean, summary.median, summary.bins);
```

### `computeLinearRegression(points)`
- **Parameters:** `points: Array<{ x: number; y: number }>`.
- **Returns:** `{ slope: number; intercept: number; r2: number } | null`.

### `exportSvgChart(svgElement, format, fileName?)`
- **Parameters:** `svgElement: SVGSVGElement | null`, `format: 'svg' | 'png'`, `fileName = 'chart'`.
- Resolves active CSS custom properties (`var(--eg-*)`) into concrete colors and downloads `.svg` or 2× Retina `.png`.

### `useContainerWidth(ref, fallbackWidth?)`
- **Parameters:** `ref: React.RefObject<HTMLElement | null>`, `fallbackWidth = 600`.
- **Returns:** `number` — Live container width tracked via `ResizeObserver` (with `window.resize` fallback and `useEffect` cleanup).

---

**Previous:** [← 04. Content & Domain Modules](./04-content-and-domain-modules.md) | **Next:** [06. Admin Suite & Enhanced DataGrid →](./06-admin-suite-and-datagrid.md)
