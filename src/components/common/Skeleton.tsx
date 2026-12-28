import React from 'react';
import './Skeleton.css';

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
export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 16,
  circle = false,
  className = '',
  style,
}) => (
  <span
    aria-hidden="true"
    className={`eg-skeleton ${circle ? 'eg-skeleton--circle' : ''} ${className}`.trim()}
    style={{ width, height, ...style }}
  />
);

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
export const CardSkeleton: React.FC<CardSkeletonProps> = ({
  lines = 3,
  showImage = false,
  className = '',
}) => (
  <div className={`eg-skeleton-card ${className}`.trim()} role="status" aria-label="Loading content">
    {showImage && <Skeleton height={160} />}
    <Skeleton width="72%" height={20} />
    {Array.from({ length: lines }).map((_, idx) => (
      <Skeleton key={idx} width={idx === lines - 1 ? '55%' : '100%'} height={14} />
    ))}
  </div>
);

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
export const TableSkeleton: React.FC<TableSkeletonProps> = ({
  rows = 5,
  columns = 4,
  className = '',
}) => (
  <div className={`eg-skeleton-table ${className}`.trim()} role="status" aria-label="Loading table">
    {Array.from({ length: rows }).map((_, r) => (
      <div
        key={r}
        className="eg-skeleton-table__row"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: columns }).map((__, c) => (
          <Skeleton key={c} height={r === 0 ? 22 : 16} />
        ))}
      </div>
    ))}
  </div>
);
