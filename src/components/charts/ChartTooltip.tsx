import React from 'react';
import { ChartTooltipState } from './types';
import './Charts.css';

export interface ChartTooltipProps {
  /** Active tooltip coordinates and content */
  tooltip: ChartTooltipState | null;
  /** Width of the parent canvas container for edge-aware clamping */
  containerWidth: number;
}

/**
 * Floating theme-aware tooltip used across EG-Web-Core charts.
 * Automatically flips/clamps horizontally to avoid overflowing container bounds.
 *
 * @param props - ChartTooltipProps configuration
 * @returns Floating tooltip element or null when inactive
 *
 * @example
 * ```tsx
 * <ChartTooltip tooltip={activeTooltip} containerWidth={640} />
 * ```
 */
export const ChartTooltip: React.FC<ChartTooltipProps> = ({ tooltip, containerWidth }) => {
  if (!tooltip) return null;

  const estimatedWidth = 190;
  const preferLeft = tooltip.x + estimatedWidth + 20 > containerWidth;
  const left = preferLeft
    ? Math.max(8, tooltip.x - estimatedWidth - 12)
    : Math.min(Math.max(8, tooltip.x + 14), Math.max(8, containerWidth - estimatedWidth - 8));
  const top = Math.max(8, tooltip.y - 16);

  return (
    <div
      className="eg-chart-tooltip"
      role="status"
      aria-live="polite"
      style={{ left: `${left}px`, top: `${top}px` }}
    >
      <div className="eg-chart-tooltip-title">{tooltip.title}</div>
      <div className="eg-chart-tooltip-list">
        {tooltip.items.map((item, idx) => (
          <div key={`${item.label}-${idx}`} className="eg-chart-tooltip-row">
            <span className="eg-chart-tooltip-label-wrap">
              <span
                className="eg-chart-tooltip-dot"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.label}</span>
            </span>
            <span className="eg-chart-tooltip-value">{item.value}</span>
          </div>
        ))}
      </div>
      {tooltip.footer && <div className="eg-chart-tooltip-footer">{tooltip.footer}</div>}
    </div>
  );
};
