import React, { useMemo, useRef, useState } from 'react';
import { ChartContainer } from './ChartContainer';
import { ChartLegend } from './ChartLegend';
import { ChartTooltip } from './ChartTooltip';
import { CartesianGridAndAxes } from './CartesianGridAndAxes';
import { computeNiceScale, formatCompactNumber, getSeriesColor } from './chartUtils';
import { BarChartProps, ChartLegendItem, ChartSeries, ChartTooltipState, SimpleChartDatum } from './types';

const DEFAULT_SINGLE_SERIES: ChartSeries[] = [{ key: 'value', label: 'Value' }];

/**
 * Responsive, theme-aware BarChart supporting vertical/horizontal layouts,
 * single or multi-series grouped/stacked bars, interactive legend toggling, and SVG/PNG export.
 *
 * @param props - BarChartProps configuration
 * @returns Theme-aware BarChart component
 *
 * @example
 * ```tsx
 * <BarChart
 *   title="Monthly Signups"
 *   data={[
 *     { label: 'Jan', value: 120 },
 *     { label: 'Feb', value: 185 },
 *     { label: 'Mar', value: 240 },
 *   ]}
 *   showValues
 * />
 * ```
 */
export function BarChart<T extends Record<string, any> = SimpleChartDatum>({
  data,
  xKey = 'label',
  series = DEFAULT_SINGLE_SERIES,
  layout = 'vertical',
  variant = 'grouped',
  title,
  subtitle,
  height = 300,
  colors,
  loading = false,
  emptyMessage = 'No bar chart data available.',
  showGrid = true,
  showValues = false,
  showLegend = true,
  interactiveLegend = true,
  barRadius = 5,
  exportable = false,
  exportFileName = 'bar-chart',
  headerAction,
  xAxisLabel,
  yAxisLabel,
  valueFormatter = formatCompactNumber,
  onBarClick,
  ariaLabel,
  style,
  className = '',
}: BarChartProps<T>): React.ReactElement {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hiddenKeys, setHiddenKeys] = useState<Set<string>>(new Set());
  const [tooltip, setTooltip] = useState<ChartTooltipState | null>(null);
  const [hoveredCatIndex, setHoveredCatIndex] = useState<number | null>(null);

  const visibleSeries = useMemo(
    () => series.filter((s) => !hiddenKeys.has(s.key)),
    [series, hiddenKeys]
  );

  const categories = useMemo(
    () => data.map((row) => String(row[xKey as string] ?? '')),
    [data, xKey]
  );

  // Compute numeric domain across visible series (supporting stacked sums & negative values)
  const scale = useMemo(() => {
    let minVal = 0;
    let maxVal = 0;

    if (data.length > 0 && visibleSeries.length > 0) {
      if (variant === 'stacked') {
        for (const row of data) {
          let posSum = 0;
          let negSum = 0;
          for (const s of visibleSeries) {
            const v = Number(row[s.key]) || 0;
            if (v >= 0) posSum += v;
            else negSum += v;
          }
          if (posSum > maxVal) maxVal = posSum;
          if (negSum < minVal) minVal = negSum;
        }
      } else {
        for (const row of data) {
          for (const s of visibleSeries) {
            const v = Number(row[s.key]) || 0;
            if (v > maxVal) maxVal = v;
            if (v < minVal) minVal = v;
          }
        }
      }
    }

    return computeNiceScale(minVal, maxVal, 5, true);
  }, [data, visibleSeries, variant]);

  const toggleSeries = (key: string) => {
    setHiddenKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const legendItems: ChartLegendItem[] = useMemo(
    () =>
      series.map((s, idx) => ({
        key: s.key,
        label: s.label,
        color: getSeriesColor(idx, s.color, colors),
        hidden: hiddenKeys.has(s.key),
      })),
    [series, colors, hiddenKeys]
  );

  const shouldRenderLegend = showLegend && series.length > 1;

  const isHorizontal = layout === 'horizontal';
  const padding = useMemo(
    () => ({
      top: 18,
      right: 20,
      bottom: xAxisLabel ? 46 : 34,
      left: isHorizontal ? 104 : yAxisLabel ? 64 : 52,
    }),
    [isHorizontal, xAxisLabel, yAxisLabel]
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
            onToggle={toggleSeries}
          />
        ) : undefined
      }
    >
      {(width) => {
        const plotWidth = Math.max(40, width - padding.left - padding.right);
        const plotHeight = Math.max(40, height - padding.top - padding.bottom);
        const span = scale.max - scale.min || 1;
        const zeroRatio = (0 - scale.min) / span;
        const bandCount = Math.max(1, data.length);
        const seriesCount = Math.max(1, visibleSeries.length);

        const buildCategoryTooltip = (rowIdx: number, x: number, y: number) => {
          const row = data[rowIdx];
          if (!row) return;
          const items = visibleSeries.map((s) => {
            const origIdx = series.findIndex((item) => item.key === s.key);
            const rawVal = Number(row[s.key]) || 0;
            const customColor = series.length === 1 && row.color ? String(row.color) : s.color;
            return {
              label: s.label,
              value: valueFormatter(rawVal),
              color: getSeriesColor(origIdx >= 0 ? origIdx : 0, customColor, colors),
            };
          });
          const total =
            visibleSeries.length > 1
              ? visibleSeries.reduce((acc, s) => acc + (Number(row[s.key]) || 0), 0)
              : null;

          setHoveredCatIndex(rowIdx);
          setTooltip({
            x,
            y,
            title: categories[rowIdx] || `Item ${rowIdx + 1}`,
            items,
            footer: total !== null ? `Total: ${valueFormatter(total)}` : undefined,
          });
        };

        const clearHover = () => {
          setHoveredCatIndex(null);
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
              aria-label={ariaLabel || title || 'Bar chart'}
              onMouseLeave={clearHover}
            >
              <CartesianGridAndAxes
                width={width}
                height={height}
                padding={padding}
                orientation={layout}
                showGrid={showGrid}
                numericTicks={scale.ticks}
                numericMin={scale.min}
                numericMax={scale.max}
                categories={categories}
                xAxisLabel={xAxisLabel}
                yAxisLabel={yAxisLabel}
                valueFormatter={valueFormatter}
              />

              {data.map((row, rowIdx) => {
                const isCatHovered = hoveredCatIndex === rowIdx;
                const dimmed = hoveredCatIndex !== null && !isCatHovered;

                if (isHorizontal) {
                  const bandHeight = plotHeight / bandCount;
                  const bandPad = Math.min(12, bandHeight * 0.22);
                  const usableH = Math.max(4, bandHeight - bandPad * 2);
                  const zeroX = padding.left + zeroRatio * plotWidth;
                  let posAccum = 0;
                  let negAccum = 0;

                  return (
                    <g key={`bar-row-${rowIdx}`}>
                      {/* Hover backdrop band */}
                      <rect
                        x={padding.left}
                        y={padding.top + rowIdx * bandHeight}
                        width={plotWidth}
                        height={bandHeight}
                        fill={isCatHovered ? 'var(--eg-bg-surface-hover, rgba(148, 163, 184, 0.08))' : 'transparent'}
                        onMouseMove={(e) => {
                          const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                          const relX = rect ? e.clientX - rect.left : zeroX;
                          const relY = padding.top + rowIdx * bandHeight + bandHeight / 2;
                          buildCategoryTooltip(rowIdx, relX, relY);
                        }}
                      />

                      {visibleSeries.map((s, vIdx) => {
                        const origIdx = series.findIndex((item) => item.key === s.key);
                        const val = Number(row[s.key]) || 0;
                        const barColor = getSeriesColor(
                          origIdx >= 0 ? origIdx : vIdx,
                          series.length === 1 && row.color ? String(row.color) : s.color,
                          colors
                        );

                        let barX = zeroX;
                        let barW = 0;
                        let barY = padding.top + rowIdx * bandHeight + bandPad;
                        let barH = usableH;

                        if (variant === 'stacked') {
                          const baseVal = val >= 0 ? posAccum : negAccum;
                          const nextVal = baseVal + val;
                          if (val >= 0) posAccum = nextVal;
                          else negAccum = nextVal;

                          const xStart = padding.left + ((baseVal - scale.min) / span) * plotWidth;
                          const xEnd = padding.left + ((nextVal - scale.min) / span) * plotWidth;
                          barX = Math.min(xStart, xEnd);
                          barW = Math.max(0, Math.abs(xEnd - xStart));
                        } else {
                          const slotH = usableH / seriesCount;
                          const gap = seriesCount > 1 ? Math.min(4, slotH * 0.15) : 0;
                          barH = Math.max(2, slotH - gap);
                          barY += vIdx * slotH + gap / 2;
                          const valX = padding.left + ((val - scale.min) / span) * plotWidth;
                          barX = Math.min(zeroX, valX);
                          barW = Math.max(0, Math.abs(valX - zeroX));
                        }

                        const rx = Math.min(barRadius, barW / 2, barH / 2);

                        return (
                          <g key={`bar-${rowIdx}-${s.key}`}>
                            <rect
                              x={barX}
                              y={barY}
                              width={barW}
                              height={barH}
                              rx={rx}
                              ry={rx}
                              fill={barColor}
                              opacity={dimmed ? 0.45 : 1}
                              className="eg-chart-interactive"
                              style={{ cursor: onBarClick ? 'pointer' : 'default' }}
                              tabIndex={onBarClick ? 0 : undefined}
                              role={onBarClick ? 'button' : undefined}
                              aria-label={`${categories[rowIdx]} ${s.label}: ${valueFormatter(val)}`}
                              onMouseMove={(e) => {
                                const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                                const relX = rect ? e.clientX - rect.left : barX + barW;
                                buildCategoryTooltip(rowIdx, relX, barY);
                              }}
                              onFocus={() => buildCategoryTooltip(rowIdx, barX + barW, barY)}
                              onBlur={clearHover}
                              onClick={() => onBarClick?.(row, s.key, rowIdx)}
                              onKeyDown={(e) => {
                                if (onBarClick && (e.key === 'Enter' || e.key === ' ')) {
                                  e.preventDefault();
                                  onBarClick(row, s.key, rowIdx);
                                }
                              }}
                            />
                            {showValues && barW > 0 && variant === 'grouped' && (
                              <text
                                x={val >= 0 ? barX + barW + 6 : barX - 6}
                                y={barY + barH / 2}
                                dy="0.35em"
                                textAnchor={val >= 0 ? 'start' : 'end'}
                                className="eg-chart-value-label"
                              >
                                {valueFormatter(val)}
                              </text>
                            )}
                          </g>
                        );
                      })}
                    </g>
                  );
                }

                // Vertical layout
                const bandWidth = plotWidth / bandCount;
                const bandPad = Math.min(18, bandWidth * 0.22);
                const usableW = Math.max(4, bandWidth - bandPad * 2);
                const zeroY = padding.top + plotHeight - zeroRatio * plotHeight;
                let posAccum = 0;
                let negAccum = 0;

                return (
                  <g key={`bar-col-${rowIdx}`}>
                    <rect
                      x={padding.left + rowIdx * bandWidth}
                      y={padding.top}
                      width={bandWidth}
                      height={plotHeight}
                      fill={isCatHovered ? 'var(--eg-bg-surface-hover, rgba(148, 163, 184, 0.08))' : 'transparent'}
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                        const relX = padding.left + rowIdx * bandWidth + bandWidth / 2;
                        const relY = rect ? e.clientY - rect.top : padding.top + 40;
                        buildCategoryTooltip(rowIdx, relX, relY);
                      }}
                    />

                    {visibleSeries.map((s, vIdx) => {
                      const origIdx = series.findIndex((item) => item.key === s.key);
                      const val = Number(row[s.key]) || 0;
                      const barColor = getSeriesColor(
                        origIdx >= 0 ? origIdx : vIdx,
                        series.length === 1 && row.color ? String(row.color) : s.color,
                        colors
                      );

                      let barX = padding.left + rowIdx * bandWidth + bandPad;
                      let barW = usableW;
                      let barY = zeroY;
                      let barH = 0;

                      if (variant === 'stacked') {
                        const baseVal = val >= 0 ? posAccum : negAccum;
                        const nextVal = baseVal + val;
                        if (val >= 0) posAccum = nextVal;
                        else negAccum = nextVal;

                        const yStart = padding.top + plotHeight - ((baseVal - scale.min) / span) * plotHeight;
                        const yEnd = padding.top + plotHeight - ((nextVal - scale.min) / span) * plotHeight;
                        barY = Math.min(yStart, yEnd);
                        barH = Math.max(0, Math.abs(yStart - yEnd));
                      } else {
                        const slotW = usableW / seriesCount;
                        const gap = seriesCount > 1 ? Math.min(5, slotW * 0.16) : 0;
                        barW = Math.max(2, slotW - gap);
                        barX += vIdx * slotW + gap / 2;
                        const valY = padding.top + plotHeight - ((val - scale.min) / span) * plotHeight;
                        barY = Math.min(zeroY, valY);
                        barH = Math.max(0, Math.abs(zeroY - valY));
                      }

                      const rx = Math.min(barRadius, barW / 2, barH / 2);

                      return (
                        <g key={`bar-${rowIdx}-${s.key}`}>
                          <rect
                            x={barX}
                            y={barY}
                            width={barW}
                            height={barH}
                            rx={rx}
                            ry={rx}
                            fill={barColor}
                            opacity={dimmed ? 0.45 : 1}
                            className="eg-chart-interactive"
                            style={{ cursor: onBarClick ? 'pointer' : 'default' }}
                            tabIndex={onBarClick ? 0 : undefined}
                            role={onBarClick ? 'button' : undefined}
                            aria-label={`${categories[rowIdx]} ${s.label}: ${valueFormatter(val)}`}
                            onMouseMove={() => buildCategoryTooltip(rowIdx, barX + barW / 2, barY)}
                            onFocus={() => buildCategoryTooltip(rowIdx, barX + barW / 2, barY)}
                            onBlur={clearHover}
                            onClick={() => onBarClick?.(row, s.key, rowIdx)}
                            onKeyDown={(e) => {
                              if (onBarClick && (e.key === 'Enter' || e.key === ' ')) {
                                e.preventDefault();
                                onBarClick(row, s.key, rowIdx);
                              }
                            }}
                          />
                          {showValues && barH > 0 && variant === 'grouped' && (
                            <text
                              x={barX + barW / 2}
                              y={val >= 0 ? barY - 6 : barY + barH + 12}
                              textAnchor="middle"
                              className="eg-chart-value-label"
                            >
                              {valueFormatter(val)}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>

            <ChartTooltip tooltip={tooltip} containerWidth={width} />
          </>
        );
      }}
    </ChartContainer>
  );
}
