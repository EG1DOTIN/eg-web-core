import { default as React } from 'react';
import { ColumnFilterType, ColumnFilterValue, SortDescriptor } from './dataGridUtils';
export type SortType = 'string' | 'number' | 'date' | 'ip';
export type SortDirection = 'asc' | 'desc' | null;
export type DataGridDensity = 'compact' | 'comfortable' | 'spacious';
export type DataGridExportFormat = 'csv' | 'json';
export interface DataGridColumn<T> {
    /** Property key or identifier */
    key: string;
    /** Header label displayed in table */
    label: string;
    /** Whether the column can be clicked to sort (default: true) */
    sortable?: boolean;
    /** Data sorting comparison type (default: 'string') */
    sortType?: SortType;
    /** Custom cell rendering function */
    render?: (row: T, index: number) => React.ReactNode;
    /** Text alignment in header and cell */
    align?: 'left' | 'center' | 'right';
    /** Explicit column width (e.g. '120px', '25%') */
    width?: string;
    /** Custom extractor for sorting, filtering, copying, and searching when key is nested */
    getValue?: (row: T) => any;
    /** Enable per-column filter input in the filter header row (default: false) */
    filterable?: boolean;
    /** Column filter input type (default: 'text') */
    filterType?: ColumnFilterType;
    /** Explicit options for 'select' filterType. Auto-derived from unique column values if omitted. */
    filterOptions?: string[];
    /** Custom placeholder for text column filter input */
    filterPlaceholder?: string;
    /** Show a 1-click clipboard copy button next to the cell value (default: false) */
    copyable?: boolean;
    /** Whether this column starts hidden when columnVisibilityToggle is enabled (default: false) */
    hidden?: boolean;
    /** Horizontally pin this column to the left or right edge during horizontal scroll */
    pinned?: 'left' | 'right';
}
export interface DataGridProps<T> {
    /** Array of data records to display */
    data: T[];
    /** Column schema definitions */
    columns: DataGridColumn<T>[];
    /** Unique key extractor for each row item */
    keyExtractor?: (row: T, index: number) => string | number;
    /** Default page size (default: 15) */
    defaultPageSize?: number;
    /** Controlled page size (for server-side or external state) */
    pageSize?: number;
    /** Available page size choices (default: [10, 15, 25, 50, 100]) */
    pageSizeOptions?: number[];
    /** Controlled 1-based current page (for server-side or external state) */
    page?: number;
    /** Total record count used when manualPagination is enabled */
    totalItems?: number;
    /** Bypass client-side pagination slicing and rely on controlled page/totalItems props */
    manualPagination?: boolean;
    /** Bypass client-side sorting and delegate to onSortChange */
    manualSorting?: boolean;
    /** Bypass client-side search & column filtering and delegate to callbacks */
    manualFiltering?: boolean;
    /** Callback fired when current page changes */
    onPageChange?: (page: number) => void;
    /** Callback fired when page size changes */
    onPageSizeChange?: (pageSize: number) => void;
    /** Callback fired when active sort descriptors change */
    onSortChange?: (sorts: SortDescriptor[]) => void;
    /** Callback fired when per-column filters change */
    onFilterChange?: (filters: Record<string, ColumnFilterValue>) => void;
    /** Callback fired when global search term changes */
    onSearchChange?: (searchTerm: string) => void;
    /** Whether to show the search bar (default: true) */
    searchable?: boolean;
    /** Search placeholder text */
    searchPlaceholder?: string;
    /** Specific column keys to search. If omitted, searches all string/number columns. */
    searchKeys?: string[];
    /** Whether to show export button(s) (default: true) */
    exportable?: boolean;
    /** Supported export formats (default: ['csv']) */
    exportFormats?: DataGridExportFormat[];
    /** Download filename base or CSV filename (default: 'export.csv') */
    exportFileName?: string;
    /** Shows loading indicator */
    loading?: boolean;
    /** Message to display when no records match or array is empty */
    emptyMessage?: string;
    /** Slot for extra controls beside the search bar */
    toolbarSlot?: React.ReactNode;
    /** Row click callback */
    onRowClick?: (row: T, index: number) => void;
    /** Initial sort key */
    initialSortKey?: string;
    /** Initial sort direction (default: null) */
    initialSortDirection?: SortDirection;
    /** Enable Shift+Click multi-column sorting (default: false) */
    multiSort?: boolean;
    /** Explicitly toggle the per-column filter row (auto-enabled if any column sets filterable: true) */
    showFilterRow?: boolean;
    /** Enable row selection checkboxes (default: false) */
    selectable?: boolean;
    /** Controlled array of selected row keys */
    selectedKeys?: Array<string | number>;
    /** Uncontrolled initial selected row keys */
    defaultSelectedKeys?: Array<string | number>;
    /** Callback fired whenever selected rows change */
    onSelectionChange?: (keys: Array<string | number>, selectedRows: T[]) => void;
    /** Predicate controlling whether an individual row can be selected */
    isRowSelectable?: (row: T, index: number) => boolean;
    /** Custom action bar rendered when one or more rows are selected */
    bulkActionsSlot?: (selectedRows: T[], clearSelection: () => void) => React.ReactNode;
    /** Show a Columns popover in the toolbar to toggle column visibility (default: false) */
    columnVisibilityToggle?: boolean;
    /** Stick table header row(s) during vertical scroll (default: false) */
    stickyHeader?: boolean;
    /** Optional max height for scrollable table viewport (e.g. '420px') */
    maxHeight?: string;
    /** Row density preset (default: 'comfortable') */
    density?: DataGridDensity;
    /** Show density switcher button in toolbar (default: false) */
    densityToggle?: boolean;
    /** Optional localStorage key prefix for persisting column visibility & density */
    storageKey?: string;
    /** Render expanded detail content directly beneath a row */
    renderExpandedRow?: (row: T, index: number) => React.ReactNode;
    /** Automatically toggle row expansion when clicking anywhere on the row (default: false) */
    expandOnRowClick?: boolean;
    /** Initial expanded row keys */
    defaultExpandedKeys?: Array<string | number>;
    /** Stack table cells into labeled cards on mobile viewports <= 720px (default: false) */
    mobileCardView?: boolean;
    /** Custom wrapper style */
    style?: React.CSSProperties;
    /** Custom class name */
    className?: string;
}
/**
 * Highly performant, generic administrative DataGrid with search, per-column filtering,
 * single/multi-column sorting, row selection, bulk actions, column visibility, pinned columns,
 * sticky headers, expandable details, server-side mode, cell copy, CSV/JSON export, and mobile card view.
 *
 * @param props - DataGridProps configuration
 * @returns Fully styled administrative data table component
 *
 * @example
 * ```tsx
 * <DataGrid
 *   data={users}
 *   keyExtractor={(u) => u.id}
 *   selectable
 *   multiSort
 *   columnVisibilityToggle
 *   densityToggle
 *   stickyHeader
 *   exportFormats={['csv', 'json']}
 *   columns={[
 *     { key: 'name', label: 'User Name', sortable: true, filterable: true, pinned: 'left' },
 *     { key: 'role', label: 'Role', filterable: true, filterType: 'select' },
 *     { key: 'email', label: 'Email Address', copyable: true },
 *   ]}
 *   renderExpandedRow={(u) => <pre>{JSON.stringify(u, null, 2)}</pre>}
 * />
 * ```
 */
export declare function DataGrid<T>({ data, columns, keyExtractor, defaultPageSize, pageSize: controlledPageSize, pageSizeOptions, page: controlledPage, totalItems, manualPagination, manualSorting, manualFiltering, onPageChange, onPageSizeChange, onSortChange, onFilterChange, onSearchChange, searchable, searchPlaceholder, searchKeys, exportable, exportFormats, exportFileName, loading, emptyMessage, toolbarSlot, onRowClick, initialSortKey, initialSortDirection, multiSort, showFilterRow, selectable, selectedKeys: controlledSelectedKeys, defaultSelectedKeys, onSelectionChange, isRowSelectable, bulkActionsSlot, columnVisibilityToggle, stickyHeader, maxHeight, density: initialDensity, densityToggle, storageKey, renderExpandedRow, expandOnRowClick, defaultExpandedKeys, mobileCardView, style, className, }: DataGridProps<T>): React.ReactElement;
