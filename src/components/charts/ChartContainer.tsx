import React, { useRef } from 'react';
import { exportSvgChart, useContainerWidth } from './chartUtils';
import './Charts.css';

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
export const ChartContainer: React.FC<ChartContainerProps> = ({
  title,
  subtitle,
  height = 300,
  loading = false,
  isEmpty = false,
  emptyMessage = 'No chart data available.',
  exportable = false,
  exportFileName = 'chart',
  headerAction,
  legend,
  svgRef,
  children,
  style,
  className = '',
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const measuredWidth = useContainerWidth(wrapRef, 600);
  const hasHeader = Boolean(title || subtitle || headerAction || exportable);

  return (
    <section
      className={`eg-chart-container ${className}`.trim()}
      style={style}
      aria-label={title || 'Chart'}
    >
      {hasHeader && (
        <div className="eg-chart-header">
          <div className="eg-chart-title-group">
            {title && <h3 className="eg-chart-title">{title}</h3>}
            {subtitle && <p className="eg-chart-subtitle">{subtitle}</p>}
          </div>

          {(headerAction || exportable) && (
            <div className="eg-chart-actions">
              {headerAction}
              {exportable && svgRef && !loading && !isEmpty && (
                <>
                  <button
                    type="button"
                    className="eg-chart-export-btn"
                    onClick={() => exportSvgChart(svgRef.current, 'svg', exportFileName)}
                    title="Download chart as SVG"
                    aria-label="Download chart as SVG"
                  >
                    SVG
                  </button>
                  <button
                    type="button"
                    className="eg-chart-export-btn"
                    onClick={() => exportSvgChart(svgRef.current, 'png', exportFileName)}
                    title="Download chart as PNG"
                    aria-label="Download chart as PNG"
                  >
                    PNG
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      )}

      <div ref={wrapRef} className="eg-chart-canvas-wrap">
        {loading ? (
          <div className="eg-chart-state" style={{ height: `${height}px` }} role="status">
            <div className="eg-chart-spinner" />
            <span>Loading chart data...</span>
          </div>
        ) : isEmpty ? (
          <div className="eg-chart-state" style={{ height: `${height}px` }} role="status">
            <span>{emptyMessage}</span>
          </div>
        ) : (
          children(measuredWidth)
        )}
      </div>

      {!loading && !isEmpty && legend}
    </section>
  );
};
