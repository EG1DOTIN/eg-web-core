import React, { useState } from 'react';
import { Button, ImageSlider } from '../../index';
import { PORTAL_HERO_SLIDES } from '../data/portalData';

export interface OverviewSectionProps {
  onOpenExample: () => void;
  onSelectSection: (section: 'overview' | 'features' | 'docs' | 'components') => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  onOpenExample,
  onSelectSection,
}) => {
  const [copiedInstall, setCopiedInstall] = useState(false);

  const handleCopyInstall = () => {
    navigator.clipboard.writeText('npm install eg-web-core');
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2200);
  };

  return (
    <>
      {/* Changing Banner Card (ImageSlider) Positioned on Top */}
      <div style={{ marginBottom: '32px' }}>
        <ImageSlider
          slides={PORTAL_HERO_SLIDES}
          intervalMs={6000}
          onButtonClick={(slide) => {
            if (slide.buttonHref === '#docs') {
              onSelectSection('docs');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (slide.buttonHref === '#components') {
              onSelectSection('components');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (slide.buttonHref === '#features') {
              onSelectSection('features');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        />
      </div>

      {/* Hero Showcase Banner */}
      <div
        style={{
          padding: '48px 36px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.18)',
          marginBottom: '40px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ maxWidth: '820px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <span
              style={{
                background: 'rgba(16, 185, 129, 0.2)',
                color: '#34d399',
                border: '1px solid rgba(52, 211, 153, 0.4)',
                borderRadius: '20px',
                padding: '4px 12px',
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.8px',
              }}
            >
              Official Open-Source Library (MIT)
            </span>
            <span style={{ fontSize: '13px', color: '#94a3b8' }}>Dual-Mode Vite & Next.js Compatible</span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 900,
              lineHeight: 1.15,
              margin: '0 0 16px',
              letterSpacing: '-0.8px',
            }}
          >
            Build Lightning-Fast, Resilient Web Apps with{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #34d399 0%, #38bdf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              EGWebCore
            </span>
          </h1>

          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.6,
              color: '#cbd5e1',
              margin: '0 0 28px',
              maxWidth: '720px',
            }}
          >
            A battle-tested React library delivering universal CSS design tokens, zero-backend-read caching,
            defense-in-depth sanitization, and responsive layout primitives with zero breaking changes across multiple consumer websites.
          </p>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', marginBottom: '32px' }}>
            <Button
              variant="primary"
              size="lg"
              onClick={onOpenExample}
              style={{
                padding: '12px 28px',
                fontSize: '15px',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              }}
            >
              🛍️ Explore Sample Application
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => onSelectSection('docs')}
              style={{
                padding: '12px 24px',
                fontSize: '15px',
                color: '#ffffff',
                borderColor: 'rgba(255, 255, 255, 0.25)',
              }}
            >
              📖 View Documentation
            </Button>
          </div>

          {/* Install Snippet */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(0, 0, 0, 0.45)',
              padding: '10px 18px',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              fontFamily: 'var(--eg-font-mono, monospace)',
              fontSize: '14px',
            }}
          >
            <span style={{ color: '#94a3b8' }}>$</span>
            <span style={{ color: '#38bdf8' }}>npm install eg-web-core</span>
            <button
              type="button"
              onClick={handleCopyInstall}
              style={{
                background: copiedInstall ? '#10b981' : 'rgba(255, 255, 255, 0.12)',
                color: '#ffffff',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '4px',
                fontSize: '12px',
                cursor: 'pointer',
                fontWeight: 600,
                marginLeft: '10px',
                transition: 'background 0.2s',
              }}
            >
              {copiedInstall ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginBottom: '40px',
        }}
      >
        {[
          { metric: '0 Layout Shift', label: 'CSS Custom Property Tokens', desc: 'Fluid clamp scaling across all devices.' },
          { metric: '98% Savings', label: 'Batched Bucket Telemetry', desc: '50-record aggregation prevents quota burns.' },
          { metric: '0 Firestore Reads', label: 'DataCache & SWR Strategy', desc: 'Static JSON with offline fallback.' },
          { metric: '100% Type-Safe', label: 'Full TypeScript 5.7+ Coverage', desc: 'Self-documenting APIs with JSDocs.' },
        ].map((stat, i) => (
          <div
            key={i}
            style={{
              padding: '24px',
              borderRadius: '12px',
              background: 'var(--eg-bg-surface, #ffffff)',
              border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
              boxShadow: 'var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05))',
            }}
          >
            <div style={{ fontSize: '24px', fontWeight: 900, color: '#10b981', marginBottom: '6px' }}>
              {stat.metric}
            </div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--eg-text-primary, #0f172a)', marginBottom: '4px' }}>
              {stat.label}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--eg-text-muted, #94a3b8)' }}>
              {stat.desc}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
