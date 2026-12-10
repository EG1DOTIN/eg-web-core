import { default as React } from 'react';
/**
 * Series definition for multi-series Cartesian charts (BarChart, LineChart).
 *
 * @example
 * ```ts
 * const series: ChartSeries[] = [
 *   { key: 'desktop', label: 'Desktop', color: '#10b981' },
 *   { key: 'mobile', label: 'Mobile', color: '#38bdf8' },
 * ];
 * ```
 */
export interface ChartSeries {
    /** Property key in each data record containing the numeric value */
    key: string;
    /** Human-readable label shown in legend and tooltips */
    label: string;
    /** Optional custom CSS color or var(--eg-*) token */
    color?: string;
    /** Optional dashed stroke style (applicable to LineChart) */
    dashed?: boolean;
}
/**
 * Simple single-series datum for quick BarChart or LineChart usage.
 */
export interface SimpleChartDatum {
    /** Category or X-axis label */
    label: string;
    /** Numeric value */
    value: number;
    /** Optional bar/point color override */
    color?: string;
}
/**
 * Datum item for PieChart and DonutChart.
 */
export interface PieChartDatum {
    /** Optional unique identifier (defaults to label) */
    id?: string;
    /** Slice label */
    label: string;
    /** Non-negative numeric value */
    value: number;
    /** Optional custom CSS color or var(--eg-*) token */
    color?: string;
}
/**
 * Horizontal reference/threshold line configuration for Cartesian charts.
 */
export interface ChartReferenceLine {
    /** Y-axis numeric value where the line is drawn */
    value: number;
    /** Optional label displayed next to the line */
    label?: string;
    /** Optional CSS color (defaults to --eg-color-amber) */
    color?: string;
    /** Whether to render as a dashed line (default: true) */
    dashed?: boolean;
}
/**
 * Single row item inside a floating chart tooltip.
 */
export interface ChartTooltipItem {
    /** Series or slice label */
    label: string;
    /** Formatted display value */
    value: string;
    /** Color swatch */
    color: string;
}
/**
 * Active tooltip state shared across chart components.
 */
export interface ChartTooltipState {
    /** X position in pixels relative to the chart canvas wrapper */
    x: number;
    /** Y position in pixels relative to the chart canvas wrapper */
    y: number;
    /** Tooltip header (category, timestamp, or slice label) */
    title: string;
    /** Tooltip data rows */
    items: ChartTooltipItem[];
    /** Optional footer text (e.g. total or percentage) */
    footer?: string;
}
/**
 * Legend item representation.
 */
export interface ChartLegendItem {
    /** Unique key or identifier */
    key: string;
    /** Display label */
    label: string;
    /** Swatch CSS color */
    color: string;
    /** Whether this item is currently hidden via interactive toggle */
    hidden?: boolean;
}
/**
 * Common outer container and styling props shared by all EG-Web-Core charts.
 */
export interface BaseChartProps {
    /** Optional chart title rendered in the card header */
    title?: string;
    /** Optional chart subtitle or description */
    subtitle?: string;
    /** Height of the chart plotting area in pixels (default: 300) */
    height?: number;
    /** Custom palette overriding the default EG-Web-Core token palette */
    colors?: string[];
    /** Show loading skeleton state (default: false) */
    loading?: boolean;
    /** Empty state message when data array is empty (default: 'No chart data available.') */
    emptyMessage?: string;
    /** Show legend when applicable (default: true) */
    showLegend?: boolean;
    /** Enable interactive legend toggling (default: true) */
    interactiveLegend?: boolean;
    /** Show SVG/PNG download actions in the header (default: false) */
    exportable?: boolean;
    /** Base filename used for chart image exports (default: 'chart') */
    exportFileName?: string;
    /** Optional custom action node placed in the chart header */
    headerAction?: React.ReactNode;
    /** Accessible label for the SVG figure */
    ariaLabel?: string;
    /** Custom wrapper style */
    style?: React.CSSProperties;
    /** Custom wrapper class name */
    className?: string;
}
/**
 * Props for the BarChart component.
 */
export interface BarChartProps<T extends Record<string, any> = SimpleChartDatum> extends BaseChartProps {
    /** Array of records or simple { label, value } objects */
    data: T[];
    /** Key in each record for category labels (default: 'label') */
    xKey?: keyof T | string;
    /** Series configuration for single or multi-series bars. Defaults to [{ key: 'value', label: 'Value' }]. */
    series?: ChartSeries[];
    /** Bar orientation (default: 'vertical') */
    layout?: 'vertical' | 'horizontal';
    /** Multi-series arrangement mode (default: 'grouped') */
    variant?: 'grouped' | 'stacked';
    /** Show background gridlines (default: true) */
    showGrid?: boolean;
    /** Show numeric value labels on bars (default: false) */
    showValues?: boolean;
    /** Corner radius in pixels on outer bar ends (default: 6) */
    barRadius?: number;
    /** Optional X-axis title */
    xAxisLabel?: string;
    /** Optional Y-axis title */
    yAxisLabel?: string;
    /** Custom formatter for numeric axis ticks and tooltips */
    valueFormatter?: (value: number) => string;
    /** Callback invoked when a bar is clicked or activated via keyboard */
    onBarClick?: (datum: T, seriesKey: string, index: number) => void;
}
/**
 * Props for the LineChart component.
 */
export interface LineChartProps<T extends Record<string, any> = SimpleChartDatum> extends BaseChartProps {
    /** Array of records or simple { label, value } objects */
    data: T[];
    /** Key in each record for X-axis labels (default: 'label') */
    xKey?: keyof T | string;
    /** Series configuration for one or more lines. Defaults to [{ key: 'value', label: 'Value' }]. */
    series?: ChartSeries[];
    /** Line interpolation style (default: 'smooth') */
    curve?: 'linear' | 'smooth';
    /** Render subtle gradient fill under each line (default: false) */
    showArea?: boolean;
    /** Render circular data point markers (default: true) */
    showDots?: boolean;
    /** Show background gridlines (default: true) */
    showGrid?: boolean;
    /** Line stroke thickness in pixels (default: 2.5) */
    strokeWidth?: number;
    /** Horizontal threshold or target reference lines */
    referenceLines?: ChartReferenceLine[];
    /** Optional X-axis title */
    xAxisLabel?: string;
    /** Optional Y-axis title */
    yAxisLabel?: string;
    /** Force Y-axis baseline to start at 0 when all values are non-negative (default: true) */
    includeZero?: boolean;
    /** Custom formatter for Y-axis ticks and tooltips */
    valueFormatter?: (value: number) => string;
    /** Callback invoked when a point is clicked or activated via keyboard */
    onPointClick?: (datum: T, seriesKey: string, index: number) => void;
}
/**
 * Props for the PieChart (and DonutChart) component.
 */
export interface PieChartProps extends BaseChartProps {
    /** Array of slice records */
    data: PieChartDatum[];
    /** Display mode (default: 'pie'). Setting 'donut' applies a default innerRadiusRatio of 0.62. */
    variant?: 'pie' | 'donut';
    /** Inner cutout ratio between 0 (solid pie) and 0.85 (thin ring) */
    innerRadiusRatio?: number;
    /** Label style rendered directly on/near slices (default: 'percent') */
    labelMode?: 'none' | 'percent' | 'value' | 'label';
    /** Primary metric shown inside Donut center */
    centerValue?: React.ReactNode;
    /** Secondary caption shown below centerValue inside Donut center */
    centerLabel?: React.ReactNode;
    /** Custom formatter for slice values in tooltips and labels */
    valueFormatter?: (value: number) => string;
    /** Callback invoked when a slice is clicked or activated via keyboard */
    onSliceClick?: (datum: PieChartDatum, index: number) => void;
}
/**
 * Computed bin bucket for Histogram.
 */
export interface HistogramBin {
    /** Inclusive lower bound of the bin */
    start: number;
    /** Exclusive upper bound (inclusive on the final bin) */
    end: number;
    /** Formatted range label */
    label: string;
    /** Number of observations in this bin */
    count: number;
    /** Relative share (0..100 percent) */
    percent: number;
}
/**
 * Props for the Histogram component.
 */
export interface HistogramProps extends BaseChartProps {
    /** Raw numeric sample values to bin automatically */
    data: number[];
    /** Explicit number of bins (defaults to Sturges' formula) */
    bins?: number;
    /** Explicit fixed bin width (overrides bins when provided) */
    binWidth?: number;
    /** Display count or percentage share (default: 'count') */
    mode?: 'count' | 'percent';
    /** Custom bar color */
    barColor?: string;
    /** Corner radius in pixels for top of bars (default: 4) */
    barRadius?: number;
    /** Show background gridlines (default: true) */
    showGrid?: boolean;
    /** Show numeric count/percent above bars (default: false) */
    showValues?: boolean;
    /** Show vertical dashed marker at sample mean (default: false) */
    showMean?: boolean;
    /** Show vertical dashed marker at sample median (default: false) */
    showMedian?: boolean;
    /** Optional X-axis title */
    xAxisLabel?: string;
    /** Optional Y-axis title */
    yAxisLabel?: string;
    /** Formatter for bin edge numbers (default: compact formatter) */
    valueFormatter?: (value: number) => string;
    /** Callback invoked when a histogram bar is clicked */
    onBinClick?: (bin: HistogramBin, index: number) => void;
}
/**
 * Single observation point for ScatterPlot.
 */
export interface ScatterPoint {
    /** Numeric X coordinate */
    x: number;
    /** Numeric Y coordinate */
    y: number;
    /** Optional bubble size weight */
    z?: number;
    /** Optional point label displayed in tooltip */
    label?: string;
    /** Optional category/series group name for coloring and legend filtering */
    group?: string;
    /** Optional per-point color override */
    color?: string;
}
/**
 * Props for the ScatterPlot component.
 */
export interface ScatterPlotProps extends BaseChartProps {
    /** Array of numeric X/Y observations */
    data: ScatterPoint[];
    /** Base point radius in pixels when z is omitted (default: 5) */
    pointRadius?: number;
    /** Minimum bubble radius when z is provided (default: 4) */
    minBubbleRadius?: number;
    /** Maximum bubble radius when z is provided (default: 16) */
    maxBubbleRadius?: number;
    /** Render linear OLS regression trendline across visible points (default: false) */
    showTrendline?: boolean;
    /** Show background gridlines (default: true) */
    showGrid?: boolean;
    /** Optional X-axis title */
    xAxisLabel?: string;
    /** Optional Y-axis title */
    yAxisLabel?: string;
    /** Custom formatter for X values */
    xFormatter?: (value: number) => string;
    /** Custom formatter for Y values */
    yFormatter?: (value: number) => string;
    /** Custom formatter for Z bubble values */
    zFormatter?: (value: number) => string;
    /** Callback invoked when a point is clicked or activated via keyboard */
    onPointClick?: (point: ScatterPoint, index: number) => void;
}
/**
 * Props for the inline Sparkline micro-chart component.
 */
export interface SparklineProps {
    /** Ordered sequence of numeric values */
    data: number[];
    /** Visual variant (default: 'line') */
    variant?: 'line' | 'area' | 'bar';
    /** SVG width in pixels or CSS string (default: 120) */
    width?: number | string;
    /** SVG height in pixels (default: 36) */
    height?: number;
    /** Stroke/fill CSS color (defaults to --eg-color-primary) */
    color?: string;
    /** Stroke thickness for line/area variants (default: 2) */
    strokeWidth?: number;
    /** Line interpolation style (default: 'smooth') */
    curve?: 'linear' | 'smooth';
    /** Highlight the final data point with a dot (default: true) */
    showLastDot?: boolean;
    /** Highlight min and max points with contrasting dots (default: false) */
    showMinMaxDots?: boolean;
    /** Accessible label */
    ariaLabel?: string;
    /** Custom class name */
    className?: string;
    /** Custom style */
    style?: React.CSSProperties;
}
