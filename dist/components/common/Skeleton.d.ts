import { default as React } from 'react';
export interface SkeletonProps {
    width?: string | number;
    height?: string | number;
    circle?: boolean;
    className?: string;
    style?: React.CSSProperties;
}
/**
 * Theme-aware loading placeholder primitive respecting `prefers-reduced-motion`.
 *
 * @param props Skeleton dimensions and styling overrides
 * @returns Accessible shimmer/pulse placeholder block
 *
 * @example
 * ```tsx
 * <Skeleton width="60%" height={20} />
 * ```
 */
export declare const Skeleton: React.FC<SkeletonProps>;
export interface CardSkeletonProps {
    /** Number of body text lines to render (default: 3). */
    lines?: number;
    /** Whether to show a header media thumbnail placeholder (default: false). */
    showImage?: boolean;
    className?: string;
}
/**
 * Pre-composed card placeholder skeleton for grids (`ProductGrid`, `BlogList`).
 *
 * @example
 * ```tsx
 * <CardSkeleton showImage lines={3} />
 * ```
 */
export declare const CardSkeleton: React.FC<CardSkeletonProps>;
export interface TableSkeletonProps {
    /** Number of placeholder rows (default: 5). */
    rows?: number;
    /** Number of placeholder columns (default: 4). */
    columns?: number;
    className?: string;
}
/**
 * Pre-composed table placeholder skeleton for `DataGrid` and admin views.
 *
 * @example
 * ```tsx
 * <TableSkeleton rows={6} columns={5} />
 * ```
 */
export declare const TableSkeleton: React.FC<TableSkeletonProps>;
