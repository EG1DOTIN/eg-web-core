import { default as React } from 'react';
import { ChartLegendItem } from './types';
export interface ChartLegendProps {
    /** Legend entries to render */
    items: ChartLegendItem[];
    /** Enable click/keyboard series visibility toggling (default: true) */
    interactive?: boolean;
    /** Toggle callback invoked with item key */
    onToggle?: (key: string) => void;
}
/**
 * Interactive chart legend supporting series/slice show-hide toggling and keyboard navigation.
 *
 * @param props - ChartLegendProps configuration
 * @returns Legend bar component
 *
 * @example
 * ```tsx
 * <ChartLegend
 *   items={[{ key: 'desktop', label: 'Desktop', color: '#10b981' }]}
 *   onToggle={(key) => toggleSeries(key)}
 * />
 * ```
 */
export declare const ChartLegend: React.FC<ChartLegendProps>;
