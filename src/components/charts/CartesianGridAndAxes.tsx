import React from 'react';
import { formatCompactNumber } from './chartUtils';

export interface CartesianGridAndAxesProps {
  width: number;
  height: number;
  padding: { top: number; right: number; bottom: number; left: number };
  orientation?: 'vertical' | 'horizontal';
  showGrid?: boolean;
  numericTicks: number[];
  numericMin: number;
  numericMax: number;
  categories: string[];
  xAxisLabel?: string;
  yAxisLabel?: string;
  valueFormatter?: (value: number) => string;
}

/**
 * Internal shared Cartesian gridlines, tick labels, and axis title renderer
 * reused across BarChart and LineChart to eliminate duplicate SVG axis logic.
 */
export const CartesianGridAndAxes: React.FC<CartesianGridAndAxesProps> = ({
  width,
  height,
  padding,
  orientation = 'vertical',
  showGrid = true,
  numericTicks,
  numericMin,
  numericMax,
  categories,
  xAxisLabel,
  yAxisLabel,
  valueFormatter = formatCompactNumber,
}) => {
  const plotWidth = Math.max(10, width - padding.left - padding.right);
  const plotHeight = Math.max(10, height - padding.top - padding.bottom);
  const span = numericMax - numericMin || 1;

  // Thin out dense X-axis category labels so they never overlap
  const maxVisibleCategoryTicks = Math.max(2, Math.floor(plotWidth / 64));
  const labelStride =
    categories.length > maxVisibleCategoryTicks
      ? Math.ceil(categories.length / maxVisibleCategoryTicks)
      : 1;

  if (orientation === 'horizontal') {
    const bandHeight = categories.length > 0 ? plotHeight / categories.length : plotHeight;

    return (
      <g className="eg-chart-axes">
        {/* Vertical gridlines & bottom numeric ticks */}
        {numericTicks.map((tick) => {
          const ratio = (tick - numericMin) / span;
          const x = padding.left + ratio * plotWidth;
          return (
            <g key={`x-num-${tick}`}>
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
                {valueFormatter(tick)}
              </text>
            </g>
          );
        })}

        {/* Left category labels */}
        {categories.map((cat, idx) => {
          const y = padding.top + idx * bandHeight + bandHeight / 2;
          const shortLabel = cat.length > 14 ? `${cat.slice(0, 13)}…` : cat;
          return (
            <text
              key={`y-cat-${idx}`}
              x={padding.left - 10}
              y={y}
              dy="0.35em"
              textAnchor="end"
              className="eg-chart-axis-label"
            >
              {shortLabel}
            </text>
          );
        })}

        {/* Axis lines */}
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
      </g>
    );
  }

  // Vertical orientation (X = categories, Y = numeric ticks)
  const bandWidth = categories.length > 0 ? plotWidth / categories.length : plotWidth;

  return (
    <g className="eg-chart-axes">
      {/* Horizontal gridlines & left numeric ticks */}
      {numericTicks.map((tick) => {
        const ratio = (tick - numericMin) / span;
        const y = padding.top + plotHeight - ratio * plotHeight;
        return (
          <g key={`y-num-${tick}`}>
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
              {valueFormatter(tick)}
            </text>
          </g>
        );
      })}

      {/* Bottom category ticks */}
      {categories.map((cat, idx) => {
        if (idx % labelStride !== 0 && idx !== categories.length - 1) return null;
        const x = padding.left + idx * bandWidth + bandWidth / 2;
        const shortLabel = cat.length > 14 ? `${cat.slice(0, 13)}…` : cat;
        return (
          <text
            key={`x-cat-${idx}`}
            x={x}
            y={padding.top + plotHeight + 18}
            textAnchor="middle"
            className="eg-chart-axis-label"
          >
            {shortLabel}
          </text>
        );
      })}

      {/* Axis lines */}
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
    </g>
  );
};
