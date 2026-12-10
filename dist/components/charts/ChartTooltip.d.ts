import { default as React } from 'react';
import { ChartTooltipState } from './types';
export interface ChartTooltipProps {
    /** Active tooltip coordinates and content */
    tooltip: ChartTooltipState | null;
    /** Width of the parent canvas container for edge-aware clamping */
    containerWidth: number;
}
/**
 * Floating theme-aware tooltip used across EG-Web-Core charts.
 * Automatically flips/clamps horizontally to avoid overflowing container bounds.
 *
 * @param props - ChartTooltipProps configuration
 * @returns Floating tooltip element or null when inactive
 *
 * @example
 * ```tsx
 * <ChartTooltip tooltip={activeTooltip} containerWidth={640} />
 * ```
 */
export declare const ChartTooltip: React.FC<ChartTooltipProps>;
