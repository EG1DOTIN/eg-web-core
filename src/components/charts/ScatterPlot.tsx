import React, { useMemo, useRef, useState } from 'react';
import { ChartContainer } from './ChartContainer';
import { ChartLegend } from './ChartLegend';
import { ChartTooltip } from './ChartTooltip';
import {
  computeLinearRegression,
  computeNiceScale,
  formatCompactNumber,
  getSeriesColor,
} from './chartUtils';
import { ChartLegendItem, ChartTooltipState, ScatterPlotProps } from './types';

/**
 * Responsive, theme-aware ScatterPlot (with optional Bubble sizing & OLS regression trendline).
 * Supports grouped categories with interactive legend toggling, numeric X/Y nice scales,
 * keyboard/pointer tooltips, and SVG/PNG export.
 *
 * @param props - ScatterPlotProps configuration
 * @returns Theme-aware ScatterPlot component
 *
 * @example
 * ```tsx
 * <ScatterPlot
 *   title="Session Duration vs. Pages Viewed"
 *   showTrendline
 *   xAxisLabel="Duration (min)"
 *   yAxisLabel="Pages"
 *   data={[
 *     { x: 2.1, y: 3, group: 'Desktop' },
 *     { x: 5.4, y: 8, group: 'Desktop' },
 *     { x: 3.2, y: 4, group: 'Mobile' },
 *   ]}
 * />
 * ```
 */
export const ScatterPlot: React.FC<ScatterPlotProps> = ({
  data,
  pointRadius = 5,
  minBubbleRadius = 4,
  maxBubbleRadius = 16,
  showTrendline = false,
  showGrid = true,
  title,
  subtitle,
  height = 300,
  colors,
  loading = false,
  emptyMessage = 'No scatter plot points available.',
  showLegend = true,
  interactiveLegend = true,
  exportable = false,
  exportFileName = 'scatter-plot',
  headerAction,
  xAxisLabel,
  yAxisLabel,
  xFormatter = formatCompactNumber,
  yFormatter = formatCompactNumber,
  zFormatter = formatCompactNumber,
  onPointClick,
  ariaLabel,
  style,
  className = '',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hiddenGroups, setHiddenGroups] = useState<Set<string>>(new Set());
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState | null>(null);

  const groups = useMemo(() => {
    const unique: string[] = [];
    for (const pt of data) {
      const g = pt.group || 'Observations';
      if (!unique.includes(g)) unique.push(g);
    }
    return unique;
  }, [data]);

  const normalizedPoints = useMemo(
    () =>
      data.map((pt, idx) => {
        const groupName = pt.group || 'Observations';
        const groupIdx = Math.max(0, groups.indexOf(groupName));
        return {
          ...pt,
          origIdx: idx,
          groupName,
          resolvedColor: getSeriesColor(groupIdx, pt.color, colors),
        };
      }),
    [data, groups, colors]
  );

  const visiblePoints = useMemo(
    () => normalizedPoints.filter((pt) => !hiddenGroups.has(pt.groupName)),
    [normalizedPoints, hiddenGroups]
  );

  const xScale = useMemo(() => {
    const xs = visiblePoints.map((p) => p.x).filter(Number.isFinite);
    const min = xs.length > 0 ? Math.min(...xs) : 0;
    const max = xs.length > 0 ? Math.max(...xs) : 10;
    return computeNiceScale(min, max, 6, false);
  }, [visiblePoints]);

  const yScale = useMemo(() => {
    const ys = visiblePoints.map((p) => p.y).filter(Number.isFinite);
    const min = ys.length > 0 ? Math.min(...ys) : 0;
    const max = ys.length > 0 ? Math.max(...ys) : 10;
    return computeNiceScale(min, max, 5, false);
  }, [visiblePoints]);

  const zExtent = useMemo(() => {
    const zs = visiblePoints
      .map((p) => p.z)
      .filter((z): z is number => typeof z === 'number' && Number.isFinite(z));
    if (zs.length === 0) return null;
    return { min: Math.min(...zs), max: Math.max(...zs) };
  }, [visiblePoints]);

  const regression = useMemo(
    () => (showTrendline ? computeLinearRegression(visiblePoints) : null),
    [showTrendline, visiblePoints]
  );

  const toggleGroup = (key: string) => {
    setHiddenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const legendItems: ChartLegendItem[] = useMemo(
    () =>
      groups.map((g, idx) => ({
        key: g,
        label: g,
        color: getSeriesColor(idx, undefined, colors),
        hidden: hiddenGroups.has(g),
      })),
    [groups, colors, hiddenGroups]
  );

  const shouldRenderLegend = showLegend && groups.length > 1;
  const padding = useMemo(
    () => ({
      top: 18,
      right: 22,
      bottom: xAxisLabel ? 46 : 34,
      left: yAxisLabel ? 64 : 52,
    }),
    [xAxisLabel, yAxisLabel]
  );

  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      height={height}
      loading={loading}
      isEmpty={data.length === 0}
      emptyMessage={emptyMessage}
      exportable={exportable}
      exportFileName={exportFileName}
      headerAction={headerAction}
      svgRef={svgRef}
      style={style}
      className={className}
      legend={
        shouldRenderLegend ? (
          <ChartLegend
            items={legendItems}
            interactive={interactiveLegend}
            onToggle={toggleGroup}
          />
        ) : undefined
      }
    >
      {(width) => {
        const plotWidth = Math.max(40, width - padding.left - padding.right);
        const plotHeight = Math.max(40, height - padding.top - padding.bottom);
        const xSpan = xScale.max - xScale.min || 1;
        const ySpan = yScale.max - yScale.min || 1;

        const getX = (xVal: number) =>
          padding.left + ((xVal - xScale.min) / xSpan) * plotWidth;
        const getY = (yVal: number) =>
          padding.top + plotHeight - ((yVal - yScale.min) / ySpan) * plotHeight;

        const getRadius = (zVal?: number): number => {
          if (typeof zVal !== 'number' || !zExtent) return pointRadius;
          const zSpan = zExtent.max - zExtent.min;
          if (zSpan <= 0) return (minBubbleRadius + maxBubbleRadius) / 2;
          const norm = (zVal - zExtent.min) / zSpan;
          return minBubbleRadius + norm * (maxBubbleRadius - minBubbleRadius);
        };

        const clearHover = () => {
          setHoveredIdx(null);
          setTooltip(null);
        };

        return (
          <>
            <svg
              ref={svgRef}
              width={width}
              height={height}
              viewBox={`0 0 ${width} ${height}`}
              className="eg-chart-svg"
              role="img"
              aria-label={ariaLabel || title || 'Scatter plot'}
              onMouseLeave={clearHover}
            >
              {/* Gridlines & Numeric Y Ticks */}
              {yScale.ticks.map((tick) => {
                const y = getY(tick);
                return (
                  <g key={`y-${tick}`}>
                    {showGrid && (
                      <line
                        x1={padding.left}
                        y1={y}
                        x2={padding.left + plotWidth}
                        y2={y}
                        className="eg-chart-gridline"
                      />
                    )}
                    <text
                      x={padding.left - 10}
                      y={y}
                      dy="0.35em"
                      textAnchor="end"
                      className="eg-chart-axis-label"
                    >
                      {yFormatter(tick)}
                    </text>
                  </g>
                );
              })}

              {/* Gridlines & Numeric X Ticks */}
              {xScale.ticks.map((tick) => {
                const x = getX(tick);
                return (
                  <g key={`x-${tick}`}>
                    {showGrid && (
                      <line
                        x1={x}
                        y1={padding.top}
                        x2={x}
                        y2={padding.top + plotHeight}
                        className="eg-chart-gridline"
                      />
                    )}
                    <text
                      x={x}
                      y={padding.top + plotHeight + 18}
                      textAnchor="middle"
                      className="eg-chart-axis-label"
                    >
                      {xFormatter(tick)}
                    </text>
                  </g>
                );
              })}

              {/* Axis Lines */}
              <line
                x1={padding.left}
                y1={padding.top}
                x2={padding.left}
                y2={padding.top + plotHeight}
                className="eg-chart-axis-line"
              />
              <line
                x1={padding.left}
                y1={padding.top + plotHeight}
                x2={padding.left + plotWidth}
                y2={padding.top + plotHeight}
                className="eg-chart-axis-line"
              />

              {xAxisLabel && (
                <text
                  x={padding.left + plotWidth / 2}
                  y={height - 6}
                  textAnchor="middle"
                  className="eg-chart-axis-title"
                >
                  {xAxisLabel}
                </text>
              )}

              {yAxisLabel && (
                <text
                  x={14}
                  y={padding.top + plotHeight / 2}
                  textAnchor="middle"
                  transform={`rotate(-90, 14, ${padding.top + plotHeight / 2})`}
                  className="eg-chart-axis-title"
                >
                  {yAxisLabel}
                </text>
              )}

              {/* Optional Regression Trendline */}
              {regression && (
                <g>
                  <line
                    x1={getX(xScale.min)}
                    y1={Math.max(
                      padding.top,
                      Math.min(
                        padding.top + plotHeight,
                        getY(regression.slope * xScale.min + regression.intercept)
                      )
                    )}
                    x2={getX(xScale.max)}
                    y2={Math.max(
                      padding.top,
                      Math.min(
                        padding.top + plotHeight,
                        getY(regression.slope * xScale.max + regression.intercept)
                      )
                    )}
                    stroke="var(--eg-text-muted, #64748b)"
                    strokeWidth={1.75}
                    strokeDasharray="6 4"
                  />
                  <text
                    x={padding.left + plotWidth - 4}
                    y={padding.top + 12}
                    textAnchor="end"
                    className="eg-chart-axis-label"
                  >
                    {`R² = ${regression.r2.toFixed(2)}`}
                  </text>
                </g>
              )}

              {/* Scatter Points */}
              {visiblePoints.map((pt) => {
                const cx = getX(pt.x);
                const cy = getY(pt.y);
                const r = getRadius(pt.z);
                const isHovered = hoveredIdx === pt.origIdx;
                const dimmed = hoveredIdx !== null && !isHovered;

                const showTip = () => {
                  const items = [
                    { label: xAxisLabel || 'X', value: xFormatter(pt.x), color: pt.resolvedColor },
                    { label: yAxisLabel || 'Y', value: yFormatter(pt.y), color: pt.resolvedColor },
                  ];
                  if (typeof pt.z === 'number') {
                    items.push({
                      label: 'Size',
                      value: zFormatter(pt.z),
                      color: pt.resolvedColor,
                    });
                  }
                  setHoveredIdx(pt.origIdx);
                  setTooltip({
                    x: cx,
                    y: cy - r,
                    title: pt.label || pt.groupName,
                    items,
                    footer: pt.label && pt.group ? `Group: ${pt.group}` : undefined,
                  });
                };

                return (
                  <circle
                    key={`pt-${pt.origIdx}`}
                    cx={cx}
                    cy={cy}
                    r={isHovered ? r + 2 : r}
                    fill={pt.resolvedColor}
                    fillOpacity={dimmed ? 0.25 : 0.78}
                    stroke={pt.resolvedColor}
                    strokeWidth={isHovered ? 2.5 : 1.5}
                    className="eg-chart-interactive"
                    style={{ cursor: onPointClick ? 'pointer' : 'default' }}
                    tabIndex={onPointClick ? 0 : undefined}
                    role={onPointClick ? 'button' : undefined}
                    aria-label={`${pt.label || pt.groupName}: (${xFormatter(pt.x)}, ${yFormatter(pt.y)})`}
                    onMouseEnter={showTip}
                    onFocus={showTip}
                    onBlur={clearHover}
                    onClick={() => onPointClick?.(pt, pt.origIdx)}
                    onKeyDown={(e) => {
                      if (onPointClick && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        onPointClick(pt, pt.origIdx);
                      }
                    }}
                  />
                );
              })}
            </svg>

            <ChartTooltip tooltip={tooltip} containerWidth={width} />
          </>
        );
      }}
    </ChartContainer>
  );
};
