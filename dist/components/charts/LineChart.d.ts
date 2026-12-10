import { default as React } from 'react';
import { LineChartProps, SimpleChartDatum } from './types';
/**
 * Responsive, theme-aware LineChart supporting single & multi-series lines,
 * smooth or linear curves, optional area fills, threshold reference lines, and crosshair hover tooltips.
 *
 * @param props - LineChartProps configuration
 * @returns Theme-aware LineChart component
 *
 * @example
 * ```tsx
 * <LineChart
 *   title="Daily Visitors"
 *   data={[
 *     { label: 'Mon', visits: 410, unique: 320 },
 *     { label: 'Tue', visits: 520, unique: 405 },
 *   ]}
 *   series={[
 *     { key: 'visits', label: 'Total Visits' },
 *     { key: 'unique', label: 'Unique Visitors' },
 *   ]}
 *   showArea
 * />
 * ```
 */
export declare function LineChart<T extends Record<string, any> = SimpleChartDatum>({ data, xKey, series, curve, showArea, showDots, showGrid, strokeWidth, referenceLines, title, subtitle, height, colors, loading, emptyMessage, showLegend, interactiveLegend, exportable, exportFileName, headerAction, xAxisLabel, yAxisLabel, includeZero, valueFormatter, onPointClick, ariaLabel, style, className, }: LineChartProps<T>): React.ReactElement;
