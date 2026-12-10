/**
 * @file DataGrid.tsx
 * @description Highly performant, fully generic administrative DataGrid component.
 * Features:
 *   - Multi-type single or Shift+Click multi-column sorting (string, number, date, IPv4 octets).
 *   - Real-time global search & per-column filtering (text, select, number-range, date-range).
 *   - Row selection with controlled/uncontrolled state and bulk actions toolbar.
 *   - Column visibility popover, pinned columns, sticky header, density modes, and expandable rows.
 *   - Controlled/server-side pagination, sorting, and filtering hooks.
 *   - One-click cell clipboard copy, CSV/JSON export, and responsive mobileCardView.
 */

import React, { useState, useMemo, useCallback, useRef, useEffect, useId } from 'react';
import {
  ColumnFilterType,
  ColumnFilterValue,
  RangeFilterValue,
  SortDescriptor,
  compareValues,
  downloadTextFile,
  formatCsvCell,
  formatFilterChipValue,
  isFilterActive,
  matchesColumnFilter,
  resolveCellValue,
} from './dataGridUtils';
import './DataGrid.css';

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

const DENSITY_CYCLE: DataGridDensity[] = ['compact', 'comfortable', 'spacious'];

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
export function DataGrid<T>({
  data,
  columns,
  keyExtractor,
  defaultPageSize = 15,
  pageSize: controlledPageSize,
  pageSizeOptions = [10, 15, 25, 50, 100],
  page: controlledPage,
  totalItems,
  manualPagination = false,
  manualSorting = false,
  manualFiltering = false,
  onPageChange,
  onPageSizeChange,
  onSortChange,
  onFilterChange,
  onSearchChange,
  searchable = true,
  searchPlaceholder = 'Search records...',
  searchKeys,
  exportable = true,
  exportFormats = ['csv'],
  exportFileName = 'export.csv',
  loading = false,
  emptyMessage = 'No matching records found.',
  toolbarSlot,
  onRowClick,
  initialSortKey,
  initialSortDirection = null,
  multiSort = false,
  showFilterRow,
  selectable = false,
  selectedKeys: controlledSelectedKeys,
  defaultSelectedKeys = [],
  onSelectionChange,
  isRowSelectable,
  bulkActionsSlot,
  columnVisibilityToggle = false,
  stickyHeader = false,
  maxHeight,
  density: initialDensity = 'comfortable',
  densityToggle = false,
  storageKey,
  renderExpandedRow,
  expandOnRowClick = false,
  defaultExpandedKeys = [],
  mobileCardView = false,
  style,
  className = '',
}: DataGridProps<T>): React.ReactElement {
  const uid = useId();
  const pageSizeSelectId = `${uid}-pagesize`;

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortDescriptors, setSortDescriptors] = useState<SortDescriptor[]>(() =>
    initialSortKey && initialSortDirection
      ? [{ key: initialSortKey, direction: initialSortDirection }]
      : []
  );
  const [columnFilters, setColumnFilters] = useState<Record<string, ColumnFilterValue>>({});
  const [internalPageSize, setInternalPageSize] = useState<number>(defaultPageSize);
  const [internalPage, setInternalPage] = useState<number>(1);
  const [internalSelectedKeys, setInternalSelectedKeys] = useState<Array<string | number>>(
    defaultSelectedKeys
  );
  const [expandedKeys, setExpandedKeys] = useState<Set<string | number>>(
    () => new Set(defaultExpandedKeys)
  );

  // Column visibility & density state (with optional localStorage persistence)
  const [hiddenColumnKeys, setHiddenColumnKeys] = useState<Set<string>>(() => {
    const defaultHidden = columns.filter((c) => c.hidden).map((c) => c.key);
    if (storageKey) {
      try {
        const saved = localStorage.getItem(`${storageKey}::hiddenCols`);
        if (saved) return new Set(JSON.parse(saved));
      } catch {
        // Ignore storage read errors
      }
    }
    return new Set(defaultHidden);
  });

  const [density, setDensity] = useState<DataGridDensity>(() => {
    if (storageKey) {
      try {
        const saved = localStorage.getItem(`${storageKey}::density`) as DataGridDensity | null;
        if (saved && DENSITY_CYCLE.includes(saved)) return saved;
      } catch {
        // Ignore storage read errors
      }
    }
    return initialDensity;
  });

  const [colMenuOpen, setColMenuOpen] = useState<boolean>(false);
  const colMenuRef = useRef<HTMLDivElement | null>(null);
  const [copiedCellKey, setCopiedCellKey] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Close Columns popover on outside click or Escape key
  useEffect(() => {
    if (!colMenuOpen) return;

    const handleOutside = (e: MouseEvent) => {
      if (colMenuRef.current && !colMenuRef.current.contains(e.target as Node)) {
        setColMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setColMenuOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [colMenuOpen]);

  // Persist visibility & density when storageKey is set
  useEffect(() => {
    if (!storageKey) return;
    try {
      localStorage.setItem(
        `${storageKey}::hiddenCols`,
        JSON.stringify(Array.from(hiddenColumnKeys))
      );
    } catch {
      // Ignore storage write errors
    }
  }, [storageKey, hiddenColumnKeys]);

  useEffect(() => {
    if (!storageKey) return;
    try {
      localStorage.setItem(`${storageKey}::density`, density);
    } catch {
      // Ignore storage write errors
    }
  }, [storageKey, density]);

  const activePageSize = controlledPageSize ?? internalPageSize;
  const activePage = controlledPage ?? internalPage;

  const setActivePage = useCallback(
    (nextPage: number) => {
      if (controlledPage === undefined) setInternalPage(nextPage);
      onPageChange?.(nextPage);
    },
    [controlledPage, onPageChange]
  );

  const setActivePageSize = useCallback(
    (nextSize: number) => {
      if (controlledPageSize === undefined) setInternalPageSize(nextSize);
      onPageSizeChange?.(nextSize);
    },
    [controlledPageSize, onPageSizeChange]
  );

  const visibleColumns = useMemo(
    () => columns.filter((col) => !hiddenColumnKeys.has(col.key)),
    [columns, hiddenColumnKeys]
  );

  const toggleColumnVisibility = (colKey: string) => {
    setHiddenColumnKeys((prev) => {
      const next = new Set(prev);
      if (next.has(colKey)) {
        next.delete(colKey);
      } else if (columns.length - next.size > 1) {
        // Always keep at least one column visible
        next.add(colKey);
      }
      return next;
    });
  };

  // Index rows with stable keys so selection & expansion persist across sort/filter/page transitions
  const indexedRows = useMemo(
    () =>
      data.map((row, index) => ({
        row,
        index,
        key: keyExtractor ? keyExtractor(row, index) : index,
      })),
    [data, keyExtractor]
  );

  const activeSelectedKeys =
    controlledSelectedKeys !== undefined ? controlledSelectedKeys : internalSelectedKeys;
  const selectedKeySet = useMemo(() => new Set(activeSelectedKeys), [activeSelectedKeys]);

  const updateSelection = useCallback(
    (nextKeys: Array<string | number>) => {
      if (controlledSelectedKeys === undefined) {
        setInternalSelectedKeys(nextKeys);
      }
      if (onSelectionChange) {
        const nextSet = new Set(nextKeys);
        const rows = indexedRows.filter((item) => nextSet.has(item.key)).map((item) => item.row);
        onSelectionChange(nextKeys, rows);
      }
    },
    [controlledSelectedKeys, indexedRows, onSelectionChange]
  );

  const clearSelection = useCallback(() => updateSelection([]), [updateSelection]);

  const selectedRows = useMemo(
    () => indexedRows.filter((item) => selectedKeySet.has(item.key)).map((item) => item.row),
    [indexedRows, selectedKeySet]
  );

  const hasFilterableColumn = useMemo(
    () => visibleColumns.some((c) => c.filterable),
    [visibleColumns]
  );
  const renderFilterRow = showFilterRow ?? hasFilterableColumn;

  const derivedSelectOptions = useMemo(() => {
    const map: Record<string, string[]> = {};
    for (const col of columns) {
      if (col.filterable && col.filterType === 'select') {
        if (col.filterOptions && col.filterOptions.length > 0) {
          map[col.key] = col.filterOptions;
        } else {
          const unique = new Set<string>();
          for (const row of data) {
            const val = resolveCellValue(row, col);
            if (val != null && String(val).trim() !== '') {
              unique.add(String(val).trim());
            }
          }
          map[col.key] = Array.from(unique).sort((a, b) => a.localeCompare(b));
        }
      }
    }
    return map;
  }, [columns, data]);

  // 1. Global Search + Per-Column Filtering
  const filteredItems = useMemo(() => {
    if (manualFiltering) return indexedRows;
    const term = searchTerm.toLowerCase().trim();
    const activeFilterEntries = Object.entries(columnFilters).filter(([, val]) =>
      isFilterActive(val)
    );

    if (!term && activeFilterEntries.length === 0) {
      return indexedRows;
    }

    return indexedRows.filter(({ row }) => {
      if (term) {
        const matchesGlobal =
          searchKeys && searchKeys.length > 0
            ? searchKeys.some((k) => {
                const col = columns.find((c) => c.key === k);
                const val = col ? resolveCellValue(row, col) : (row as Record<string, any>)[k];
                return val != null && String(val).toLowerCase().includes(term);
              })
            : columns.some((col) => {
                const val = resolveCellValue(row, col);
                return val != null && String(val).toLowerCase().includes(term);
              });

        if (!matchesGlobal) return false;
      }

      for (const [colKey, filterVal] of activeFilterEntries) {
        const col = columns.find((c) => c.key === colKey);
        if (!col) continue;
        const val = resolveCellValue(row, col);
        if (!matchesColumnFilter(val, col.filterType || 'text', filterVal)) {
          return false;
        }
      }

      return true;
    });
  }, [manualFiltering, indexedRows, searchTerm, searchKeys, columns, columnFilters]);

  // 2. Single or Multi-Column Sorting
  const sortedItems = useMemo(() => {
    if (manualSorting || sortDescriptors.length === 0) return filteredItems;

    return [...filteredItems].sort((a, b) => {
      for (const desc of sortDescriptors) {
        const col = columns.find((c) => c.key === desc.key);
        const valA = col ? resolveCellValue(a.row, col) : (a.row as Record<string, any>)[desc.key];
        const valB = col ? resolveCellValue(b.row, col) : (b.row as Record<string, any>)[desc.key];
        const res = compareValues(valA, valB, col?.sortType || 'string');
        if (res !== 0) {
          return desc.direction === 'desc' ? -res : res;
        }
      }
      return 0;
    });
  }, [manualSorting, filteredItems, sortDescriptors, columns]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchTerm(val);
    onSearchChange?.(val);
    setActivePage(1);
  };

  const handleColumnFilterChange = (colKey: string, nextVal: ColumnFilterValue) => {
    setColumnFilters((prev) => {
      const next = { ...prev, [colKey]: nextVal };
      onFilterChange?.(next);
      return next;
    });
    setActivePage(1);
  };

  const clearColumnFilter = (colKey: string) => {
    setColumnFilters((prev) => {
      const next = { ...prev };
      delete next[colKey];
      onFilterChange?.(next);
      return next;
    });
    setActivePage(1);
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setColumnFilters({});
    onSearchChange?.('');
    onFilterChange?.({});
    setActivePage(1);
  };

  const handleSort = (key: string, shiftKey = false) => {
    setSortDescriptors((prev) => {
      const existingIdx = prev.findIndex((s) => s.key === key);
      const existing = existingIdx >= 0 ? prev[existingIdx] : null;

      let nextDir: 'asc' | 'desc' | null = 'asc';
      if (existing) {
        nextDir = existing.direction === 'asc' ? 'desc' : null;
      }

      let nextSorts: SortDescriptor[];
      if (multiSort && shiftKey) {
        if (existingIdx >= 0) {
          nextSorts =
            nextDir === null
              ? prev.filter((s) => s.key !== key)
              : prev.map((s) => (s.key === key ? { ...s, direction: nextDir } : s));
        } else {
          nextSorts = [...prev, { key, direction: 'asc' }];
        }
      } else {
        nextSorts = nextDir ? [{ key, direction: nextDir }] : [];
      }

      onSortChange?.(nextSorts);
      return nextSorts;
    });
    setActivePage(1);
  };

  // 3. Pagination Slicing
  const totalEntries = manualPagination ? (totalItems ?? sortedItems.length) : sortedItems.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / activePageSize));
  const safePage = Math.min(Math.max(1, activePage), totalPages);

  const paginatedItems = useMemo(() => {
    if (manualPagination) return sortedItems;
    const startIndex = (safePage - 1) * activePageSize;
    return sortedItems.slice(startIndex, startIndex + activePageSize);
  }, [manualPagination, sortedItems, safePage, activePageSize]);

  const startIndexDisplay = totalEntries === 0 ? 0 : (safePage - 1) * activePageSize + 1;
  const endIndexDisplay = Math.min(safePage * activePageSize, totalEntries);

  // Page selection state
  const selectablePageItems = useMemo(
    () =>
      paginatedItems.filter((item) =>
        isRowSelectable ? isRowSelectable(item.row, item.index) : true
      ),
    [paginatedItems, isRowSelectable]
  );

  const allPageSelected =
    selectablePageItems.length > 0 &&
    selectablePageItems.every((item) => selectedKeySet.has(item.key));

  const somePageSelected =
    !allPageSelected &&
    selectablePageItems.some((item) => selectedKeySet.has(item.key));

  const toggleSelectAllOnPage = () => {
    const pageKeySet = new Set(selectablePageItems.map((item) => item.key));
    if (allPageSelected) {
      updateSelection(activeSelectedKeys.filter((k) => !pageKeySet.has(k)));
    } else {
      const merged = new Set(activeSelectedKeys);
      pageKeySet.forEach((k) => merged.add(k));
      updateSelection(Array.from(merged));
    }
  };

  const toggleSelectRow = (rowKey: string | number) => {
    if (selectedKeySet.has(rowKey)) {
      updateSelection(activeSelectedKeys.filter((k) => k !== rowKey));
    } else {
      updateSelection([...activeSelectedKeys, rowKey]);
    }
  };

  const toggleExpandRow = (rowKey: string | number) => {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(rowKey)) next.delete(rowKey);
      else next.add(rowKey);
      return next;
    });
  };

  // Copy cell value handler
  const handleCopyCell = useCallback((cellId: string, rawVal: any) => {
    if (rawVal == null) return;
    const text = String(rawVal);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).catch(() => undefined);
    }
    setCopiedCellKey(cellId);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedCellKey(null);
    }, 1400);
  }, []);

  // 4. CSV / JSON Export Handler
  const handleExport = useCallback(
    (format: DataGridExportFormat) => {
      const rowsToExport =
        selectable && selectedRows.length > 0
          ? selectedRows
          : sortedItems.map((item) => item.row);

      if (rowsToExport.length === 0) return;

      const baseName = exportFileName.replace(/\.(csv|json)$/i, '') || 'export';

      if (format === 'json') {
        const jsonRows = rowsToExport.map((row) => {
          const obj: Record<string, any> = {};
          for (const col of visibleColumns) {
            obj[col.key] = resolveCellValue(row, col);
          }
          return obj;
        });
        downloadTextFile(
          JSON.stringify(jsonRows, null, 2),
          'application/json;charset=utf-8;',
          `${baseName}.json`
        );
        return;
      }

      const headers = visibleColumns.map((col) => formatCsvCell(col.label)).join(',');
      const rows = rowsToExport.map((row) =>
        visibleColumns.map((col) => formatCsvCell(resolveCellValue(row, col))).join(',')
      );
      const csvContent = '\uFEFF' + [headers, ...rows].join('\r\n');
      downloadTextFile(csvContent, 'text/csv;charset=utf-8;', `${baseName}.csv`);
    },
    [selectable, selectedRows, sortedItems, visibleColumns, exportFileName]
  );

  const activeFilterChips = useMemo(
    () =>
      Object.entries(columnFilters)
        .filter(([, val]) => isFilterActive(val))
        .map(([key, val]) => ({
          key,
          label: columns.find((c) => c.key === key)?.label || key,
          valueText: formatFilterChipValue(val),
        })),
    [columnFilters, columns]
  );

  const hasExpandColumn = Boolean(renderExpandedRow);
  const hasPinnedLeft = useMemo(
    () => visibleColumns.some((c) => c.pinned === 'left'),
    [visibleColumns]
  );
  const totalColCount = visibleColumns.length + (selectable ? 1 : 0) + (hasExpandColumn ? 1 : 0);
  const pinnedLeftStartOffset = (hasExpandColumn ? 44 : 0) + (selectable ? 48 : 0);

  const containerClasses = [
    'eg-datagrid-container',
    stickyHeader ? 'eg-datagrid-container--sticky' : '',
    `eg-datagrid-container--${density}`,
    mobileCardView ? 'eg-datagrid-container--mobile-cards' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={containerClasses} style={style}>
      {/* Top Toolbar */}
      <div className="eg-datagrid-toolbar">
        <div className="eg-datagrid-toolbar-left">
          {searchable && (
            <div className="eg-datagrid-search-wrap">
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearchChange}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="eg-datagrid-search-input"
              />
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="eg-datagrid-search-icon"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              {searchTerm && (
                <button
                  type="button"
                  className="eg-datagrid-search-clear"
                  onClick={() => {
                    setSearchTerm('');
                    onSearchChange?.('');
                    setActivePage(1);
                  }}
                  aria-label="Clear search"
                  title="Clear search"
                >
                  ×
                </button>
              )}
            </div>
          )}
          {toolbarSlot}
        </div>

        <div className="eg-datagrid-toolbar-right">
          {densityToggle && (
            <button
              type="button"
              className="eg-datagrid-btn"
              onClick={() => {
                const nextIdx = (DENSITY_CYCLE.indexOf(density) + 1) % DENSITY_CYCLE.length;
                setDensity(DENSITY_CYCLE[nextIdx]);
              }}
              title={`Row density: ${density} (click to cycle)`}
              aria-label={`Row density: ${density}`}
            >
              Density: {density.charAt(0).toUpperCase() + density.slice(1)}
            </button>
          )}

          {columnVisibilityToggle && (
            <div className="eg-datagrid-popover-wrap" ref={colMenuRef}>
              <button
                type="button"
                className="eg-datagrid-btn"
                onClick={() => setColMenuOpen((prev) => !prev)}
                aria-expanded={colMenuOpen}
                aria-haspopup="menu"
              >
                Columns ({visibleColumns.length}/{columns.length})
              </button>

              {colMenuOpen && (
                <div className="eg-datagrid-popover" role="menu" aria-label="Toggle visible columns">
                  <div className="eg-datagrid-popover-title">Visible Columns</div>
                  {columns.map((col) => {
                    const isVisible = !hiddenColumnKeys.has(col.key);
                    const isOnlyVisible = isVisible && visibleColumns.length <= 1;
                    return (
                      <label key={col.key} className="eg-datagrid-popover-item">
                        <input
                          type="checkbox"
                          className="eg-datagrid-checkbox"
                          checked={isVisible}
                          disabled={isOnlyVisible}
                          onChange={() => toggleColumnVisibility(col.key)}
                        />
                        <span>{col.label}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div className="eg-datagrid-pagesize">
            <label htmlFor={pageSizeSelectId}>Show:</label>
            <select
              id={pageSizeSelectId}
              value={activePageSize}
              onChange={(e) => {
                setActivePageSize(Number(e.target.value));
                setActivePage(1);
              }}
              aria-label="Rows per page"
              className="eg-datagrid-select"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          {exportable &&
            exportFormats.map((fmt) => {
              const labelFmt = fmt.toUpperCase();
              const isSelectedScope = selectable && selectedRows.length > 0;
              return (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => handleExport(fmt)}
                  disabled={sortedItems.length === 0}
                  className="eg-datagrid-btn"
                  title={
                    isSelectedScope
                      ? `Export ${selectedRows.length} selected rows as ${labelFmt}`
                      : `Export matching rows as ${labelFmt}`
                  }
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>
                    {isSelectedScope
                      ? `Export ${labelFmt} (${selectedRows.length})`
                      : `Export ${labelFmt}`}
                  </span>
                </button>
              );
            })}
        </div>
      </div>

      {/* Bulk Selection Actions Bar */}
      {selectable && selectedRows.length > 0 && (
        <div className="eg-datagrid-bulkbar" role="region" aria-label="Bulk selection actions">
          <div className="eg-datagrid-bulkbar-info">
            <span>
              {selectedRows.length} {selectedRows.length === 1 ? 'row' : 'rows'} selected
            </span>
            <button
              type="button"
              onClick={clearSelection}
              className="eg-datagrid-btn eg-datagrid-btn--sm"
            >
              Clear selection
            </button>
          </div>
          {bulkActionsSlot && (
            <div className="eg-datagrid-bulkbar-actions">
              {bulkActionsSlot(selectedRows, clearSelection)}
            </div>
          )}
        </div>
      )}

      {/* Active Filter Chips Bar */}
      {(activeFilterChips.length > 0 || searchTerm.trim().length > 0) && (
        <div className="eg-datagrid-filterchips" role="region" aria-label="Active filters">
          {searchTerm.trim() && (
            <span className="eg-datagrid-chip">
              <span>
                Search: <strong>{searchTerm}</strong>
              </span>
              <button
                type="button"
                className="eg-datagrid-chip-clear"
                onClick={() => {
                  setSearchTerm('');
                  onSearchChange?.('');
                  setActivePage(1);
                }}
                aria-label="Remove search filter"
              >
                ×
              </button>
            </span>
          )}
          {activeFilterChips.map((chip) => (
            <span key={chip.key} className="eg-datagrid-chip">
              <span>
                {chip.label}: <strong>{chip.valueText}</strong>
              </span>
              <button
                type="button"
                className="eg-datagrid-chip-clear"
                onClick={() => clearColumnFilter(chip.key)}
                aria-label={`Remove filter for ${chip.label}`}
              >
                ×
              </button>
            </span>
          ))}
          <button
            type="button"
            onClick={clearAllFilters}
            className="eg-datagrid-btn eg-datagrid-btn--sm"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Table Body Area */}
      <div className="eg-datagrid-scroll" style={maxHeight ? { maxHeight } : undefined}>
        <table className="eg-datagrid-table">
          <thead>
            <tr className="eg-datagrid-thead-row">
              {hasExpandColumn && (
                <th
                  className={`eg-datagrid-th eg-datagrid-expand-th ${
                    hasPinnedLeft ? 'eg-datagrid-pinned-left' : ''
                  }`.trim()}
                  style={hasPinnedLeft ? { left: 0, boxShadow: 'none' } : undefined}
                  aria-label="Expand row"
                />
              )}

              {selectable && (
                <th
                  className={`eg-datagrid-th eg-datagrid-checkbox-th ${
                    hasPinnedLeft ? 'eg-datagrid-pinned-left' : ''
                  }`.trim()}
                  style={
                    hasPinnedLeft
                      ? { left: hasExpandColumn ? '44px' : 0, boxShadow: 'none' }
                      : undefined
                  }
                >
                  <label className="eg-datagrid-checkbox-label" title="Select all rows on page">
                    <input
                      type="checkbox"
                      className="eg-datagrid-checkbox"
                      checked={allPageSelected}
                      ref={(el) => {
                        if (el) el.indeterminate = somePageSelected;
                      }}
                      onChange={toggleSelectAllOnPage}
                      aria-label="Select all rows on current page"
                    />
                  </label>
                </th>
              )}

              {visibleColumns.map((col) => {
                const sortIdx = sortDescriptors.findIndex((s) => s.key === col.key);
                const sortDesc = sortIdx >= 0 ? sortDescriptors[sortIdx] : null;
                const isSorted = Boolean(sortDesc);
                const canSort = col.sortable !== false;
                const ariaSort = !canSort
                  ? undefined
                  : sortDesc?.direction === 'asc'
                  ? 'ascending'
                  : sortDesc?.direction === 'desc'
                  ? 'descending'
                  : 'none';

                const pinClass =
                  col.pinned === 'left'
                    ? 'eg-datagrid-pinned-left'
                    : col.pinned === 'right'
                    ? 'eg-datagrid-pinned-right'
                    : '';

                return (
                  <th
                    key={col.key}
                    aria-sort={ariaSort}
                    className={`eg-datagrid-th ${isSorted ? 'eg-datagrid-th--sorted' : ''} ${pinClass}`.trim()}
                    style={{
                      width: col.width,
                      textAlign: col.align || 'left',
                      left: col.pinned === 'left' ? `${pinnedLeftStartOffset}px` : undefined,
                    }}
                  >
                    {canSort ? (
                      <button
                        type="button"
                        onClick={(e) => handleSort(col.key, e.shiftKey)}
                        className="eg-datagrid-sort-btn"
                        title={
                          multiSort
                            ? `Sort by ${col.label} (Shift+Click to multi-sort)`
                            : `Sort by ${col.label}`
                        }
                      >
                        <span>{col.label}</span>
                        <span
                          aria-hidden="true"
                          style={{ fontSize: '0.75rem', opacity: isSorted ? 1 : 0.4 }}
                        >
                          {sortDesc?.direction === 'asc'
                            ? '▲'
                            : sortDesc?.direction === 'desc'
                            ? '▼'
                            : '⇅'}
                        </span>
                        {multiSort && sortDescriptors.length > 1 && sortIdx >= 0 && (
                          <span className="eg-datagrid-sort-priority">{sortIdx + 1}</span>
                        )}
                      </button>
                    ) : (
                      <span>{col.label}</span>
                    )}
                  </th>
                );
              })}
            </tr>

            {/* Optional Per-Column Filter Row */}
            {renderFilterRow && (
              <tr className="eg-datagrid-filter-row">
                {hasExpandColumn && <th className="eg-datagrid-filter-cell" />}
                {selectable && <th className="eg-datagrid-filter-cell" />}
                {visibleColumns.map((col) => {
                  if (!col.filterable) {
                    return <th key={`filter-${col.key}`} className="eg-datagrid-filter-cell" />;
                  }

                  const fType = col.filterType || 'text';
                  const currentVal = columnFilters[col.key];

                  if (fType === 'select') {
                    const opts = derivedSelectOptions[col.key] || [];
                    return (
                      <th key={`filter-${col.key}`} className="eg-datagrid-filter-cell">
                        <select
                          className="eg-datagrid-filter-input"
                          value={typeof currentVal === 'string' ? currentVal : ''}
                          onChange={(e) => handleColumnFilterChange(col.key, e.target.value)}
                          aria-label={`Filter ${col.label}`}
                        >
                          <option value="">All</option>
                          {opts.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </th>
                    );
                  }

                  if (fType === 'number-range' || fType === 'date-range') {
                    const rangeVal: RangeFilterValue =
                      typeof currentVal === 'object' && currentVal !== null ? currentVal : {};
                    const inputType = fType === 'date-range' ? 'date' : 'number';
                    return (
                      <th key={`filter-${col.key}`} className="eg-datagrid-filter-cell">
                        <div className="eg-datagrid-filter-range">
                          <input
                            type={inputType}
                            className="eg-datagrid-filter-input"
                            placeholder="Min"
                            value={rangeVal.min || ''}
                            onChange={(e) =>
                              handleColumnFilterChange(col.key, {
                                ...rangeVal,
                                min: e.target.value,
                              })
                            }
                            aria-label={`Minimum ${col.label}`}
                          />
                          <input
                            type={inputType}
                            className="eg-datagrid-filter-input"
                            placeholder="Max"
                            value={rangeVal.max || ''}
                            onChange={(e) =>
                              handleColumnFilterChange(col.key, {
                                ...rangeVal,
                                max: e.target.value,
                              })
                            }
                            aria-label={`Maximum ${col.label}`}
                          />
                        </div>
                      </th>
                    );
                  }

                  return (
                    <th key={`filter-${col.key}`} className="eg-datagrid-filter-cell">
                      <input
                        type="text"
                        className="eg-datagrid-filter-input"
                        placeholder={col.filterPlaceholder || `Filter ${col.label}...`}
                        value={typeof currentVal === 'string' ? currentVal : ''}
                        onChange={(e) => handleColumnFilterChange(col.key, e.target.value)}
                        aria-label={`Filter ${col.label}`}
                      />
                    </th>
                  );
                })}
              </tr>
            )}
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={totalColCount} className="eg-datagrid-state-td">
                  <div className="eg-datagrid-loading-wrap" role="status">
                    <div className="eg-datagrid-spinner" />
                    <span>Loading data records...</span>
                  </div>
                </td>
              </tr>
            ) : paginatedItems.length === 0 ? (
              <tr>
                <td colSpan={totalColCount} className="eg-datagrid-state-td">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedItems.map(({ row, index: origIndex, key: rowKey }, rIdx) => {
                const isSelected = selectable && selectedKeySet.has(rowKey);
                const isExpanded = hasExpandColumn && expandedKeys.has(rowKey);
                const rowCanSelect = isRowSelectable ? isRowSelectable(row, origIndex) : true;
                const clickable = Boolean(onRowClick || (hasExpandColumn && expandOnRowClick));

                return (
                  <React.Fragment key={rowKey}>
                    <tr
                      onClick={() => {
                        if (hasExpandColumn && expandOnRowClick) toggleExpandRow(rowKey);
                        onRowClick?.(row, origIndex);
                      }}
                      className={`eg-datagrid-tr ${isSelected ? 'eg-datagrid-tr--selected' : ''} ${
                        clickable ? 'eg-datagrid-tr--clickable' : ''
                      }`.trim()}
                    >
                      {hasExpandColumn && (
                        <td
                          data-label={mobileCardView ? 'Details' : undefined}
                          className={`eg-datagrid-td eg-datagrid-expand-td ${
                            hasPinnedLeft ? 'eg-datagrid-pinned-left' : ''
                          }`.trim()}
                          style={hasPinnedLeft ? { left: 0, boxShadow: 'none' } : undefined}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            className={`eg-datagrid-expand-btn ${
                              isExpanded ? 'eg-datagrid-expand-btn--open' : ''
                            }`.trim()}
                            onClick={() => toggleExpandRow(rowKey)}
                            aria-expanded={isExpanded}
                            aria-label={isExpanded ? 'Collapse row details' : 'Expand row details'}
                            title={isExpanded ? 'Collapse details' : 'Expand details'}
                          >
                            ▸
                          </button>
                        </td>
                      )}

                      {selectable && (
                        <td
                          data-label={mobileCardView ? 'Select' : undefined}
                          className={`eg-datagrid-td eg-datagrid-checkbox-td ${
                            hasPinnedLeft ? 'eg-datagrid-pinned-left' : ''
                          }`.trim()}
                          style={
                            hasPinnedLeft
                              ? { left: hasExpandColumn ? '44px' : 0, boxShadow: 'none' }
                              : undefined
                          }
                          onClick={(e) => e.stopPropagation()}
                        >
                          <label className="eg-datagrid-checkbox-label">
                            <input
                              type="checkbox"
                              className="eg-datagrid-checkbox"
                              checked={isSelected}
                              disabled={!rowCanSelect}
                              onChange={() => toggleSelectRow(rowKey)}
                              aria-label={`Select row ${rIdx + 1}`}
                            />
                          </label>
                        </td>
                      )}

                      {visibleColumns.map((col) => {
                        const cellValue = resolveCellValue(row, col);
                        const cellId = `${String(rowKey)}::${col.key}`;
                        const isCopied = copiedCellKey === cellId;
                        const pinClass =
                          col.pinned === 'left'
                            ? 'eg-datagrid-pinned-left'
                            : col.pinned === 'right'
                            ? 'eg-datagrid-pinned-right'
                            : '';

                        return (
                          <td
                            key={col.key}
                            data-label={mobileCardView ? col.label : undefined}
                            className={`eg-datagrid-td ${pinClass}`.trim()}
                            style={{
                              textAlign: col.align || 'left',
                              left: col.pinned === 'left' ? `${pinnedLeftStartOffset}px` : undefined,
                            }}
                          >
                            <div className="eg-datagrid-cell-inner">
                              <span>
                                {col.render
                                  ? col.render(row, origIndex)
                                  : cellValue != null
                                  ? String(cellValue)
                                  : '—'}
                              </span>
                              {col.copyable && cellValue != null && String(cellValue) !== '' && (
                                <button
                                  type="button"
                                  className={`eg-datagrid-copy-btn ${
                                    isCopied ? 'eg-datagrid-copy-btn--copied' : ''
                                  }`.trim()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleCopyCell(cellId, cellValue);
                                  }}
                                  aria-label={`Copy ${col.label}`}
                                  title={`Copy ${col.label}`}
                                >
                                  {isCopied ? '✓' : 'Copy'}
                                </button>
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>

                    {isExpanded && renderExpandedRow && (
                      <tr className="eg-datagrid-expanded-row">
                        <td colSpan={totalColCount}>{renderExpandedRow(row, origIndex)}</td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Bottom Pagination Bar */}
      <div className="eg-datagrid-footer">
        <div>
          Showing <strong>{startIndexDisplay}</strong> to <strong>{endIndexDisplay}</strong> of{' '}
          <strong>{totalEntries}</strong> entries
          {(searchTerm || activeFilterChips.length > 0) && ` (filtered from ${data.length} total)`}
        </div>

        <div className="eg-datagrid-pagination-controls">
          <button
            type="button"
            onClick={() => setActivePage(1)}
            disabled={safePage <= 1}
            className="eg-datagrid-btn eg-datagrid-btn--sm"
            aria-label="First page"
          >
            « First
          </button>
          <button
            type="button"
            onClick={() => setActivePage(Math.max(1, safePage - 1))}
            disabled={safePage <= 1}
            className="eg-datagrid-btn eg-datagrid-btn--sm"
            aria-label="Previous page"
          >
            ‹ Prev
          </button>

          <span className="eg-datagrid-page-indicator">
            Page {safePage} of {totalPages}
          </span>

          <button
            type="button"
            onClick={() => setActivePage(Math.min(totalPages, safePage + 1))}
            disabled={safePage >= totalPages}
            className="eg-datagrid-btn eg-datagrid-btn--sm"
            aria-label="Next page"
          >
            Next ›
          </button>
          <button
            type="button"
            onClick={() => setActivePage(totalPages)}
            disabled={safePage >= totalPages}
            className="eg-datagrid-btn eg-datagrid-btn--sm"
            aria-label="Last page"
          >
            Last »
          </button>
        </div>
      </div>
    </div>
  );
}
