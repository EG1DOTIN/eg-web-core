import { default as React } from 'react';
import { PieChartProps } from './types';
/**
 * Responsive, theme-aware PieChart & DonutChart supporting percentage/value slice labels,
 * optional center KPI summary slot in Donut mode, interactive legend filtering, and SVG/PNG export.
 *
 * @param props - PieChartProps configuration
 * @returns Theme-aware PieChart or DonutChart component
 *
 * @example
 * ```tsx
 * <PieChart
 *   title="Traffic by Device"
 *   variant="donut"
 *   centerValue="14.2K"
 *   centerLabel="Total Visits"
 *   data={[
 *     { label: 'Desktop', value: 8400 },
 *     { label: 'Mobile', value: 4900 },
 *     { label: 'Tablet', value: 900 },
 *   ]}
 * />
 * ```
 */
export declare const PieChart: React.FC<PieChartProps>;
