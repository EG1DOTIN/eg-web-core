import { useEffect, useState } from 'react';
import type { HistogramBin } from './types';

/**
 * Default theme-aware color palette mapped to EG-Web-Core design tokens.
 */
export const DEFAULT_CHART_COLORS: string[] = [
  'var(--eg-color-primary, #10b981)',
  'var(--eg-color-sky, #38bdf8)',
  'var(--eg-color-amber, #f59e0b)',
  'var(--eg-color-indigo, #6366f1)',
  'var(--eg-color-crimson, #ef4444)',
  '#14b8a6',
  '#ec4899',
  '#8b5cf6',
];

/**
 * Resolves the color for a series or slice using an optional explicit color, custom palette, or default tokens.
 *
 * @param index - Zero-based series or slice index
 * @param explicitColor - Optional item-level color override
 * @param customPalette - Optional chart-level color palette
 * @returns Resolved CSS color string
 */
export function getSeriesColor(
  index: number,
  explicitColor?: string,
  customPalette?: string[]
): string {
  if (explicitColor) return explicitColor;
  const palette = customPalette && customPalette.length > 0 ? customPalette : DEFAULT_CHART_COLORS;
  return palette[index % palette.length];
}

/**
 * Computed nice numeric axis scale with clean tick intervals.
 */
export interface NiceScaleResult {
  min: number;
  max: number;
  step: number;
  ticks: number[];
}

/**
 * Computes human-friendly axis bounds and tick values for numeric scales.
 *
 * @param rawMin - Minimum numeric value in dataset
 * @param rawMax - Maximum numeric value in dataset
 * @param maxTicks - Target maximum number of ticks (default: 5)
 * @param includeZero - Whether non-negative datasets should anchor at 0 (default: true)
 * @returns Scale bounds, step size, and ordered tick array
 */
export function computeNiceScale(
  rawMin: number,
  rawMax: number,
  maxTicks = 5,
  includeZero = true
): NiceScaleResult {
  let minVal = Number.isFinite(rawMin) ? rawMin : 0;
  let maxVal = Number.isFinite(rawMax) ? rawMax : 10;

  if (includeZero) {
    if (minVal > 0) minVal = 0;
    if (maxVal < 0) maxVal = 0;
  }

  if (minVal === maxVal) {
    if (minVal === 0) {
      maxVal = 10;
    } else if (minVal > 0) {
      minVal = includeZero ? 0 : minVal * 0.8;
      maxVal = maxVal * 1.2;
    } else {
      minVal = minVal * 1.2;
      maxVal = includeZero ? 0 : maxVal * 0.8;
    }
  }

  const range = niceNumber(maxVal - minVal, false);
  const tickCount = Math.max(2, maxTicks);
  const step = niceNumber(range / (tickCount - 1), true);
  const niceMin = Math.floor(minVal / step) * step;
  const niceMax = Math.ceil(maxVal / step) * step;

  const ticks: number[] = [];
  // Guard loop iterations against floating-point drift
  const steps = Math.min(20, Math.round((niceMax - niceMin) / step));
  for (let i = 0; i <= steps; i++) {
    const val = Number((niceMin + i * step).toFixed(10));
    ticks.push(Object.is(val, -0) ? 0 : val);
  }

  return {
    min: niceMin,
    max: ticks[ticks.length - 1] ?? niceMax,
    step,
    ticks,
  };
}

function niceNumber(range: number, round: boolean): number {
  const safeRange = range <= 0 ? 1 : range;
  const exponent = Math.floor(Math.log10(safeRange));
  const fraction = safeRange / Math.pow(10, exponent);
  let niceFraction: number;

  if (round) {
    if (fraction < 1.5) niceFraction = 1;
    else if (fraction < 3) niceFraction = 2;
    else if (fraction < 7) niceFraction = 5;
    else niceFraction = 10;
  } else {
    if (fraction <= 1) niceFraction = 1;
    else if (fraction <= 2) niceFraction = 2;
    else if (fraction <= 5) niceFraction = 5;
    else niceFraction = 10;
  }

  return niceFraction * Math.pow(10, exponent);
}

/**
 * Formats numbers cleanly for chart axes and value labels (e.g., 1250 -> 1.25K).
 *
 * @param value - Numeric value to format
 * @returns Compact human-readable numeric string
 */
export function formatCompactNumber(value: number): string {
  if (!Number.isFinite(value)) return '0';
  const abs = Math.abs(value);
  if (abs >= 1_000_000_000) return `${trimTrailingZeros((value / 1_000_000_000).toFixed(2))}B`;
  if (abs >= 1_000_000) return `${trimTrailingZeros((value / 1_000_000).toFixed(2))}M`;
  if (abs >= 10_000) return `${trimTrailingZeros((value / 1_000).toFixed(1))}K`;
  if (Number.isInteger(value)) return value.toLocaleString();
  return trimTrailingZeros(value.toFixed(2));
}

function trimTrailingZeros(str: string): string {
  return str.replace(/\.0+$|(\.\d*[1-9])0+$/, '$1');
}

/**
 * Builds an SVG path string (`d`) from Cartesian coordinates using either linear segments or smooth cubic curves.
 *
 * @param points - Ordered array of `{ x, y }` coordinates
 * @param smooth - Whether to apply smooth Catmull-Rom cubic bezier interpolation
 * @returns SVG path `d` attribute string
 */
export function buildLinePath(points: Array<{ x: number; y: number }>, smooth = true): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

  if (!smooth || points.length === 2) {
    return points
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
      .join(' ');
  }

  // Monotone-friendly tension Catmull-Rom to Bezier conversion
  const tension = 0.2;
  let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = p1.y + (p2.y - p0.y) * tension;
    const cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = p2.y - (p3.y - p1.y) * tension;

    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return path;
}

/**
 * Converts polar coordinates (degrees clockwise from 12 o'clock) into Cartesian coordinates.
 */
export function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleInDegrees: number
): { x: number; y: number } {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  };
}

/**
 * Generates an SVG path for a pie or donut sector between `startAngle` and `endAngle` (in degrees).
 * Handles near-full 360-degree circles cleanly by splitting into two 180-degree arcs.
 */
export function describeArcSector(
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  startAngle: number,
  endAngle: number
): string {
  const sweep = endAngle - startAngle;
  if (sweep <= 0) return '';

  // Full-circle single slice case
  if (sweep >= 359.99) {
    const midAngle = startAngle + 180;
    const outer1 = polarToCartesian(cx, cy, outerRadius, startAngle);
    const outer2 = polarToCartesian(cx, cy, outerRadius, midAngle);
    if (innerRadius <= 0) {
      return [
        `M ${outer1.x.toFixed(2)} ${outer1.y.toFixed(2)}`,
        `A ${outerRadius} ${outerRadius} 0 1 1 ${outer2.x.toFixed(2)} ${outer2.y.toFixed(2)}`,
        `A ${outerRadius} ${outerRadius} 0 1 1 ${outer1.x.toFixed(2)} ${outer1.y.toFixed(2)}`,
        'Z',
      ].join(' ');
    }
    const inner1 = polarToCartesian(cx, cy, innerRadius, startAngle);
    const inner2 = polarToCartesian(cx, cy, innerRadius, midAngle);
    return [
      `M ${outer1.x.toFixed(2)} ${outer1.y.toFixed(2)}`,
      `A ${outerRadius} ${outerRadius} 0 1 1 ${outer2.x.toFixed(2)} ${outer2.y.toFixed(2)}`,
      `A ${outerRadius} ${outerRadius} 0 1 1 ${outer1.x.toFixed(2)} ${outer1.y.toFixed(2)}`,
      `M ${inner1.x.toFixed(2)} ${inner1.y.toFixed(2)}`,
      `A ${innerRadius} ${innerRadius} 0 1 0 ${inner2.x.toFixed(2)} ${inner2.y.toFixed(2)}`,
      `A ${innerRadius} ${innerRadius} 0 1 0 ${inner1.x.toFixed(2)} ${inner1.y.toFixed(2)}`,
      'Z',
    ].join(' ');
  }

  const startOuter = polarToCartesian(cx, cy, outerRadius, startAngle);
  const endOuter = polarToCartesian(cx, cy, outerRadius, endAngle);
  const largeArcFlag = sweep > 180 ? 1 : 0;

  if (innerRadius <= 0) {
    return [
      `M ${cx.toFixed(2)} ${cy.toFixed(2)}`,
      `L ${startOuter.x.toFixed(2)} ${startOuter.y.toFixed(2)}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endOuter.x.toFixed(2)} ${endOuter.y.toFixed(2)}`,
      'Z',
    ].join(' ');
  }

  const startInner = polarToCartesian(cx, cy, innerRadius, endAngle);
  const endInner = polarToCartesian(cx, cy, innerRadius, startAngle);

  return [
    `M ${startOuter.x.toFixed(2)} ${startOuter.y.toFixed(2)}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endOuter.x.toFixed(2)} ${endOuter.y.toFixed(2)}`,
    `L ${startInner.x.toFixed(2)} ${startInner.y.toFixed(2)}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${endInner.x.toFixed(2)} ${endInner.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

/**
 * Resolves CSS custom properties inside a cloned SVG node so downloaded SVG/PNG exports preserve active theme colors.
 */
function resolveSvgCssVariables(sourceSvg: SVGSVGElement): SVGSVGElement {
  const clone = sourceSvg.cloneNode(true) as SVGSVGElement;
  const rootStyles = getComputedStyle(document.documentElement);
  const resolveValue = (val: string | null): string | null => {
    if (!val || !val.includes('var(')) return val;
    return val.replace(/var\(\s*(--[^,\s)]+)\s*(?:,\s*([^)]+))?\)/g, (_m, varName, fallback) => {
      const computed = rootStyles.getPropertyValue(varName).trim();
      return computed || (fallback ? fallback.trim() : '#64748b');
    });
  };

  const attrsToResolve = ['fill', 'stroke', 'color', 'stop-color'];
  const allElements = [clone, ...Array.from(clone.querySelectorAll('*'))];
  for (const el of allElements) {
    for (const attr of attrsToResolve) {
      const val = el.getAttribute(attr);
      const resolved = resolveValue(val);
      if (resolved !== null && resolved !== val) {
        el.setAttribute(attr, resolved);
      }
    }
    const inlineStyle = el.getAttribute('style');
    if (inlineStyle) {
      const resolvedStyle = resolveValue(inlineStyle);
      if (resolvedStyle !== null) {
        el.setAttribute('style', resolvedStyle);
      }
    }
  }

  const bgSurface = rootStyles.getPropertyValue('--eg-bg-surface').trim() || '#ffffff';
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.style.background = bgSurface;
  return clone;
}

/**
 * Downloads a chart SVG element as either `.svg` or `.png`.
 *
 * @param svgElement - Target SVG element to export
 * @param format - Output format ('svg' or 'png')
 * @param fileName - Download file base name (without extension)
 */
export function exportSvgChart(
  svgElement: SVGSVGElement | null,
  format: 'svg' | 'png',
  fileName = 'chart'
): void {
  if (!svgElement) return;
  const resolvedSvg = resolveSvgCssVariables(svgElement);
  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(resolvedSvg);
  const safeBase = fileName.replace(/[^a-zA-Z0-9_-]+/g, '_') || 'chart';

  if (format === 'svg') {
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    triggerDownload(blob, `${safeBase}.svg`);
    return;
  }

  const rect = svgElement.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width || 640));
  const height = Math.max(1, Math.round(rect.height || 320));
  const scale = 2; // Retina crispness

  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const rootStyles = getComputedStyle(document.documentElement);
      ctx.fillStyle = rootStyles.getPropertyValue('--eg-bg-surface').trim() || '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob((pngBlob) => {
        if (pngBlob) triggerDownload(pngBlob, `${safeBase}.png`);
        URL.revokeObjectURL(url);
      }, 'image/png');
    } else {
      URL.revokeObjectURL(url);
    }
  };
  img.onerror = () => URL.revokeObjectURL(url);
  img.src = url;
}

function triggerDownload(blob: Blob, fullFileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fullFileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Measures an element's width reactively via ResizeObserver with strict cleanup.
 *
 * @param ref - React ref pointing to the measured container element
 * @param fallbackWidth - Initial width before measurement completes (default: 600)
 * @returns Measured container width in pixels
 */
export function useContainerWidth(
  ref: React.RefObject<HTMLElement | null>,
  fallbackWidth = 600
): number {
  const [width, setWidth] = useState<number>(fallbackWidth);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const next = Math.round(el.getBoundingClientRect().width);
      if (next > 0) {
        setWidth((prev) => (prev !== next ? next : prev));
      }
    };

    update();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => update());
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [ref]);

  return width;
}

/**
 * Result of histogram binning and descriptive statistics.
 */
export interface HistogramSummary {
  bins: HistogramBin[];
  min: number;
  max: number;
  mean: number;
  median: number;
}

/**
 * Bins raw numeric values into histogram buckets and computes mean & median.
 *
 * @param rawValues - Array of numeric observations
 * @param binCount - Optional explicit number of bins (defaults to Sturges' rule)
 * @param binWidth - Optional explicit bin width (overrides binCount when > 0)
 * @param formatEdge - Optional formatter for bin range labels
 * @returns Computed histogram bins and summary statistics
 */
export function computeHistogramBins(
  rawValues: number[],
  binCount?: number,
  binWidth?: number,
  formatEdge: (v: number) => string = formatCompactNumber
): HistogramSummary {
  const values = rawValues.filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
  if (values.length === 0) {
    return { bins: [], min: 0, max: 0, mean: 0, median: 0 };
  }

  const n = values.length;
  const min = values[0];
  const max = values[n - 1];
  const mean = values.reduce((acc, v) => acc + v, 0) / n;
  const median =
    n % 2 === 1 ? values[(n - 1) / 2] : (values[n / 2 - 1] + values[n / 2]) / 2;

  if (min === max) {
    const pad = Math.abs(min) > 0 ? Math.abs(min) * 0.1 : 1;
    const start = min - pad / 2;
    const end = max + pad / 2;
    return {
      bins: [
        {
          start,
          end,
          label: `${formatEdge(min)}`,
          count: n,
          percent: 100,
        },
      ],
      min: start,
      max: end,
      mean,
      median,
    };
  }

  let count = binCount && binCount > 0 ? Math.min(50, Math.round(binCount)) : Math.max(5, Math.min(20, Math.ceil(Math.log2(n) + 1)));
  let width = (max - min) / count;

  if (binWidth && binWidth > 0) {
    width = binWidth;
    count = Math.max(1, Math.min(60, Math.ceil((max - min) / width)));
  }

  const bins: HistogramBin[] = Array.from({ length: count }, (_, idx) => {
    const start = min + idx * width;
    const end = idx === count - 1 ? Math.max(max, start + width) : min + (idx + 1) * width;
    return {
      start,
      end,
      label: `${formatEdge(start)}–${formatEdge(end)}`,
      count: 0,
      percent: 0,
    };
  });

  for (const val of values) {
    let idx = Math.floor((val - min) / width);
    if (idx < 0) idx = 0;
    if (idx >= count) idx = count - 1;
    bins[idx].count += 1;
  }

  for (const b of bins) {
    b.percent = Number(((b.count / n) * 100).toFixed(1));
  }

  return {
    bins,
    min: bins[0].start,
    max: bins[bins.length - 1].end,
    mean,
    median,
  };
}

/**
 * Computes Ordinary Least Squares linear regression (`y = slope * x + intercept`) and R^2.
 */
export function computeLinearRegression(
  points: Array<{ x: number; y: number }>
): { slope: number; intercept: number; r2: number } | null {
  const valid = points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  if (valid.length < 2) return null;

  const n = valid.length;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumX2 = 0;

  for (const p of valid) {
    sumX += p.x;
    sumY += p.y;
    sumXY += p.x * p.y;
    sumX2 += p.x * p.x;
  }

  const denom = n * sumX2 - sumX * sumX;
  if (Math.abs(denom) < 1e-12) return null;

  const slope = (n * sumXY - sumX * sumY) / denom;
  const intercept = (sumY - slope * sumX) / n;
  const meanY = sumY / n;

  let ssTot = 0;
  let ssRes = 0;
  for (const p of valid) {
    const pred = slope * p.x + intercept;
    ssTot += (p.y - meanY) ** 2;
    ssRes += (p.y - pred) ** 2;
  }

  const r2 = ssTot > 0 ? 1 - ssRes / ssTot : 1;
  return { slope, intercept, r2 };
}
