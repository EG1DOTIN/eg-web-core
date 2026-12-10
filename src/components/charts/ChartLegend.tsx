import React from 'react';
import { ChartLegendItem } from './types';
import './Charts.css';

export interface ChartLegendProps {
  /** Legend entries to render */
  items: ChartLegendItem[];
  /** Enable click/keyboard series visibility toggling (default: true) */
  interactive?: boolean;
  /** Toggle callback invoked with item key */
  onToggle?: (key: string) => void;
}

/**
 * Interactive chart legend supporting series/slice show-hide toggling and keyboard navigation.
 *
 * @param props - ChartLegendProps configuration
 * @returns Legend bar component
 *
 * @example
 * ```tsx
 * <ChartLegend
 *   items={[{ key: 'desktop', label: 'Desktop', color: '#10b981' }]}
 *   onToggle={(key) => toggleSeries(key)}
 * />
 * ```
 */
export const ChartLegend: React.FC<ChartLegendProps> = ({
  items,
  interactive = true,
  onToggle,
}) => {
  if (items.length === 0) return null;

  return (
    <div className="eg-chart-legend" role="list" aria-label="Chart legend">
      {items.map((item) => {
        const isInteractive = interactive && Boolean(onToggle);
        if (!isInteractive) {
          return (
            <div
              key={item.key}
              role="listitem"
              className="eg-chart-legend-item eg-chart-legend-item--static"
            >
              <span
                className="eg-chart-legend-swatch"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.label}</span>
            </div>
          );
        }

        return (
          <button
            key={item.key}
            type="button"
            className={`eg-chart-legend-item ${item.hidden ? 'eg-chart-legend-item--hidden' : ''}`.trim()}
            onClick={() => onToggle?.(item.key)}
            aria-pressed={!item.hidden}
            title={item.hidden ? `Show ${item.label}` : `Hide ${item.label}`}
          >
            <span
              className="eg-chart-legend-swatch"
              style={{ backgroundColor: item.color }}
            />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
