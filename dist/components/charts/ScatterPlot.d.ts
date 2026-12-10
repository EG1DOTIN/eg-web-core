import { default as React } from 'react';
import { ScatterPlotProps } from './types';
/**
 * Responsive, theme-aware ScatterPlot (with optional Bubble sizing & OLS regression trendline).
 * Supports grouped categories with interactive legend toggling, numeric X/Y nice scales,
 * keyboard/pointer tooltips, and SVG/PNG export.
 *
 * @param props - ScatterPlotProps configuration
 * @returns Theme-aware ScatterPlot component
 *
 * @example
 * ```tsx
 * <ScatterPlot
 *   title="Session Duration vs. Pages Viewed"
 *   showTrendline
 *   xAxisLabel="Duration (min)"
 *   yAxisLabel="Pages"
 *   data={[
 *     { x: 2.1, y: 3, group: 'Desktop' },
 *     { x: 5.4, y: 8, group: 'Desktop' },
 *     { x: 3.2, y: 4, group: 'Mobile' },
 *   ]}
 * />
 * ```
 */
export declare const ScatterPlot: React.FC<ScatterPlotProps>;
