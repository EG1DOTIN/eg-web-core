import React, { useMemo, useRef, useState } from 'react';
import { ChartContainer } from './ChartContainer';
import { ChartLegend } from './ChartLegend';
import { ChartTooltip } from './ChartTooltip';
import { describeArcSector, formatCompactNumber, getSeriesColor, polarToCartesian } from './chartUtils';
import { ChartLegendItem, ChartTooltipState, PieChartProps } from './types';

/**
 * Responsive, theme-aware PieChart & DonutChart supporting percentage/value slice labels,
 * optional center KPI summary slot in Donut mode, interactive legend filtering, and SVG/PNG export.
 *
 * @param props - PieChartProps configuration
 * @returns Theme-aware PieChart or DonutChart component
 *
 * @example
 * ```tsx
 * <PieChart
 *   title="Traffic by Device"
 *   variant="donut"
 *   centerValue="14.2K"
 *   centerLabel="Total Visits"
 *   data={[
 *     { label: 'Desktop', value: 8400 },
 *     { label: 'Mobile', value: 4900 },
 *     { label: 'Tablet', value: 900 },
 *   ]}
 * />
 * ```
 */
export const PieChart: React.FC<PieChartProps> = ({
  data,
  variant = 'pie',
  innerRadiusRatio,
  labelMode = 'percent',
  centerValue,
  centerLabel,
  title,
  subtitle,
  height = 300,
  colors,
  loading = false,
  emptyMessage = 'No distribution data available.',
  showLegend = true,
  interactiveLegend = true,
  exportable = false,
  exportFileName = 'pie-chart',
  headerAction,
  valueFormatter = formatCompactNumber,
  onSliceClick,
  ariaLabel,
  style,
  className = '',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set());
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState | null>(null);

  const normalizedData = useMemo(
    () =>
      data.map((d, idx) => ({
        ...d,
        sliceKey: d.id || `${d.label}-${idx}`,
        safeValue: Math.max(0, Number(d.value) || 0),
        resolvedColor: getSeriesColor(idx, d.color, colors),
      })),
    [data, colors]
  );

  const visibleSlices = useMemo(
    () => normalizedData.filter((d) => !hiddenIds.has(d.sliceKey) && d.safeValue > 0),
    [normalizedData, hiddenIds]
  );

  const totalValue = useMemo(
    () => visibleSlices.reduce((sum, item) => sum + item.safeValue, 0),
    [visibleSlices]
  );

  const toggleSlice = (key: string) => {
    setHiddenIds((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const legendItems: ChartLegendItem[] = useMemo(
    () =>
      normalizedData.map((d) => ({
        key: d.sliceKey,
        label: d.label,
        color: d.resolvedColor,
        hidden: hiddenIds.has(d.sliceKey),
      })),
    [normalizedData, hiddenIds]
  );

  const resolvedInnerRatio = useMemo(() => {
    if (typeof innerRadiusRatio === 'number') {
      return Math.min(0.85, Math.max(0, innerRadiusRatio));
    }
    return variant === 'donut' ? 0.62 : 0;
  }, [innerRadiusRatio, variant]);

  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      height={height}
      loading={loading}
      isEmpty={data.length === 0 || normalizedData.every((d) => d.safeValue <= 0)}
      emptyMessage={emptyMessage}
      exportable={exportable}
      exportFileName={exportFileName}
      headerAction={headerAction}
      svgRef={svgRef}
      style={style}
      className={className}
      legend={
        showLegend ? (
          <ChartLegend
            items={legendItems}
            interactive={interactiveLegend}
            onToggle={toggleSlice}
          />
        ) : undefined
      }
    >
      {(width) => {
        const svgSize = Math.min(width, height);
        const cx = width / 2;
        const cy = height / 2;
        const outerRadius = Math.max(36, svgSize / 2 - 22);
        const innerRadius = outerRadius * resolvedInnerRatio;

        let currentAngle = 0;
        const slices = visibleSlices.map((slice, idx) => {
          const share = totalValue > 0 ? slice.safeValue / totalValue : 0;
          const sweep = share * 360;
          const startAngle = currentAngle;
          const endAngle = currentAngle + sweep;
          const midAngle = startAngle + sweep / 2;
          currentAngle = endAngle;

          return {
            ...slice,
            idx,
            share,
            percentText: `${(share * 100).toFixed(share * 100 >= 10 ? 1 : 1)}%`,
            startAngle,
            endAngle,
            midAngle,
          };
        });

        const showCenterSlot =
          resolvedInnerRatio >= 0.4 && (centerValue !== undefined || centerLabel !== undefined);

        const activateSliceTooltip = (slice: (typeof slices)[number], x: number, y: number) => {
          setHoveredIdx(slice.idx);
          setTooltip({
            x,
            y,
            title: slice.label,
            items: [
              {
                label: 'Value',
                value: valueFormatter(slice.safeValue),
                color: slice.resolvedColor,
              },
              {
                label: 'Share',
                value: slice.percentText,
                color: slice.resolvedColor,
              },
            ],
            footer: `Total: ${valueFormatter(totalValue)}`,
          });
        };

        const clearHover = () => {
          setHoveredIdx(null);
          setTooltip(null);
        };

        return (
          <div className="eg-chart-pie-wrap">
            <svg
              ref={svgRef}
              width={width}
              height={height}
              viewBox={`0 0 ${width} ${height}`}
              className="eg-chart-svg"
              role="img"
              aria-label={ariaLabel || title || (variant === 'donut' ? 'Donut chart' : 'Pie chart')}
              onMouseLeave={clearHover}
            >
              {slices.map((slice) => {
                const isHovered = hoveredIdx === slice.idx;
                const dimmed = hoveredIdx !== null && !isHovered;
                const radiusBump = isHovered ? 5 : 0;
                const pathD = describeArcSector(
                  cx,
                  cy,
                  outerRadius + radiusBump,
                  innerRadius,
                  slice.startAngle,
                  slice.endAngle
                );

                const labelRadius =
                  innerRadius > 0
                    ? (outerRadius + innerRadius) / 2
                    : outerRadius * 0.65;
                const labelPos = polarToCartesian(cx, cy, labelRadius, slice.midAngle);
                const showSliceLabel = labelMode !== 'none' && slice.share >= 0.06;

                let labelText = slice.percentText;
                if (labelMode === 'value') labelText = valueFormatter(slice.safeValue);
                else if (labelMode === 'label') labelText = slice.label;

                return (
                  <g key={slice.sliceKey}>
                    <path
                      d={pathD}
                      fill={slice.resolvedColor}
                      stroke="var(--eg-bg-surface, #ffffff)"
                      strokeWidth={slices.length > 1 ? 2 : 0}
                      opacity={dimmed ? 0.55 : 1}
                      className="eg-chart-interactive"
                      style={{ cursor: onSliceClick ? 'pointer' : 'default' }}
                      tabIndex={onSliceClick ? 0 : undefined}
                      role={onSliceClick ? 'button' : undefined}
                      aria-label={`${slice.label}: ${valueFormatter(slice.safeValue)} (${slice.percentText})`}
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                        const relX = rect ? e.clientX - rect.left : labelPos.x;
                        const relY = rect ? e.clientY - rect.top : labelPos.y;
                        activateSliceTooltip(slice, relX, relY);
                      }}
                      onFocus={() => activateSliceTooltip(slice, labelPos.x, labelPos.y)}
                      onBlur={clearHover}
                      onClick={() => onSliceClick?.(slice, slice.idx)}
                      onKeyDown={(e) => {
                        if (onSliceClick && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          onSliceClick(slice, slice.idx);
                        }
                      }}
                    />

                    {showSliceLabel && (
                      <text
                        x={labelPos.x}
                        y={labelPos.y}
                        dy="0.35em"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="11.5"
                        fontWeight="700"
                        style={{
                          pointerEvents: 'none',
                          textShadow: '0 1px 2px rgba(0,0,0,0.45)',
                        }}
                      >
                        {labelText}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {showCenterSlot && (
              <div
                className="eg-chart-donut-center"
                style={{ maxWidth: `${Math.max(70, innerRadius * 1.75)}px` }}
              >
                {centerValue !== undefined && (
                  <div className="eg-chart-donut-center-value">{centerValue}</div>
                )}
                {centerLabel !== undefined && (
                  <div className="eg-chart-donut-center-label">{centerLabel}</div>
                )}
              </div>
            )}

            <ChartTooltip tooltip={tooltip} containerWidth={width} />
          </div>
        );
      }}
    </ChartContainer>
  );
};
