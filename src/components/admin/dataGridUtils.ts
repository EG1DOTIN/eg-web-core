import type { DataGridColumn, SortType } from './DataGrid';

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
export function resolveCellValue<T>(row: T, col: DataGridColumn<T>): any {
  return col.getValue ? col.getValue(row) : (row as Record<string, any>)[col.key];
}

/**
 * Compares two values based on a designated SortType.
 */
export function compareValues(a: any, b: any, type: SortType = 'string'): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;

  switch (type) {
    case 'number': {
      const numA = Number(a);
      const numB = Number(b);
      if (Number.isNaN(numA) && Number.isNaN(numB)) return 0;
      if (Number.isNaN(numA)) return -1;
      if (Number.isNaN(numB)) return 1;
      return numA - numB;
    }
    case 'date': {
      const timeA = new Date(a).getTime() || 0;
      const timeB = new Date(b).getTime() || 0;
      return timeA - timeB;
    }
    case 'ip': {
      const octetsA = String(a).trim().split('.').map((n) => parseInt(n, 10) || 0);
      const octetsB = String(b).trim().split('.').map((n) => parseInt(n, 10) || 0);
      for (let i = 0; i < 4; i++) {
        const diff = (octetsA[i] || 0) - (octetsB[i] || 0);
        if (diff !== 0) return diff;
      }
      return 0;
    }
    case 'string':
    default: {
      return String(a).localeCompare(String(b), undefined, {
        sensitivity: 'base',
        numeric: true,
      });
    }
  }
}

/**
 * Escapes a cell value for standard CSV compatibility and neutralizes spreadsheet formula injection.
 */
export function formatCsvCell(val: any): string {
  if (val == null) return '""';
  let str = String(val);
  // Neutralize Excel/Sheets formula injection vectors (CWE-1236)
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    str = `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Triggers a browser file download from raw string content and cleans up the object URL.
 */
export function downloadTextFile(content: string, mimeType: string, fileName: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Defer revocation so browsers like Safari finish starting the download
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Checks whether a column filter value has an active constraint.
 */
export function isFilterActive(value: ColumnFilterValue | undefined): boolean {
  if (!value) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  return Boolean((value.min && value.min.trim()) || (value.max && value.max.trim()));
}

/**
 * Formats an active column filter value for display in filter chips.
 */
export function formatFilterChipValue(value: ColumnFilterValue): string {
  if (typeof value === 'string') return value;
  const min = value.min?.trim();
  const max = value.max?.trim();
  if (min && max) return `${min} – ${max}`;
  if (min) return `≥ ${min}`;
  if (max) return `≤ ${max}`;
  return '';
}

/**
 * Evaluates whether a cell value matches a column filter constraint.
 */
export function matchesColumnFilter(
  rawVal: any,
  filterType: ColumnFilterType = 'text',
  filterVal: ColumnFilterValue | undefined
): boolean {
  if (!isFilterActive(filterVal)) return true;

  if (filterType === 'select') {
    const target = String(filterVal).trim().toLowerCase();
    return rawVal != null && String(rawVal).trim().toLowerCase() === target;
  }

  if (filterType === 'number-range') {
    const range = filterVal as RangeFilterValue;
    if (rawVal == null || rawVal === '') return false;
    const num = Number(rawVal);
    if (!Number.isFinite(num)) return false;
    if (range.min?.trim()) {
      const minNum = Number(range.min);
      if (Number.isFinite(minNum) && num < minNum) return false;
    }
    if (range.max?.trim()) {
      const maxNum = Number(range.max);
      if (Number.isFinite(maxNum) && num > maxNum) return false;
    }
    return true;
  }

  if (filterType === 'date-range') {
    const range = filterVal as RangeFilterValue;
    if (rawVal == null || rawVal === '') return false;
    const ts = new Date(rawVal).getTime();
    if (!Number.isFinite(ts)) return false;
    if (range.min?.trim()) {
      const minTs = new Date(`${range.min}T00:00:00`).getTime();
      if (Number.isFinite(minTs) && ts < minTs) return false;
    }
    if (range.max?.trim()) {
      const maxTs = new Date(`${range.max}T23:59:59.999`).getTime();
      if (Number.isFinite(maxTs) && ts > maxTs) return false;
    }
    return true;
  }

  // Default: case-insensitive substring text match
  const term = String(filterVal).trim().toLowerCase();
  return rawVal != null && String(rawVal).toLowerCase().includes(term);
}
