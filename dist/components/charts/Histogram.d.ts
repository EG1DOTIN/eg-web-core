import { default as React } from 'react';
import { HistogramProps } from './types';
/**
 * Responsive, theme-aware Histogram component for visualizing numeric distributions.
 * Automatically bins raw numeric samples (or uses explicit bin count / width) and supports
 * count/percentage modes, mean & median markers, interactive tooltips, and SVG/PNG export.
 *
 * @param props - HistogramProps configuration
 * @returns Theme-aware Histogram component
 *
 * @example
 * ```tsx
 * <Histogram
 *   title="Response Latency (ms)"
 *   data={[12, 18, 22, 25, 29, 31, 35, 42, 48, 55, 72]}
 *   showMean
 *   showMedian
 * />
 * ```
 */
export declare const Histogram: React.FC<HistogramProps>;
