import React, { useId, useMemo, useRef, useState } from 'react';
import { ChartContainer } from './ChartContainer';
import { ChartLegend } from './ChartLegend';
import { ChartTooltip } from './ChartTooltip';
import { CartesianGridAndAxes } from './CartesianGridAndAxes';
import { buildLinePath, computeNiceScale, formatCompactNumber, getSeriesColor } from './chartUtils';
import { ChartLegendItem, ChartSeries, ChartTooltipState, LineChartProps, SimpleChartDatum } from './types';

const DEFAULT_LINE_SERIES: ChartSeries[] = [{ key: 'value', label: 'Value' }];

/**
 * Responsive, theme-aware LineChart supporting single & multi-series lines,
 * smooth or linear curves, optional area fills, threshold reference lines, and crosshair hover tooltips.
 *
 * @param props - LineChartProps configuration
 * @returns Theme-aware LineChart component
 *
 * @example
 * ```tsx
 * <LineChart
 *   title="Daily Visitors"
 *   data={[
 *     { label: 'Mon', visits: 410, unique: 320 },
 *     { label: 'Tue', visits: 520, unique: 405 },
 *   ]}
 *   series={[
 *     { key: 'visits', label: 'Total Visits' },
 *     { key: 'unique', label: 'Unique Visitors' },
 *   ]}
 *   showArea
 * />
 * ```
 */
export function LineChart<T extends Record<string, any> = SimpleChartDatum>({
  data,
  xKey = 'label',
  series = DEFAULT_LINE_SERIES,
  curve = 'smooth',
  showArea = false,
  showDots = true,
  showGrid = true,
  strokeWidth = 2.5,
  referenceLines = [],
  title,
  subtitle,
  height = 300,
  colors,
  loading = false,
  emptyMessage = 'No line chart data available.',
  showLegend = true,
  interactiveLegend = true,
  exportable = false,
  exportFileName = 'line-chart',
  headerAction,
  xAxisLabel,
  yAxisLabel,
  includeZero = true,
  valueFormatter = formatCompactNumber,
  onPointClick,
  ariaLabel,
  style,
  className = '',
}: LineChartProps<T>): React.ReactElement {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hiddenKeys, setHiddenKeys] = useState<Set<string>>(new Set());
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState | null>(null);

  const visibleSeries = useMemo(
    () => series.filter((s) => !hiddenKeys.has(s.key)),
    [series, hiddenKeys]
  );

  const categories = useMemo(
    () => data.map((row) => String(row[xKey as string] ?? '')),
    [data, xKey]
  );

  const scale = useMemo(() => {
    let minVal = Infinity;
    let maxVal = -Infinity;

    for (const row of data) {
      for (const s of visibleSeries) {
        const val = Number(row[s.key]);
        if (Number.isFinite(val)) {
          if (val < minVal) minVal = val;
          if (val > maxVal) maxVal = val;
        }
      }
    }

    for (const refLine of referenceLines) {
      if (Number.isFinite(refLine.value)) {
        if (refLine.value < minVal) minVal = refLine.value;
        if (refLine.value > maxVal) maxVal = refLine.value;
      }
    }

    if (!Number.isFinite(minVal) || !Number.isFinite(maxVal)) {
      minVal = 0;
      maxVal = 10;
    }

    return computeNiceScale(minVal, maxVal, 5, includeZero);
  }, [data, visibleSeries, referenceLines, includeZero]);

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
            onToggle={toggleSeries}
          />
        ) : undefined
      }
    >
      {(width) => {
        const plotWidth = Math.max(40, width - padding.left - padding.right);
        const plotHeight = Math.max(40, height - padding.top - padding.bottom);
        const span = scale.max - scale.min || 1;
        const bandWidth = data.length > 0 ? plotWidth / data.length : plotWidth;
        const baselineY = padding.top + plotHeight;

        const getX = (idx: number) => padding.left + idx * bandWidth + bandWidth / 2;
        const getY = (val: number) =>
          padding.top + plotHeight - ((val - scale.min) / span) * plotHeight;

        const seriesPoints = visibleSeries.map((s) => {
          const origIdx = series.findIndex((item) => item.key === s.key);
          const color = getSeriesColor(origIdx >= 0 ? origIdx : 0, s.color, colors);
          const pts = data.map((row, idx) => {
            const rawVal = Number(row[s.key]) || 0;
            return { x: getX(idx), y: getY(rawVal), value: rawVal };
          });
          return { series: s, color, pts };
        });

        const activateHoverAt = (idx: number, tipY?: number) => {
          const row = data[idx];
          if (!row) return;
          const x = getX(idx);
          const items = seriesPoints.map(({ series: s, color, pts }) => ({
            label: s.label,
            value: valueFormatter(pts[idx]?.value ?? 0),
            color,
          }));
          const bestY =
            tipY ??
            Math.min(...seriesPoints.map((sp) => sp.pts[idx]?.y ?? padding.top + 30));

          setHoverIndex(idx);
          setTooltip({
            x,
            y: bestY,
            title: categories[idx] || `Point ${idx + 1}`,
            items,
          });
        };

        const clearHover = () => {
          setHoverIndex(null);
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
              aria-label={ariaLabel || title || 'Line chart'}
              onMouseLeave={clearHover}
            >
              <defs>
                {seriesPoints.map(({ series: s, color }) => (
                  <linearGradient
                    key={`grad-${s.key}`}
                    id={`eg-line-area-${uid}-${s.key}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={color} stopOpacity="0.28" />
                    <stop offset="100%" stopColor={color} stopOpacity="0.02" />
                  </linearGradient>
                ))}
              </defs>

              <CartesianGridAndAxes
                width={width}
                height={height}
                padding={padding}
                orientation="vertical"
                showGrid={showGrid}
                numericTicks={scale.ticks}
                numericMin={scale.min}
                numericMax={scale.max}
                categories={categories}
                xAxisLabel={xAxisLabel}
                yAxisLabel={yAxisLabel}
                valueFormatter={valueFormatter}
              />

              {/* Reference / Threshold Lines */}
              {referenceLines.map((refLine, rIdx) => {
                const ry = getY(refLine.value);
                const refColor = refLine.color || 'var(--eg-color-amber, #f59e0b)';
                return (
                  <g key={`ref-line-${rIdx}`}>
                    <line
                      x1={padding.left}
                      y1={ry}
                      x2={padding.left + plotWidth}
                      y2={ry}
                      stroke={refColor}
                      strokeWidth={1.5}
                      strokeDasharray={refLine.dashed !== false ? '5 4' : undefined}
                    />
                    {refLine.label && (
                      <text
                        x={padding.left + plotWidth - 4}
                        y={ry - 5}
                        textAnchor="end"
                        fill={refColor}
                        fontSize="11"
                        fontWeight="600"
                      >
                        {refLine.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Crosshair Guide Line */}
              {hoverIndex !== null && data[hoverIndex] && (
                <line
                  x1={getX(hoverIndex)}
                  y1={padding.top}
                  x2={getX(hoverIndex)}
                  y2={baselineY}
                  stroke="var(--eg-border-hover, rgba(148, 163, 184, 0.45))"
                  strokeWidth={1}
                  strokeDasharray="4 4"
                />
              )}

              {/* Area Fills + Lines */}
              {seriesPoints.map(({ series: s, color, pts }) => {
                const linePath = buildLinePath(pts, curve === 'smooth');
                const areaPath =
                  showArea && pts.length > 1
                    ? `${linePath} L ${pts[pts.length - 1].x.toFixed(2)} ${baselineY.toFixed(2)} L ${pts[0].x.toFixed(2)} ${baselineY.toFixed(2)} Z`
                    : '';

                return (
                  <g key={`series-${s.key}`}>
                    {showArea && areaPath && (
                      <path
                        d={areaPath}
                        fill={`url(#eg-line-area-${uid}-${s.key})`}
                        stroke="none"
                      />
                    )}
                    <path
                      d={linePath}
                      fill="none"
                      stroke={color}
                      strokeWidth={strokeWidth}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={s.dashed ? '6 4' : undefined}
                    />
                  </g>
                );
              })}

              {/* Invisible Hit Columns for Smooth Crosshair Scrubbing */}
              {data.map((_, idx) => (
                <rect
                  key={`hit-${idx}`}
                  x={padding.left + idx * bandWidth}
                  y={padding.top}
                  width={bandWidth}
                  height={plotHeight}
                  fill="transparent"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                    const relY = rect ? e.clientY - rect.top : undefined;
                    activateHoverAt(idx, relY);
                  }}
                />
              ))}

              {/* Interactive Data Point Markers */}
              {seriesPoints.map(({ series: s, color, pts }) =>
                pts.map((pt, idx) => {
                  const isActive = hoverIndex === idx;
                  if (!showDots && !isActive) return null;
                  return (
                    <circle
                      key={`dot-${s.key}-${idx}`}
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 5.5 : 3.5}
                      fill={isActive ? color : 'var(--eg-bg-surface, #ffffff)'}
                      stroke={color}
                      strokeWidth={2}
                      className="eg-chart-interactive"
                      style={{ cursor: onPointClick ? 'pointer' : 'default' }}
                      tabIndex={onPointClick ? 0 : undefined}
                      role={onPointClick ? 'button' : undefined}
                      aria-label={`${categories[idx]} ${s.label}: ${valueFormatter(pt.value)}`}
                      onMouseEnter={() => activateHoverAt(idx, pt.y)}
                      onFocus={() => activateHoverAt(idx, pt.y)}
                      onBlur={clearHover}
                      onClick={() => onPointClick?.(data[idx], s.key, idx)}
                      onKeyDown={(e) => {
                        if (onPointClick && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          onPointClick(data[idx], s.key, idx);
                        }
                      }}
                    />
                  );
                })
              )}
            </svg>

            <ChartTooltip tooltip={tooltip} containerWidth={width} />
          </>
        );
      }}
    </ChartContainer>
  );
}
