import React from 'react';
import { Badge, PageHeader, Section } from '../../index';

const CORE_FEATURES = [
  {
    icon: '🎨',
    title: 'Universal Design Tokens',
    desc: 'Single source of truth in tokens.css. Supports 6 crystal gradient themes, dark/light adaptive switching, and FOUC prevention.',
    badge: 'Design System',
  },
  {
    icon: '⚡',
    title: 'Zero-Read DataCache',
    desc: 'Stale-while-revalidate client caching with localStorage fallback, eliminating cloud billing spikes and network latency.',
    badge: 'Performance',
  },
  {
    icon: '🛡️',
    title: 'Defense-in-Depth Sanitization',
    desc: 'Strict HTML parsing via marked + sanitizeHtml and sanitizeUrl blocking XSS, dangerous protocols, and tab-napping.',
    badge: 'Security',
  },
  {
    icon: '📊',
    title: 'Batched Bucket Telemetry',
    desc: 'Aggregates visitor tracking events into 50-record buckets, cutting Firestore write operations by up to 98%.',
    badge: 'Cloud Optimization',
  },
  {
    icon: '🧩',
    title: 'Comprehensive Component Suite',
    desc: 'Modular Headers, Footers, Charts (Bar, Line, Pie, Histogram, Scatter, Sparkline), Enhanced DataGrid, BlogLists, DocsViewer, and Modals ready out-of-the-box.',
    badge: 'Components',
  },
  {
    icon: '🔒',
    title: 'Zero-Regression Guarantees',
    desc: 'Generic website-agnostic defaults with complete customization props ensuring no consumer project ever breaks.',
    badge: 'Compatibility',
  },
];

export const FeaturesSection: React.FC = () => (
  <Section>
    <PageHeader
      badge="Architecture & Capabilities"
      title="Engineered for Performance, Scalability & Security"
      subtitle="Everything required to build enterprise web portals and consumer applications with zero design debt."
    />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '24px',
      }}
    >
      {CORE_FEATURES.map((feat, i) => (
        <div
          key={i}
          style={{
            padding: '28px',
            background: 'var(--eg-bg-surface, #ffffff)',
            borderRadius: '14px',
            border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
            boxShadow: 'var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05))',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <span style={{ fontSize: '32px' }}>{feat.icon}</span>
              <Badge variant="info">{feat.badge}</Badge>
            </div>
            <h3 style={{ margin: '0 0 10px', fontSize: '18px', fontWeight: 800 }}>{feat.title}</h3>
            <p style={{ margin: '0', fontSize: '14px', lineHeight: 1.6, color: 'var(--eg-text-secondary, #475569)' }}>
              {feat.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </Section>
);
