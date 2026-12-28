import React, { useState } from 'react';
import {
  Button,
  CommandPalette,
  ConsentBanner,
  Container,
  DocsViewer,
  Footer,
  Header,
  Modal,
  PageHeader,
  Section,
  ShareModal,
  ThemeProvider,
} from '../index';
import { CORE_DOCUMENTATION_ARTICLES } from './docsData';
import { LIB_VERSION } from './data/portalData';
import { OverviewSection } from './sections/OverviewSection';
import { FeaturesSection } from './sections/FeaturesSection';
import { ComponentsSection } from './sections/ComponentsSection';
import { AcmeDemoStore } from './examples/AcmeDemoStore';

type PortalSectionId = 'overview' | 'features' | 'docs' | 'components';

const PORTAL_TABS: ReadonlyArray<{ id: PortalSectionId; label: string; icon: string }> = [
  { id: 'overview', label: '📖 Overview & Quickstart', icon: '⚡' },
  { id: 'features', label: '✨ Core Features', icon: '🎨' },
  { id: 'docs', label: '📚 Full Documentation (eg-web-core/docs)', icon: '📑' },
  { id: 'components', label: '🧩 Interactive Playground', icon: '🛠️' },
];

export const ShowcaseApp: React.FC = () => {
  // 'portal': The Official EGWebCore Library Website
  // 'example': The Full Consumer Web App Example (Acme Demo Store)
  const [appMode, setAppMode] = useState<'portal' | 'example'>('portal');
  const [portalSection, setPortalSection] = useState<PortalSectionId>('overview');

  // Shared modal & palette states
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoShareOpen, setDemoShareOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const navigatePortal = (href: string) => {
    if (href === '#example') {
      setAppMode('example');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href === '#overview') {
      setPortalSection('overview');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href === '#features') {
      setPortalSection('features');
    } else if (href === '#docs') {
      setPortalSection('docs');
    } else if (href === '#components') {
      setPortalSection('components');
    }
  };

  return (
    <ThemeProvider defaultTheme="light-gray">
      {appMode === 'portal' && (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Header
            preset="generic"
            brandLogo={
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, rgb(185 16 34) 0%, rgb(2, 132, 199) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(185, 16, 34, 0.3)',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '18px',
                  }}
                >
                  ⚡
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        fontWeight: 800,
                        fontSize: '19px',
                        letterSpacing: '-0.3px',
                        color: 'var(--eg-text-primary, #0f172a)',
                      }}
                    >
                      EGWebCore <span style={{ color: '#10b981' }}>Library</span>
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '1px 6px',
                        borderRadius: '6px',
                        background: 'rgba(16, 185, 129, 0.12)',
                        color: 'var(--eg-color-primary, #10b981)',
                        border: '1px solid rgba(16, 185, 129, 0.28)',
                        lineHeight: '1.3',
                      }}
                    >
                      v{LIB_VERSION}
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '1px 6px',
                        borderRadius: '6px',
                        background: 'rgba(56, 189, 248, 0.12)',
                        color: 'var(--eg-color-sky, #0284c7)',
                        border: '1px solid rgba(56, 189, 248, 0.28)',
                        lineHeight: '1.3',
                      }}
                    >
                      Open Source (MIT)
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '11px',
                      color: 'var(--eg-text-muted, #94a3b8)',
                      fontWeight: 600,
                      letterSpacing: '0.5px',
                    }}
                  >
                    Universal React UI & Design Tokens Engine
                  </span>
                </div>
              </div>
            }
            brandUrl="#"
            containerMaxWidth="var(--eg-container-wide, min(1680px, 96%))"
            containerPadding="0 clamp(16px, 2.5vw, 32px)"
            showForkRibbon={true}
            forkRibbonUrl="https://github.com/EG1DOTIN/eg-web-core"
            forkRibbonText="FORK ME"
            forkRibbonPosition="right"
            githubUrl="https://github.com/EG1DOTIN/eg-web-core"
            showThemeToggle={true}
            showNotificationBell={true}
            showCacheBuster={true}
            navLinks={[
              { label: 'OVERVIEW', href: '#overview', active: portalSection === 'overview' },
              { label: 'FEATURES', href: '#features', active: portalSection === 'features' },
              { label: 'DOCUMENTATION', href: '#docs', active: portalSection === 'docs' },
              { label: 'COMPONENTS', href: '#components', active: portalSection === 'components' },
              { label: '🛍️ SAMPLE APP', href: '#example', highlight: true },
            ]}
            onNavigate={navigatePortal}
          />

          <Container wide style={{ flex: 1, paddingBottom: '60px' }}>
            {/* Portal Navigation Pills */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                margin: '24px 0 28px',
              }}
            >
              {PORTAL_TABS.map((tab) => {
                const isActive = portalSection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPortalSection(tab.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 20px',
                      borderRadius: '30px',
                      border: isActive
                        ? '1px solid var(--eg-color-primary, #10b981)'
                        : '1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.1))',
                      background: isActive ? 'var(--eg-color-primary, #10b981)' : 'var(--eg-bg-surface, #ffffff)',
                      color: isActive ? '#ffffff' : 'var(--eg-text-primary, #0f172a)',
                      fontWeight: 700,
                      fontSize: '13px',
                      cursor: 'pointer',
                      boxShadow: isActive ? '0 4px 14px rgba(16, 185, 129, 0.25)' : 'none',
                      transition: 'all 0.18s ease',
                    }}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {portalSection === 'overview' && (
              <OverviewSection
                onOpenExample={() => {
                  setAppMode('example');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onSelectSection={setPortalSection}
              />
            )}

            {portalSection === 'features' && <FeaturesSection />}

            {portalSection === 'docs' && (
              <Section>
                <PageHeader
                  badge="Official Documentation"
                  title="Authoritative Library Reference"
                  subtitle="Rendered live from eg-web-core/docs/*.md with interactive search, Table of Contents, and copyable code."
                />
                <DocsViewer
                  articles={CORE_DOCUMENTATION_ARTICLES}
                  defaultArticleId="overview"
                  syncUrl
                  showReadingProgress
                />
              </Section>
            )}

            {portalSection === 'components' && (
              <ComponentsSection
                onOpenModal={() => setDemoModalOpen(true)}
                onOpenShare={() => setDemoShareOpen(true)}
                onOpenPalette={() => setPaletteOpen(true)}
              />
            )}
          </Container>

          <Footer
            preset="generic"
            containerMaxWidth="var(--eg-container-wide, min(1680px, 96%))"
            containerPadding="0 clamp(16px, 2.5vw, 32px)"
            onNavigate={(href) => {
              navigatePortal(href);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            brandLogo={
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '24px' }}>⚡</span>
                <span style={{ fontSize: '18px', fontWeight: 800, color: '#ffffff' }}>
                  EGWebCore <span style={{ color: '#10b981' }}>Library</span>
                </span>
              </div>
            }
            brandSubtitle="Open-Source Modular Design System & UI Component Suite"
            aboutText="A unified, high-performance open-source React component library providing design tokens, layout primitives, and resilient client services for modern web applications."
            copyrightText="© 2026 EGWebCore Library • Open Source (MIT)"
            developedByText="EG1"
            developedByUrl="https://eg1.in"
            privacyPolicyUrl="#"
            sections={[
              {
                title: 'Library Documentation',
                links: [
                  { label: 'Architecture & Overview', href: '#docs' },
                  { label: 'Design Tokens & Theming', href: '#docs' },
                  { label: 'Layout Components', href: '#docs' },
                  { label: 'UI Primitives & Modals', href: '#docs' },
                  { label: 'Hooks & DataCache Service', href: '#docs' },
                  { label: 'MIT Open-Source License', href: 'https://github.com/EG1DOTIN/eg-web-core' },
                ],
              },
              {
                title: 'Consumer Ecosystem',
                links: [
                  { label: 'EG1 Main Portal', href: 'https://eg1.in' },
                  { label: 'Marwadi Chess Platform', href: 'https://mchess.eg1.in' },
                  { label: 'pyEGClamUI Antivirus Portal', href: 'https://av.eg1.in' },
                  { label: 'Sample Store Application', href: '#example' },
                ],
              },
            ]}
          />
        </div>
      )}

      {appMode === 'example' && (
        <AcmeDemoStore
          onExit={() => {
            setAppMode('portal');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* Interactive Modal Dialog (Usable from playground) */}
      <Modal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        title="EGWebCore Interactive Dialog"
        maxWidth="520px"
        footer={
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <Button variant="secondary" size="sm" onClick={() => setDemoModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={() => setDemoModalOpen(false)}>
              Confirm Action
            </Button>
          </div>
        }
      >
        <p style={{ margin: '0 0 12px', fontSize: '14px', lineHeight: 1.6, color: 'var(--eg-text-secondary, #475569)' }}>
          This accessible modal dialog is powered by <code>&lt;Modal&gt;</code> from the <code>eg-web-core</code> library.
        </p>
        <p style={{ margin: '0', fontSize: '14px', lineHeight: 1.6, color: 'var(--eg-text-secondary, #475569)' }}>
          It features backdrop blur, focus trapping, keyboard ESC dismissal, and automatic body scroll locking.
        </p>
      </Modal>

      {/* Interactive Share Modal (Usable from playground) */}
      <ShareModal
        isOpen={demoShareOpen}
        onClose={() => setDemoShareOpen(false)}
        title="EGWebCore Library — Universal React 18 Engine"
        url="https://web-core.eg1.in"
        description="Unified React component library, design tokens, hooks, and services powering the EG1 ecosystem."
      />

      {/* Global Command Palette (Ctrl+K / Cmd+K) */}
      <CommandPalette
        isOpen={paletteOpen}
        onOpenChange={setPaletteOpen}
        items={[
          {
            id: 'nav-overview',
            label: 'Go to Overview',
            group: 'Navigation',
            onSelect: () => {
              setAppMode('portal');
              setPortalSection('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
          },
          {
            id: 'nav-features',
            label: 'Go to Features',
            group: 'Navigation',
            onSelect: () => {
              setAppMode('portal');
              setPortalSection('features');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
          },
          {
            id: 'nav-docs',
            label: 'Go to Documentation',
            group: 'Navigation',
            onSelect: () => {
              setAppMode('portal');
              setPortalSection('docs');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
          },
          {
            id: 'nav-components',
            label: 'Go to Components & v1.3 Demo',
            group: 'Navigation',
            keywords: ['toast', 'skeleton', 'errorboundary', 'modal', 'charts', 'datagrid'],
            onSelect: () => {
              setAppMode('portal');
              setPortalSection('components');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
          },
          {
            id: 'mode-example',
            label: 'Switch to Acme Demo Store Example',
            group: 'Modes',
            onSelect: () => {
              setAppMode('example');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
          },
          {
            id: 'open-share',
            label: 'Open Share Modal',
            group: 'Actions',
            onSelect: () => setDemoShareOpen(true),
          },
        ]}
      />

      <ConsentBanner />
    </ThemeProvider>
  );
};
