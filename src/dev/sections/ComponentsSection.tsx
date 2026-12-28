import React, { useState } from 'react';
import {
  Badge,
  BarChart,
  Button,
  ConsentControl,
  DataGrid,
  Histogram,
  LineChart,
  MarkdownViewer,
  PageHeader,
  PieChart,
  ScatterPlot,
  Section,
  Sparkline,
  StatCard,
} from '../../index';
import { LIB_VERSION } from '../data/portalData';
import { V13PrimitivesDemo } from './V13PrimitivesDemo';

export interface ComponentsSectionProps {
  onOpenModal: () => void;
  onOpenShare: () => void;
  onOpenPalette: () => void;
}

export const ComponentsSection: React.FC<ComponentsSectionProps> = ({
  onOpenModal,
  onOpenShare,
  onOpenPalette,
}) => {
  const [barLayout, setBarLayout] = useState<'vertical' | 'horizontal'>('vertical');
  const [barVariant, setBarVariant] = useState<'grouped' | 'stacked'>('grouped');
  const [pieVariant, setPieVariant] = useState<'pie' | 'donut'>('donut');
  const [gridBulkMessage, setGridBulkMessage] = useState<string | null>(null);

  return (
    <Section>
      <PageHeader
        badge="Interactive Playground"
        title="UI Component Primitives & Widgets"
        subtitle="Buttons, Badges, Modals, Consent Controls, and Form primitives."
      />

      {/* Button Variants & Sizes */}
      <div
        style={{
          padding: '24px',
          background: 'var(--eg-bg-surface, #ffffff)',
          borderRadius: '12px',
          border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
          marginBottom: '24px',
        }}
      >
        <h3 style={{ margin: '0 0 16px', fontSize: '16px', fontWeight: 700 }}>
          Button Variants & Sizes
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <Button variant="primary" size="md">Primary Button</Button>
          <Button variant="secondary" size="md">Secondary Button</Button>
          <Button variant="outline" size="md">Outline Button</Button>
          <Button variant="danger" size="md">Danger Button</Button>
          <Button variant="ghost" size="md">Ghost Button</Button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
          <Button variant="primary" size="sm">Small Button</Button>
          <Button variant="primary" size="md">Medium Button</Button>
          <Button variant="primary" size="lg">Large Button</Button>
          <Button variant="outline" size="md" onClick={onOpenModal}>
            🪟 Open Interactive Modal
          </Button>
          <Button variant="outline" size="md" onClick={onOpenShare}>
            📤 Test ShareModal (v1.0.1)
          </Button>
        </div>
      </div>

      {/* Badge Variants */}
      <div
        style={{
          padding: '24px',
          background: 'var(--eg-bg-surface, #ffffff)',
          borderRadius: '12px',
          border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
          marginBottom: '24px',
        }}
      >
        <h3 style={{ margin: '0 0 16px', fontSize: '16px', fontWeight: 700 }}>
          Badge Variants
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <Badge variant="primary">Primary Badge</Badge>
          <Badge variant="success">Success Badge</Badge>
          <Badge variant="warning">Warning Badge</Badge>
          <Badge variant="danger">Danger Badge</Badge>
          <Badge variant="info">Info Badge</Badge>
          <Badge variant="neutral">Neutral Badge</Badge>
        </div>
      </div>

      {/* Consent Control */}
      <div
        style={{
          padding: '24px',
          background: 'var(--eg-bg-surface, #ffffff)',
          borderRadius: '12px',
          border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
          marginBottom: '24px',
        }}
      >
        <h3 style={{ margin: '0 0 8px', fontSize: '16px', fontWeight: 700 }}>
          User Consent & Privacy Preferences
        </h3>
        <p style={{ margin: '0 0 16px', fontSize: '13px', color: 'var(--eg-text-muted, #94a3b8)' }}>
          GDPR-compliant telemetry and analytics consent controller.
        </p>
        <ConsentControl />
      </div>

      {/* Interactive Charts Showcase */}
      <div
        style={{
          padding: '24px',
          background: 'var(--eg-bg-surface, #ffffff)',
          borderRadius: '12px',
          border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
          marginBottom: '24px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '16px',
          }}
        >
          <div>
            <h3 style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 700 }}>
              Charts & Graphs Suite
            </h3>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--eg-text-muted, #94a3b8)' }}>
              Zero-dependency responsive SVG charts wired to EG-Web-Core design tokens with interactive legends, tooltips, and SVG/PNG export.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setBarLayout((l) => (l === 'vertical' ? 'horizontal' : 'vertical'))}
            >
              Bar Layout: {barLayout}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setBarVariant((v) => (v === 'grouped' ? 'stacked' : 'grouped'))}
            >
              Bar Mode: {barVariant}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPieVariant((p) => (p === 'donut' ? 'pie' : 'donut'))}
            >
              Pie Mode: {pieVariant}
            </Button>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '20px',
          }}
        >
          <BarChart
            title="Monthly Platform Requests"
            subtitle="Multi-series grouped & stacked bar chart"
            layout={barLayout}
            variant={barVariant}
            exportable
            exportFileName="platform-requests"
            data={[
              { label: 'Jul', web: 4200, mobile: 2800, api: 1900 },
              { label: 'Aug', web: 4850, mobile: 3350, api: 2300 },
              { label: 'Sep', web: 5400, mobile: 3900, api: 2650 },
              { label: 'Oct', web: 6100, mobile: 4400, api: 3100 },
              { label: 'Nov', web: 5900, mobile: 4700, api: 3450 },
              { label: 'Dec', web: 6800, mobile: 5200, api: 3900 },
            ]}
            series={[
              { key: 'web', label: 'Web App' },
              { key: 'mobile', label: 'Mobile' },
              { key: 'api', label: 'Public API' },
            ]}
          />

          <LineChart
            title="Weekly Active Sessions"
            subtitle="Smooth area curves with target threshold line"
            showArea
            exportable
            exportFileName="weekly-sessions"
            referenceLines={[{ value: 5000, label: 'Target (5K)' }]}
            data={[
              { label: 'Mon', visits: 3800, unique: 2900 },
              { label: 'Tue', visits: 4450, unique: 3350 },
              { label: 'Wed', visits: 5200, unique: 3980 },
              { label: 'Thu', visits: 4950, unique: 3720 },
              { label: 'Fri', visits: 6150, unique: 4680 },
              { label: 'Sat', visits: 5600, unique: 4120 },
              { label: 'Sun', visits: 6400, unique: 4950 },
            ]}
            series={[
              { key: 'visits', label: 'Total Visits' },
              { key: 'unique', label: 'Unique Visitors', dashed: true },
            ]}
          />

          <PieChart
            title="Traffic by Device Category"
            subtitle="Interactive slice selection & legend toggling"
            variant={pieVariant}
            centerValue="28.4K"
            centerLabel="Total Visits"
            exportable
            exportFileName="device-traffic"
            data={[
              { label: 'Desktop', value: 14200 },
              { label: 'Mobile', value: 10800 },
              { label: 'Tablet', value: 2300 },
              { label: 'CLI / API', value: 1100 },
            ]}
          />

          <Histogram
            title="API Response Latency Distribution"
            subtitle="Auto-binned ms samples with Mean & Median markers"
            bins={8}
            showMean
            showMedian
            exportable
            exportFileName="latency-histogram"
            xAxisLabel="Latency (ms)"
            yAxisLabel="Requests"
            data={[
              14, 18, 21, 24, 25, 28, 29, 32, 34, 35, 37, 38, 41, 43,
              45, 47, 51, 53, 56, 59, 64, 68, 72, 79, 86, 94, 102, 118,
            ]}
          />

          <ScatterPlot
            title="Session Duration vs. Pages Viewed"
            subtitle="Grouped observations with bubble weights & OLS trendline"
            showTrendline
            exportable
            exportFileName="session-scatter"
            xAxisLabel="Duration (min)"
            yAxisLabel="Pages Viewed"
            data={[
              { x: 1.2, y: 2, z: 14, group: 'Desktop', label: 'Landing bounce' },
              { x: 2.5, y: 4, z: 24, group: 'Desktop', label: 'Docs browse' },
              { x: 4.1, y: 6, z: 36, group: 'Desktop', label: 'Deep guide' },
              { x: 5.8, y: 9, z: 48, group: 'Desktop', label: 'API tutorial' },
              { x: 7.4, y: 11, z: 60, group: 'Desktop', label: 'Power user' },
              { x: 1.5, y: 2, z: 18, group: 'Mobile', label: 'Quick lookup' },
              { x: 2.9, y: 3, z: 22, group: 'Mobile', label: 'Blog reader' },
              { x: 4.6, y: 5, z: 30, group: 'Mobile', label: 'Catalog view' },
              { x: 6.1, y: 7, z: 38, group: 'Mobile', label: 'Forum session' },
            ]}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '14px',
            }}
          >
            <StatCard
              title="Throughput (Sparkline Area)"
              value="9,420 req/m"
              subtitle="Live 12-interval micro-trend"
              trend={{ value: '+18.4%', direction: 'up' }}
              sparkline={
                <Sparkline
                  data={[42, 48, 45, 53, 61, 58, 67, 74, 71, 82, 88, 94]}
                  variant="area"
                  width="100%"
                  height={40}
                  showMinMaxDots
                />
              }
            />
            <StatCard
              title="Daily Builds (Sparkline Bar)"
              value="148"
              subtitle="Bar & line micro-chart modes"
              trend={{ value: '+6%', direction: 'up' }}
              sparkline={
                <Sparkline
                  data={[12, 18, 15, 22, 19, 25, 21, 28, 26, 31, 29, 34]}
                  variant="bar"
                  width="100%"
                  height={36}
                  color="var(--eg-color-sky, #38bdf8)"
                />
              }
            />
          </div>
        </div>
      </div>

      {/* Interactive DataGrid Showcase */}
      <div
        style={{
          padding: '24px',
          background: 'var(--eg-bg-surface, #ffffff)',
          borderRadius: '12px',
          border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
          marginBottom: '24px',
        }}
      >
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 700 }}>
            Enhanced DataGrid (Phases 3 &amp; 4)
          </h3>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--eg-text-muted, #94a3b8)' }}>
            Theme-aligned DataGrid with row selection, bulk actions, per-column filters, Shift+Click multi-sort, column visibility popover, density toggle, sticky headers, expandable details, CSV/JSON export, and mobile card view.
          </p>
          {gridBulkMessage && (
            <div
              style={{
                marginTop: '10px',
                padding: '8px 12px',
                borderRadius: '8px',
                background: 'var(--eg-color-emerald-glow, rgba(16, 185, 129, 0.14))',
                fontSize: '13px',
                fontWeight: 600,
              }}
            >
              {gridBulkMessage}
            </div>
          )}
        </div>

        <DataGrid
          selectable
          multiSort
          columnVisibilityToggle
          densityToggle
          stickyHeader
          maxHeight="420px"
          mobileCardView
          exportFormats={['csv', 'json']}
          defaultPageSize={5}
          pageSizeOptions={[5, 10, 25]}
          exportFileName="demo-service-telemetry"
          keyExtractor={(row) => row.id}
          renderExpandedRow={(row) => (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '13px' }}>
              <div><strong>Service ID:</strong> {row.id}</div>
              <div><strong>Region:</strong> {row.region}</div>
              <div><strong>Endpoint:</strong> <code>{row.endpoint}</code></div>
              <div><strong>Latency Samples (ms):</strong> {row.trend.join(', ')}</div>
            </div>
          )}
          bulkActionsSlot={(selected, clearSelection) => (
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setGridBulkMessage(
                  `Bulk action triggered for ${selected.length} service(s): ${selected.map((s) => s.service).join(', ')}`
                );
                clearSelection();
              }}
            >
              Acknowledge Selected ({selected.length})
            </Button>
          )}
          data={[
            { id: 'svc-1', service: 'Auth Gateway', region: 'us-east', latency: 24, status: 'Healthy', endpoint: '10.24.0.12', trend: [22, 26, 23, 25, 24] },
            { id: 'svc-2', service: 'Telemetry Bucket', region: 'eu-west', latency: 41, status: 'Healthy', endpoint: '10.24.1.48', trend: [38, 44, 40, 42, 41] },
            { id: 'svc-3', service: 'Cache Sync', region: 'ap-south', latency: 68, status: 'Degraded', endpoint: '10.24.4.91', trend: [45, 52, 60, 64, 68] },
            { id: 'svc-4', service: 'Edge Router', region: 'us-east', latency: 15, status: 'Healthy', endpoint: '10.24.0.5', trend: [16, 15, 17, 14, 15] },
            { id: 'svc-5', service: 'Search Indexer', region: 'eu-west', latency: 112, status: 'Warning', endpoint: '10.24.2.77', trend: [88, 95, 104, 109, 112] },
            { id: 'svc-6', service: 'Static CDN', region: 'ap-south', latency: 19, status: 'Healthy', endpoint: '10.24.4.3', trend: [21, 20, 18, 19, 19] },
          ]}
          columns={[
            { key: 'service', label: 'Service', filterable: true, filterType: 'text' },
            { key: 'region', label: 'Region', filterable: true, filterType: 'select' },
            { key: 'status', label: 'Status', filterable: true, filterType: 'select', render: (r) => <Badge variant={r.status === 'Healthy' ? 'success' : r.status === 'Warning' ? 'warning' : 'danger'}>{r.status}</Badge> },
            { key: 'latency', label: 'Latency (ms)', sortType: 'number', filterable: true, filterType: 'number-range', align: 'right' },
            { key: 'endpoint', label: 'Node IP', sortType: 'ip', copyable: true },
            { key: 'trend', label: 'Trend', sortable: false, render: (r) => <Sparkline data={r.trend} variant="area" width={88} height={26} /> },
          ]}
        />
      </div>

      {/* Standalone Markdown & Architecture Viewer Component */}
      <div
        style={{
          padding: '24px',
          background: 'var(--eg-bg-surface, #ffffff)',
          borderRadius: '12px',
          border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
          marginBottom: '24px',
        }}
      >
        <h3 style={{ margin: '0 0 8px', fontSize: '16px', fontWeight: 700 }}>
          MarkdownViewer Component with Interactive Mermaid & Syntax Highlighting
        </h3>
        <p style={{ margin: '0 0 16px', fontSize: '13px', color: 'var(--eg-text-muted, #94a3b8)' }}>
          Standalone markdown article renderer with Frontmatter metadata, Fullscreen Diagram Modal, dark code blocks, and callout alerts.
        </p>
        <MarkdownViewer
          content={`---
title: "Distributed Architecture & Stream Pipeline"
author: "EG-Web-Core Architecture Team"
date: "October 2026"
category: "Engineering"
tags: ["Architecture", "Mermaid", "Streams"]
readingTime: "4 min read"
description: "A showcase of dynamic Mermaid flowcharts, GitHub dark syntax highlighting, and callout alerts."
---

## ⚡ Architectural Data Pipeline

\`\`\`mermaid
graph TD
    Client["Client Browser"] -->|HTTPS / WSS| Ingress["Ingress Gateway"]
    Ingress --> Engine["EG-Web-Core Engine"]
    Engine --> Cache["DataCache (Local LRU)"]
    Engine --> Telemetry["VisitorTracker (50-Batch)"]
    Telemetry --> Storage["Encrypted Storage Bucket"]
\`\`\`

> [!NOTE]
> Mermaid diagrams in EG-Web-Core support **Fullscreen expand**, mouse drag-to-scroll, and raw source toggling.

> [!TIP]
> Code blocks feature 1-click clipboard copying and vibrant syntax highlighting for TSX, TypeScript, Python, C++, and Bash.

\`\`\`tsx
import React, { useState } from 'react';
import { Button, Modal, Badge } from 'eg-web-core';

// Production React component demonstration
export const DemoWidget: React.FC<{ initialCount?: number }> = ({ initialCount = 0 }) => {
  const [count, setCount] = useState<number>(initialCount);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  return (
    <div className="demo-widget-container">
      <Badge variant="primary">Active v${LIB_VERSION}</Badge>
      <Button variant="primary" size="md" onClick={() => setCount(count + 1)}>
        Count: {count}
      </Button>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Quick Start">
        <p>EG-Web-Core universal UI primitives ready out-of-the-box.</p>
      </Modal>
    </div>
  );
};
\`\`\`

## 🖼️ Markdown Image Support & Lightbox Preview

![EG-Web-Core Image Engine](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NjAiIGhlaWdodD0iMTMwIiB2aWV3Qm94PSIwIDAgNDYwIDEzMCI+PHJlY3Qgd2lkdGg9IjQ2MCIgaGVpZ2h0PSIxMzAiIHJ4PSIxNCIgZmlsbD0iIzBkMGUxMiIgc3Ryb2tlPSIjMTBiOTgxIiBzdHJva2Utd2lkdGg9IjIiLz48dGV4dCB4PSI1MCUiIHk9IjQ1JSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzEwYjk4MSIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtd2VpZ2h0PSI3MDAiPuKaoSBFRy1XZWItQ29yZSBVbml2ZXJzYWwgSW1hZ2UgRW5naW5lPC90ZXh0Pjx0ZXh0IHg9IjUwJSIgeT0iNzAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiI+UE5HLCBKUEcsIEdJRiwgV2ViUCwgU1ZHLCAmYW1wOyBEYXRhIFVSSXMg4oCiIENsaWNrIHRvIEV4cGFuZCE8L3RleHQ+PC9zdmc+ "Click to expand image lightbox")
`}
        />
      </div>

      {/* v1.3.0 Interactive Primitives Demo */}
      <V13PrimitivesDemo onOpenPalette={onOpenPalette} />
    </Section>
  );
};
