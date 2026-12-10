import { default as React } from 'react';
export interface CartesianGridAndAxesProps {
    width: number;
    height: number;
    padding: {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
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
export declare const CartesianGridAndAxes: React.FC<CartesianGridAndAxesProps>;
