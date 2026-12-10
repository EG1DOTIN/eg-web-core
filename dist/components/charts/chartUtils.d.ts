import { HistogramBin } from './types';
/**
 * Default theme-aware color palette mapped to EG-Web-Core design tokens.
 */
export declare const DEFAULT_CHART_COLORS: string[];
/**
 * Resolves the color for a series or slice using an optional explicit color, custom palette, or default tokens.
 *
 * @param index - Zero-based series or slice index
 * @param explicitColor - Optional item-level color override
 * @param customPalette - Optional chart-level color palette
 * @returns Resolved CSS color string
 */
export declare function getSeriesColor(index: number, explicitColor?: string, customPalette?: string[]): string;
/**
 * Computed nice numeric axis scale with clean tick intervals.
 */
export interface NiceScaleResult {
    min: number;
    max: number;
    step: number;
    ticks: number[];
}
/**
 * Computes human-friendly axis bounds and tick values for numeric scales.
 *
 * @param rawMin - Minimum numeric value in dataset
 * @param rawMax - Maximum numeric value in dataset
 * @param maxTicks - Target maximum number of ticks (default: 5)
 * @param includeZero - Whether non-negative datasets should anchor at 0 (default: true)
 * @returns Scale bounds, step size, and ordered tick array
 */
export declare function computeNiceScale(rawMin: number, rawMax: number, maxTicks?: number, includeZero?: boolean): NiceScaleResult;
/**
 * Formats numbers cleanly for chart axes and value labels (e.g., 1250 -> 1.25K).
 *
 * @param value - Numeric value to format
 * @returns Compact human-readable numeric string
 */
export declare function formatCompactNumber(value: number): string;
/**
 * Builds an SVG path string (`d`) from Cartesian coordinates using either linear segments or smooth cubic curves.
 *
 * @param points - Ordered array of `{ x, y }` coordinates
 * @param smooth - Whether to apply smooth Catmull-Rom cubic bezier interpolation
 * @returns SVG path `d` attribute string
 */
export declare function buildLinePath(points: Array<{
    x: number;
    y: number;
}>, smooth?: boolean): string;
/**
 * Converts polar coordinates (degrees clockwise from 12 o'clock) into Cartesian coordinates.
 */
export declare function polarToCartesian(cx: number, cy: number, radius: number, angleInDegrees: number): {
    x: number;
    y: number;
};
/**
 * Generates an SVG path for a pie or donut sector between `startAngle` and `endAngle` (in degrees).
 * Handles near-full 360-degree circles cleanly by splitting into two 180-degree arcs.
 */
export declare function describeArcSector(cx: number, cy: number, outerRadius: number, innerRadius: number, startAngle: number, endAngle: number): string;
/**
 * Downloads a chart SVG element as either `.svg` or `.png`.
 *
 * @param svgElement - Target SVG element to export
 * @param format - Output format ('svg' or 'png')
 * @param fileName - Download file base name (without extension)
 */
export declare function exportSvgChart(svgElement: SVGSVGElement | null, format: 'svg' | 'png', fileName?: string): void;
/**
 * Measures an element's width reactively via ResizeObserver with strict cleanup.
 *
 * @param ref - React ref pointing to the measured container element
 * @param fallbackWidth - Initial width before measurement completes (default: 600)
 * @returns Measured container width in pixels
 */
export declare function useContainerWidth(ref: React.RefObject<HTMLElement | null>, fallbackWidth?: number): number;
/**
 * Result of histogram binning and descriptive statistics.
 */
export interface HistogramSummary {
    bins: HistogramBin[];
    min: number;
    max: number;
    mean: number;
    median: number;
}
/**
 * Bins raw numeric values into histogram buckets and computes mean & median.
 *
 * @param rawValues - Array of numeric observations
 * @param binCount - Optional explicit number of bins (defaults to Sturges' rule)
 * @param binWidth - Optional explicit bin width (overrides binCount when > 0)
 * @param formatEdge - Optional formatter for bin range labels
 * @returns Computed histogram bins and summary statistics
 */
export declare function computeHistogramBins(rawValues: number[], binCount?: number, binWidth?: number, formatEdge?: (v: number) => string): HistogramSummary;
/**
 * Computes Ordinary Least Squares linear regression (`y = slope * x + intercept`) and R^2.
 */
export declare function computeLinearRegression(points: Array<{
    x: number;
    y: number;
}>): {
    slope: number;
    intercept: number;
    r2: number;
} | null;
