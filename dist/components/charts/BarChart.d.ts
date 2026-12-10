import { default as React } from 'react';
import { BarChartProps, SimpleChartDatum } from './types';
/**
 * Responsive, theme-aware BarChart supporting vertical/horizontal layouts,
 * single or multi-series grouped/stacked bars, interactive legend toggling, and SVG/PNG export.
 *
 * @param props - BarChartProps configuration
 * @returns Theme-aware BarChart component
 *
 * @example
 * ```tsx
 * <BarChart
 *   title="Monthly Signups"
 *   data={[
 *     { label: 'Jan', value: 120 },
 *     { label: 'Feb', value: 185 },
 *     { label: 'Mar', value: 240 },
 *   ]}
 *   showValues
 * />
 * ```
 */
export declare function BarChart<T extends Record<string, any> = SimpleChartDatum>({ data, xKey, series, layout, variant, title, subtitle, height, colors, loading, emptyMessage, showGrid, showValues, showLegend, interactiveLegend, barRadius, exportable, exportFileName, headerAction, xAxisLabel, yAxisLabel, valueFormatter, onBarClick, ariaLabel, style, className, }: BarChartProps<T>): React.ReactElement;
