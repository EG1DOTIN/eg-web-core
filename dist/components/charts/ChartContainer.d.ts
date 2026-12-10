import { default as React } from 'react';
export interface ChartContainerProps {
    /** Chart title displayed at top-left */
    title?: string;
    /** Chart subtitle displayed under the title */
    subtitle?: string;
    /** Height of the plotting area in pixels (default: 300) */
    height?: number;
    /** Shows loading spinner overlay/placeholder */
    loading?: boolean;
    /** Renders empty state instead of chart body when true */
    isEmpty?: boolean;
    /** Message shown when isEmpty is true */
    emptyMessage?: string;
    /** Show SVG and PNG download buttons in the header (default: false) */
    exportable?: boolean;
    /** Base filename for exported images (default: 'chart') */
    exportFileName?: string;
    /** Optional extra control placed in header right slot */
    headerAction?: React.ReactNode;
    /** Optional legend rendered beneath the plotting area */
    legend?: React.ReactNode;
    /** Optional ref to the inner SVG element used for image export */
    svgRef?: React.RefObject<SVGSVGElement | null>;
    /** Render prop receiving the live measured container width in pixels */
    children: (width: number) => React.ReactNode;
    /** Custom wrapper style */
    style?: React.CSSProperties;
    /** Custom wrapper class name */
    className?: string;
}
/**
 * Shared responsive card container for EG-Web-Core charts.
 * Handles ResizeObserver width tracking, header/export actions, loading/empty states, and theme styling.
 *
 * @param props - ChartContainerProps configuration
 * @returns Theme-aware responsive chart wrapper card
 *
 * @example
 * ```tsx
 * <ChartContainer title="Monthly Traffic" subtitle="Last 6 months" height={280}>
 *   {(width) => <svg width={width} height={280}>...</svg>}
 * </ChartContainer>
 * ```
 */
export declare const ChartContainer: React.FC<ChartContainerProps>;
