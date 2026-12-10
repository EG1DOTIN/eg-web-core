import { default as React } from 'react';
import { SparklineProps } from './types';
/**
 * Compact inline micro-chart (line, area, or bar) designed for embedding
 * inside KPI cards (e.g. StatCard) or DataGrid cells.
 *
 * @param props - SparklineProps configuration
 * @returns Lightweight inline SVG sparkline
 *
 * @example
 * ```tsx
 * <Sparkline data={[12, 18, 15, 24, 29, 27, 36]} variant="area" />
 * ```
 */
export declare const Sparkline: React.FC<SparklineProps>;
