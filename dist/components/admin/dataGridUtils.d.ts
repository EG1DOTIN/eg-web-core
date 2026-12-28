import { DataGridColumn, SortType } from './DataGrid';
export type ColumnFilterType = 'text' | 'select' | 'number-range' | 'date-range';
export interface RangeFilterValue {
    min?: string;
    max?: string;
}
export type ColumnFilterValue = string | RangeFilterValue;
export interface SortDescriptor {
    key: string;
    direction: 'asc' | 'desc';
}
/**
 * Extracts the raw comparison/search value for a row and column.
 */
export declare function resolveCellValue<T>(row: T, col: DataGridColumn<T>): any;
/**
 * Compares two values based on a designated SortType.
 */
export declare function compareValues(a: any, b: any, type?: SortType): number;
/**
 * Escapes a cell value for standard CSV compatibility and neutralizes spreadsheet formula injection.
 */
export declare function formatCsvCell(val: any): string;
/**
 * Triggers a browser file download from raw string content and cleans up the object URL.
 */
export declare function downloadTextFile(content: string, mimeType: string, fileName: string): void;
/**
 * Checks whether a column filter value has an active constraint.
 */
export declare function isFilterActive(value: ColumnFilterValue | undefined): boolean;
/**
 * Formats an active column filter value for display in filter chips.
 */
export declare function formatFilterChipValue(value: ColumnFilterValue): string;
/**
 * Evaluates whether a cell value matches a column filter constraint.
 */
export declare function matchesColumnFilter(rawVal: any, filterType: ColumnFilterType | undefined, filterVal: ColumnFilterValue | undefined): boolean;
