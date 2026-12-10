import React, { useId, useMemo } from 'react';
import { buildLinePath } from './chartUtils';
import { SparklineProps } from './types';

/**
 * Compact inline micro-chart (line, area, or bar) designed for embedding
 * inside KPI cards (e.g. StatCard) or DataGrid cells.
 *
 * @param props - SparklineProps configuration
 * @returns Lightweight inline SVG sparkline
 *
 * @example
 * ```tsx
 * <Sparkline data={[12, 18, 15, 24, 29, 27, 36]} variant="area" />
 * ```
 */
export const Sparkline: React.FC<SparklineProps> = ({
  data,
  variant = 'line',
  width = 120,
  height = 36,
  color = 'var(--eg-color-primary, #10b981)',
  strokeWidth = 2,
  curve = 'smooth',
  showLastDot = true,
  showMinMaxDots = false,
  ariaLabel = 'Trend sparkline',
  className = '',
  style,
}) => {
  const uid = useId().replace(/:/g, '');
  const numericWidth = typeof width === 'number' ? width : 120;
  const pad = 4;

  const geometry = useMemo(() => {
    const clean = data.filter((v) => Number.isFinite(v));
    if (clean.length === 0) return null;

    const min = Math.min(...clean);
    const max = Math.max(...clean);
    const span = max - min || 1;
    const innerW = Math.max(8, numericWidth - pad * 2);
    const innerH = Math.max(8, height - pad * 2);

    const points = clean.map((val, idx) => {
      const x =
        clean.length === 1
          ? pad + innerW / 2
          : pad + (idx / (clean.length - 1)) * innerW;
      const y = pad + innerH - ((val - min) / span) * innerH;
      return { x, y, val, idx };
    });

    const minIdx = clean.indexOf(min);
    const maxIdx = clean.indexOf(max);

    return { clean, min, max, innerW, innerH, points, minIdx, maxIdx };
  }, [data, numericWidth, height]);

  if (!geometry) {
    return null;
  }

  const { clean, points, innerW, innerH, minIdx, maxIdx } = geometry;
  const linePath = buildLinePath(points, curve === 'smooth');
  const baselineY = pad + innerH;
  const areaPath =
    points.length > 1
      ? `${linePath} L ${points[points.length - 1].x.toFixed(2)} ${baselineY.toFixed(2)} L ${points[0].x.toFixed(2)} ${baselineY.toFixed(2)} Z`
      : '';

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${numericWidth} ${height}`}
      preserveAspectRatio="none"
      className={`eg-sparkline ${className}`.trim()}
      style={{ display: 'inline-block', verticalAlign: 'middle', overflow: 'visible', ...style }}
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <linearGradient id={`eg-spark-grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {variant === 'bar' ? (
        (() => {
          const slot = innerW / clean.length;
          const gap = Math.min(2, slot * 0.2);
          const barW = Math.max(2, slot - gap);
          const minVal = Math.min(0, geometry.min);
          const span = geometry.max - minVal || 1;
          return clean.map((val, idx) => {
            const barH = Math.max(2, ((val - minVal) / span) * innerH);
            const x = pad + idx * slot + gap / 2;
            const y = pad + innerH - barH;
            return (
              <rect
                key={idx}
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx={1.5}
                fill={color}
                opacity={idx === clean.length - 1 ? 1 : 0.72}
              />
            );
          });
        })()
      ) : (
        <>
          {variant === 'area' && areaPath && (
            <path d={areaPath} fill={`url(#eg-spark-grad-${uid})`} stroke="none" />
          )}
          <path
            d={linePath}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {showMinMaxDots && points[minIdx] && (
            <circle
              cx={points[minIdx].x}
              cy={points[minIdx].y}
              r={2.8}
              fill="var(--eg-color-crimson, #ef4444)"
            />
          )}
          {showMinMaxDots && points[maxIdx] && (
            <circle
              cx={points[maxIdx].x}
              cy={points[maxIdx].y}
              r={2.8}
              fill="var(--eg-color-emerald, #00dc82)"
            />
          )}
          {showLastDot && points.length > 0 && (
            <circle
              cx={points[points.length - 1].x}
              cy={points[points.length - 1].y}
              r={3}
              fill={color}
            />
          )}
        </>
      )}
    </svg>
  );
};
