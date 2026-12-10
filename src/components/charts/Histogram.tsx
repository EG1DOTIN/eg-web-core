import React, { useMemo, useRef, useState } from 'react';
import { ChartContainer } from './ChartContainer';
import { ChartTooltip } from './ChartTooltip';
import { CartesianGridAndAxes } from './CartesianGridAndAxes';
import {
  computeHistogramBins,
  computeNiceScale,
  formatCompactNumber,
  getSeriesColor,
} from './chartUtils';
import { ChartTooltipState, HistogramProps } from './types';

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
export const Histogram: React.FC<HistogramProps> = ({
  data,
  bins: binCount,
  binWidth,
  mode = 'count',
  barColor,
  barRadius = 4,
  showGrid = true,
  showValues = false,
  showMean = false,
  showMedian = false,
  title,
  subtitle,
  height = 300,
  colors,
  loading = false,
  emptyMessage = 'No numeric samples available for histogram.',
  exportable = false,
  exportFileName = 'histogram',
  headerAction,
  xAxisLabel,
  yAxisLabel,
  valueFormatter = formatCompactNumber,
  onBinClick,
  ariaLabel,
  style,
  className = '',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState | null>(null);

  const summary = useMemo(
    () => computeHistogramBins(data, binCount, binWidth, valueFormatter),
    [data, binCount, binWidth, valueFormatter]
  );

  const yScale = useMemo(() => {
    const maxY = summary.bins.reduce((max, b) => {
      const val = mode === 'percent' ? b.percent : b.count;
      return val > max ? val : max;
    }, 0);
    return computeNiceScale(0, maxY, 5, true);
  }, [summary.bins, mode]);

  const categories = useMemo(
    () => summary.bins.map((b) => b.label),
    [summary.bins]
  );

  const resolvedColor = getSeriesColor(0, barColor, colors);
  const padding = useMemo(
    () => ({
      top: 22,
      right: 20,
      bottom: xAxisLabel ? 46 : 34,
      left: yAxisLabel ? 64 : 52,
    }),
    [xAxisLabel, yAxisLabel]
  );

  const yFormatter = (v: number) => (mode === 'percent' ? `${v}%` : formatCompactNumber(v));

  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      height={height}
      loading={loading}
      isEmpty={summary.bins.length === 0}
      emptyMessage={emptyMessage}
      exportable={exportable}
      exportFileName={exportFileName}
      headerAction={headerAction}
      svgRef={svgRef}
      style={style}
      className={className}
    >
      {(width) => {
        const plotWidth = Math.max(40, width - padding.left - padding.right);
        const plotHeight = Math.max(40, height - padding.top - padding.bottom);
        const ySpan = yScale.max - yScale.min || 1;
        const binSpan = summary.max - summary.min || 1;
        const bandWidth = plotWidth / Math.max(1, summary.bins.length);
        const gap = Math.min(4, bandWidth * 0.08);
        const barWidth = Math.max(2, bandWidth - gap);

        const getStatX = (val: number) =>
          padding.left + ((val - summary.min) / binSpan) * plotWidth;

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
              aria-label={ariaLabel || title || 'Histogram'}
              onMouseLeave={clearHover}
            >
              <CartesianGridAndAxes
                width={width}
                height={height}
                padding={padding}
                orientation="vertical"
                showGrid={showGrid}
                numericTicks={yScale.ticks}
                numericMin={yScale.min}
                numericMax={yScale.max}
                categories={categories}
                xAxisLabel={xAxisLabel}
                yAxisLabel={yAxisLabel}
                valueFormatter={yFormatter}
              />

              {summary.bins.map((bin, idx) => {
                const metric = mode === 'percent' ? bin.percent : bin.count;
                const barH = Math.max(0, ((metric - yScale.min) / ySpan) * plotHeight);
                const barX = padding.left + idx * bandWidth + gap / 2;
                const barY = padding.top + plotHeight - barH;
                const rx = Math.min(barRadius, barWidth / 2, barH / 2);
                const isHovered = hoveredIdx === idx;
                const dimmed = hoveredIdx !== null && !isHovered;

                const showTip = () => {
                  setHoveredIdx(idx);
                  setTooltip({
                    x: barX + barWidth / 2,
                    y: barY,
                    title: `Range: ${bin.label}`,
                    items: [
                      {
                        label: 'Count',
                        value: `${bin.count}`,
                        color: resolvedColor,
                      },
                      {
                        label: 'Share',
                        value: `${bin.percent}%`,
                        color: resolvedColor,
                      },
                    ],
                    footer: `Sample size: ${data.length}`,
                  });
                };

                return (
                  <g key={`hist-bin-${idx}`}>
                    <rect
                      x={barX}
                      y={barY}
                      width={barWidth}
                      height={barH}
                      rx={rx}
                      ry={rx}
                      fill={resolvedColor}
                      opacity={dimmed ? 0.5 : 0.9}
                      className="eg-chart-interactive"
                      style={{ cursor: onBinClick ? 'pointer' : 'default' }}
                      tabIndex={onBinClick ? 0 : undefined}
                      role={onBinClick ? 'button' : undefined}
                      aria-label={`Bin ${bin.label}: ${bin.count} (${bin.percent}%)`}
                      onMouseMove={showTip}
                      onFocus={showTip}
                      onBlur={clearHover}
                      onClick={() => onBinClick?.(bin, idx)}
                      onKeyDown={(e) => {
                        if (onBinClick && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          onBinClick(bin, idx);
                        }
                      }}
                    />

                    {showValues && barH > 0 && (
                      <text
                        x={barX + barWidth / 2}
                        y={barY - 6}
                        textAnchor="middle"
                        className="eg-chart-value-label"
                      >
                        {yFormatter(metric)}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Sample Mean Marker */}
              {showMean && (
                <g>
                  <line
                    x1={getStatX(summary.mean)}
                    y1={padding.top}
                    x2={getStatX(summary.mean)}
                    y2={padding.top + plotHeight}
                    stroke="var(--eg-color-amber, #f59e0b)"
                    strokeWidth={1.75}
                    strokeDasharray="5 4"
                  />
                  <text
                    x={getStatX(summary.mean)}
                    y={padding.top - 6}
                    textAnchor="middle"
                    fill="var(--eg-color-amber, #f59e0b)"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Mean ({valueFormatter(summary.mean)})
                  </text>
                </g>
              )}

              {/* Sample Median Marker */}
              {showMedian && (
                <g>
                  <line
                    x1={getStatX(summary.median)}
                    y1={padding.top}
                    x2={getStatX(summary.median)}
                    y2={padding.top + plotHeight}
                    stroke="var(--eg-color-sky, #38bdf8)"
                    strokeWidth={1.75}
                    strokeDasharray="3 3"
                  />
                  <text
                    x={getStatX(summary.median)}
                    y={padding.top + 12}
                    textAnchor="middle"
                    fill="var(--eg-color-sky, #38bdf8)"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Median ({valueFormatter(summary.median)})
                  </text>
                </g>
              )}
            </svg>

            <ChartTooltip tooltip={tooltip} containerWidth={width} />
          </>
        );
      }}
    </ChartContainer>
  );
};
