# 06. Admin Suite & Enhanced DataGrid

Source files: [`src/components/admin/`](../../src/components/admin/index.ts)

---

## 1. Three-Tier Admin Security Model

```mermaid
flowchart TD
    User["Admin User"] --> Tier1["Tier 1: Google OAuth + Allowed Email Whitelist"]
    Tier1 --> LockCheck{"IP Lockout Active?"}
    LockCheck -- "Yes" --> Blocked["Blocked for 24 Hours"]
    LockCheck -- "No" --> Popup["signInWithPopup"]
    Popup --> Allowed{"Email in allowedEmails?"}
    Allowed -- "No" --> SignOut["Sign Out + Record Failed Attempt"]
    Allowed -- "Yes" --> Tier2["Tier 2: 16-Digit Salted SHA-256 PIN"]
    Tier2 --> Hash["Web Crypto API SHA-256(PIN + Salt)"]
    Hash --> Match{"Matches Stored Hash?"}
    Match -- "No" --> Fail["Increment admin_lockout (3 fails = 24h lock)"]
    Match -- "Yes" --> Tier3["Tier 3: Session Flag + Audit Log (18/doc)"]
```

---

## 2. Admin Components & Usage Examples

### `AdminLoginForm` (`AdminLoginFormProps`)
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` / `subtitle` | `string` | `'Admin Portal'` / prompt | Login card header |
| `logo` | `React.ReactNode` | Lock SVG | Optional brand icon |
| `allowedEmails` | `string[]` | `[]` | Authorized Google accounts |
| `pinConfig` | `AdminPinConfig` | `{}` | Salt, expected hash, length, security collection |
| `authConfig` | `AdminAuthConfig` | `{}` | Full auth & lockout configuration |
| `onSuccess` | `(user: AdminUser) => void` | `undefined` | Invoked once both OAuth and PIN pass |

### `AdminAuthGuard` (`AdminAuthGuardProps`)
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode \| ((auth: { user, logout }) => ReactNode)` | **Required** | Protected dashboard subtree |
| `authConfig` / `pinConfig` | `AdminAuthConfig` / `AdminPinConfig` | `{}` | 2FA configuration |
| `loginProps` | `Partial<AdminLoginFormProps>` | `undefined` | Customizations forwarded to `AdminLoginForm` |
| `loadingFallback` | `React.ReactNode` | Spinner | Shown during session check |

### `AdminLayout` (`AdminLayoutProps`)
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `brandTitle` / `brandSubtitle` / `logo` | `string` / `ReactNode` | `'Admin'` | Sidebar branding |
| `navItems` | `AdminNavItem[]` | **Required** | Sidebar items (`{ id, label, icon?, badge?, badgeColor?, href?, onClick? }`) |
| `activeNavId` / `onNavSelect` | `string` / `(id: string) => void` | `undefined` | Active tab control |
| `user` / `onLogout` | `AdminUser \| null` / `() => void` | `undefined` | Authenticated user badge and sign-out |
| `currentTitle` / `headerActions` | `string` / `ReactNode` | `undefined` | Top bar title and action slot |

### `StatCard` (`StatCardProps`)
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` / `value` | `string` / `string \| number` | **Required** | Metric heading & value |
| `subtitle` | `string` | `undefined` | Footnote caption |
| `icon` / `iconBgColor` / `iconColor` | `ReactNode` / `string` | Primary tint | Leading badge icon |
| `trend` | `{ value, direction: 'up' \| 'down' \| 'neutral', label? }` | `undefined` | Trend pill |
| `sparkline` | `React.ReactNode` | `undefined` | Inline `<Sparkline />` slot |
| `onClick` | `() => void` | `undefined` | Makes card interactive |

### `AdminAnalyticsView`, `AdminMessagesView`, & `AdminBlogEditor`
- **`AdminAnalyticsView`**: Reads 50-record visitor buckets (`db?`, `collectionName?`, `domains?`, `customFetcher?`, `showCharts?` default `true`). Renders KPI `StatCard`s, `LineChart` / `BarChart` / `PieChart` breakdowns, `DataGrid`, and 16-field detail modal. Bucket page changes trigger exactly one Firestore read driven by `useEffect`.
- **`AdminMessagesView`**: Reads inquiry inbox (`db?`, `collectionName?`, `title?`, `customFetcher?`). Provides `DataGrid`, `mailto:` quick reply, and 2-step deletion confirmation.
- **`AdminBlogEditor`**: Markdown + YAML frontmatter authoring tool (`initialMetadata?`, `initialBody?`, `categories?`, `defaultAuthor?`, `onSave?`, `title?`).

```tsx
import React, { useState } from 'react';
import {
  AdminAuthGuard,
  AdminLayout,
  AdminAnalyticsView,
  AdminMessagesView,
  AdminBlogEditor,
} from 'eg-web-core';

export function AdminConsole() {
  const [activeTab, setActiveTab] = useState('analytics');

  return (
    <AdminAuthGuard
      authConfig={{
        allowedEmails: ['admin@example.com'],
        pinSalt: 'YOUR_PIN_SALT_SECRET',
      }}
    >
      {({ user, logout }) => (
        <AdminLayout
          brandTitle="Portal Console"
          user={user}
          onLogout={logout}
          activeNavId={activeTab}
          onNavSelect={setActiveTab}
          navItems={[
            { id: 'analytics', label: 'Analytics', icon: '📊' },
            { id: 'messages', label: 'Messages', icon: '✉️' },
            { id: 'blog', label: 'Blog Editor', icon: '📝' },
          ]}
        >
          {activeTab === 'analytics' && <AdminAnalyticsView collectionName="visitor_analytics" />}
          {activeTab === 'messages' && <AdminMessagesView collectionName="messages" />}
          {activeTab === 'blog' && (
            <AdminBlogEditor
              categories={['Tutorial', 'Security', 'Release']}
              onSave={(markdown, meta) => console.log('Saved:', meta.slug, markdown.length)}
            />
          )}
        </AdminLayout>
      )}
    </AdminAuthGuard>
  );
}
```

---

## 3. `DataGrid<T>` Complete Props & Column Options

Source: [`src/components/admin/DataGrid.tsx`](../../src/components/admin/DataGrid.tsx)

### `DataGridColumn<T>`
| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `key` / `label` | `string` | **Required** | Property key and column header |
| `sortable` / `sortType` | `boolean` / `'string' \| 'number' \| 'date' \| 'ip'` | `true` / `'string'` | Sorting toggle and comparator |
| `render` / `getValue` | `Function` | Raw property | Custom JSX renderer and value extractor |
| `align` / `width` | `'left' \| 'center' \| 'right'` / `string` | `'left'` / Auto | Alignment and CSS width |
| `filterable` / `filterType` / `filterOptions` / `filterPlaceholder` | `boolean` / `'text' \| 'select' \| 'number-range' \| 'date-range'` | `false` / `'text'` | Per-column filter header input |
| `copyable` | `boolean` | `false` | Adds 1-click clipboard copy button |
| `hidden` | `boolean` | `false` | Initial hidden state for `columnVisibilityToggle` |
| `pinned` | `'left' \| 'right'` | `undefined` | Sticky horizontal pin edge |

### `DataGridProps<T>`
| Prop Group | Props |
| :--- | :--- |
| **Data & Pagination** | `data`, `columns`, `keyExtractor`, `defaultPageSize` (`15`), `pageSizeOptions` (`[10,15,25,50,100]`), `loading`, `emptyMessage`, `toolbarSlot`, `onRowClick` |
| **Sorting & Filtering** | `searchable` (`true`), `searchKeys`, `searchPlaceholder`, `initialSortKey`, `initialSortDirection`, `multiSort`, `showFilterRow` |
| **Selection & Bulk** | `selectable`, `selectedKeys`, `defaultSelectedKeys`, `onSelectionChange`, `isRowSelectable`, `bulkActionsSlot` |
| **Layout & Details** | `columnVisibilityToggle`, `stickyHeader`, `maxHeight`, `density` (`'compact' \| 'comfortable' \| 'spacious'`), `densityToggle`, `storageKey`, `renderExpandedRow`, `expandOnRowClick`, `defaultExpandedKeys`, `mobileCardView` |
| **Export** | `exportable` (`true`), `exportFormats` (`['csv']`, supports `'json'`), `exportFileName` (`'export.csv'`) |
| **Server-Side Mode** | `manualPagination`, `manualSorting`, `manualFiltering`, `page`, `pageSize`, `totalItems`, `onPageChange`, `onPageSizeChange`, `onSortChange`, `onFilterChange`, `onSearchChange` |

### Client-Side & Server-Side Examples
```tsx
import React from 'react';
import { DataGrid, Badge, Button, Sparkline } from 'eg-web-core';

export function TelemetryTable({ rows }: { rows: any[] }) {
  return (
    <DataGrid
      data={rows}
      keyExtractor={(r) => r.id}
      selectable
      multiSort
      columnVisibilityToggle
      densityToggle
      stickyHeader
      maxHeight="440px"
      mobileCardView
      exportFormats={['csv', 'json']}
      exportFileName="telemetry"
      bulkActionsSlot={(selected, clear) => (
        <Button size="sm" onClick={() => { console.log(selected); clear(); }}>
          Acknowledge ({selected.length})
        </Button>
      )}
      renderExpandedRow={(row) => <pre>{JSON.stringify(row, null, 2)}</pre>}
      columns={[
        { key: 'service', label: 'Service', filterable: true, pinned: 'left' },
        { key: 'region', label: 'Region', filterable: true, filterType: 'select' },
        { key: 'status', label: 'Status', filterable: true, filterType: 'select', render: (r) => <Badge>{r.status}</Badge> },
        { key: 'latency', label: 'Latency', sortType: 'number', filterable: true, filterType: 'number-range', align: 'right' },
        { key: 'ip', label: 'Node IP', sortType: 'ip', copyable: true },
        { key: 'trend', label: 'Trend', sortable: false, render: (r) => <Sparkline data={r.trend} width={80} height={24} /> },
      ]}
    />
  );
}
```

---

## 4. `dataGridUtils.ts` Complete Function API

Source: [`src/components/admin/dataGridUtils.ts`](../../src/components/admin/dataGridUtils.ts)

| Function | Signature & Description |
| :--- | :--- |
| **`resolveCellValue`** | `resolveCellValue<T>(row: T, col: DataGridColumn<T>): any` — Resolves cell value via `col.getValue(row)` or `row[col.key]`. |
| **`compareValues`** | `compareValues(a: any, b: any, type?: SortType): number` — Null-safe comparator for `'string'`, `'number'`, `'date'`, and `'ip'` (IPv4 octet comparison). |
| **`formatCsvCell`** | `formatCsvCell(val: any): string` — RFC 4180 CSV escaping for quotes, commas, and newlines plus spreadsheet formula-injection neutralization (prefixes leading `=`, `+`, `-`, `@`, `\t`, `\r` with `'`). |
| **`downloadTextFile`** | `downloadTextFile(content: string, mimeType: string, fileName: string): void` — Triggers Blob download and defers object URL revocation (`1000 ms`) for browser compatibility. |
| **`isFilterActive`** | `isFilterActive(value: ColumnFilterValue \| undefined): boolean` — Checks whether a text/select string or min/max range filter has an active value. |
| **`formatFilterChipValue`** | `formatFilterChipValue(value: ColumnFilterValue): string` — Formats filter values for chip badges (`"≥ 10"`, `"10 – 50"`). |
| **`matchesColumnFilter`** | `matchesColumnFilter(rawVal: any, filterType?: ColumnFilterType, filterVal?: ColumnFilterValue): boolean` — Evaluates `'text'`, `'select'`, `'number-range'`, and `'date-range'` predicates. |

---

**Previous:** [← 05. Charts & Data Visualization](./05-charts-and-visualization.md) | **Next:** [07. Hooks API Reference →](./07-hooks-api.md)
