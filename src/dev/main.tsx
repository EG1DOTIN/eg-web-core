import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import '../tokens/tokens.css';
import {
  ThemeProvider,
  Header,
  Footer,
  ImageSlider,
  SlideItem,
  Container,
  Section,
  PageHeader,
  TotemTicker,
  ProductGrid,
  BlogList,
  UpdatesTimeline,
  DocsViewer,
  MarkdownViewer,
  Button,
  Badge,
  Modal,
  ShareModal,
  ConsentBanner,
  ConsentControl,
  ContactForm,
  BarChart,
  LineChart,
  PieChart,
  Histogram,
  ScatterPlot,
  Sparkline,
  StatCard,
  DataGrid,
  ProductItem,
  BlogPostItem,
  UpdateEntry,
} from '../index';
import { CORE_DOCUMENTATION_ARTICLES } from './docsData';

declare const __LIB_VERSION__: string | undefined;
const LIB_VERSION = typeof __LIB_VERSION__ !== 'undefined' ? __LIB_VERSION__ : '1.2.0';

/* -------------------------------------------------------------------------- */
/* Consumer Web App Example Mock Data (Acme Demo Store)                       */
/* -------------------------------------------------------------------------- */

const EXAMPLE_PRODUCTS: ProductItem[] = [
  {
    id: 'demo-widget-a',
    slug: 'acme-demo-widget-a',
    title: 'Acme Demo Widget A',
    subtitle: 'Illustrative Component Model & Card Template',
    category: 'Sample Widgets',
    description:
      'A simple demonstration product showing how ProductGrid, badges, pricing slots, and action buttons render with responsive styling.',
    version: '1.0.0-demo',
    webapp_link: '#',
    button1: { label: 'Sample Action', url: '#' },
    button2: { label: 'Demo Docs', url: '#insights' },
  },
  {
    id: 'sample-tshirt',
    slug: 'acme-sample-tshirt',
    title: 'Acme Sample T-Shirt',
    subtitle: 'Demonstration Retail Apparel Item',
    category: 'Apparel Demo',
    description:
      'Placeholder e-commerce product showcasing retail layout tags, size indicators, and secondary modal trigger actions.',
    version: 'Sample Item',
    webapp_link: '#',
    button1: { label: 'View Sample', url: '#' },
    button2: { label: 'Size Chart', url: '#' },
  },
  {
    id: 'test-gadget-pro',
    slug: 'acme-test-gadget-pro',
    title: 'Acme Test Gadget Pro',
    subtitle: 'Sample Hardware & Specifications Preview',
    category: 'Electronics Demo',
    description:
      'Dummy hardware specification item showing feature bullet points, tags, and container grid responsiveness across mobile and desktop.',
    version: 'Beta-0.1',
    webapp_link: '#',
    button1: { label: 'Inspect Specs', url: '#' },
    button2: { label: 'Demo Manual', url: '#' },
  },
];

const EXAMPLE_BLOG_POSTS: BlogPostItem[] = [
  {
    id: '1',
    slug: 'welcome-to-acme-demo-store',
    title: 'Welcome to the Acme Demo Store Example',
    description:
      'An illustrative guide demonstrating how BlogList, MarkdownViewer, and reading time tags format dynamic posts in your app.',
    date: 'Oct 26, 2026',
    author: 'Demo Author',
    readingTime: '3 min read',
    tags: ['sample', 'demo', 'tutorial'],
    content: `
### Example Markdown Article
This is an illustrative sample article demonstrating the **MarkdownViewer** component provided by \`eg-web-core\`.

- **Formatted Lists**: Automatic typography and padding using design tokens.
- **Code Highlighting**: Syntax styling for snippets and command examples.
- **Zero-Backend Reads**: Static Markdown content rendered directly without expensive cloud queries.

\`\`\`tsx
import { BlogList, MarkdownViewer } from 'eg-web-core';
\`\`\`
    `,
  },
  {
    id: '2',
    slug: 'customizing-components-in-consumer-apps',
    title: 'How Consumer Applications Customize Base Library Components',
    description:
      'A walkthrough showing how website projects configure logos, headers, footers, and color themes.',
    date: 'Oct 22, 2026',
    author: 'Sample Staff',
    readingTime: '4 min read',
    tags: ['guide', 'architecture', 'theming'],
    content: `
### Complete Configurability
Consumer applications configure their own visual identity by passing simple props or wrapping base components:

- **Custom Logo**: Use \`brandLogo\` in \`<Header />\` to render your customized project logo.
- **Neutral Defaults**: Components work out-of-the-box without hardcoded vendor branding.
- **Theme Variables**: Easily switch between light, dark, and crystal gradient color themes.
    `,
  },
];

const EXAMPLE_UPDATES: UpdateEntry[] = [
  {
    id: 'upd-1-0-1',
    version: '1.0.1',
    date: 'November 2026',
    title: 'EGWebCore v1.0.1: Clean Title Slugs & Rich Social Sharing',
    category: 'FEATURE',
    description: 'Updated core library with semantic blog title slug routing, enhanced ShareModal with image preview, and mobile native sharing.',
    highlights: [
      'DataCache.getBlogSlug(): Semantic title slug derivation from filenames/titles for SEO-friendly URLs.',
      'ShareModal: Added imageUrl thumbnail preview card, Facebook share target, and automatic title deduplication.',
      'MarkdownViewer & BlogPostView: Added explicit shareUrl prop and navigator.share() mobile integration.',
    ],
  },
  {
    id: 'upd-1-0-0',
    version: '1.0.0',
    date: 'October 2026',
    title: 'Official Open-Source Release of EGWebCore',
    category: 'SETUP',
    description: 'Initial release of EGWebCore universal React UI primitives, design tokens, and hooks.',
    highlights: [
      'Configured universal Header and Footer custom presets.',
      'Enabled ThemeToggle, NotificationBell, and interactive news ticker.',
      'Integrated DataCache with SWR and 50-record bucket telemetry.',
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Portal Hero Banner Slides (Consumer Portals & Architecture News Highlights) */
/* -------------------------------------------------------------------------- */

const PORTAL_HERO_SLIDES: SlideItem[] = [
  {
    title: 'Modular Component Architecture',
    subtitle: 'Universal React 18 UI primitives, unified design tokens, and high-performance layout components designed for scalable, resilient web applications.',
    badge: 'Core Architecture',
    buttonLabel: 'Explore Components',
    buttonHref: '#components',
    crystalThemeIndex: 1,
  },
  {
    title: 'Zero Firestore Billing Spikes',
    subtitle: 'DataCache static JSON + SWR caching shields backend quotas from unexpected cost spikes with deterministic sub-millisecond client loads.',
    badge: 'Architecture News',
    buttonLabel: 'Read Caching Guide',
    buttonHref: '#docs',
    crystalThemeIndex: 2,
  },
  {
    title: 'Batched Bucket Telemetry & 2FA Defense',
    subtitle: '50-record bucket telemetry reduces cloud write operations by 98% with hardened three-tier administrative lockout defense.',
    badge: 'Security News',
    buttonLabel: 'Security Specs',
    buttonHref: '#docs',
    crystalThemeIndex: 3,
  },
  {
    title: 'Responsive & Accessible Design System',
    subtitle: 'Dynamic dark/light themes, widescreen responsive layouts, and WCAG accessibility standards across all screen sizes.',
    badge: 'Design System',
    buttonLabel: 'Explore Playground',
    buttonHref: '#components',
    crystalThemeIndex: 4,
  },
];

/* -------------------------------------------------------------------------- */
/* Main Application Component: Dual-Mode EGWebCore Portal & Sample App        */
/* -------------------------------------------------------------------------- */

export const ShowcaseApp: React.FC = () => {
  // 'portal': The Official EGWebCore Library Website
  // 'example': The Full Consumer Web App Example (Acme Demo Store)
  const [appMode, setAppMode] = useState<'portal' | 'example'>('portal');

  // Active section in Portal mode: 'overview' | 'features' | 'docs' | 'components'
  const [portalSection, setPortalSection] = useState<'overview' | 'features' | 'docs' | 'components'>('overview');

  // Interactive Modal State
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoShareOpen, setDemoShareOpen] = useState(false);
  const [barLayout, setBarLayout] = useState<'vertical' | 'horizontal'>('vertical');
  const [barVariant, setBarVariant] = useState<'grouped' | 'stacked'>('grouped');
  const [pieVariant, setPieVariant] = useState<'pie' | 'donut'>('donut');
  const [gridBulkMessage, setGridBulkMessage] = useState<string | null>(null);
  const [copiedInstall, setCopiedInstall] = useState(false);

  const handleCopyInstall = () => {
    navigator.clipboard.writeText('npm install eg-web-core');
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2200);
  };

  return (
    <ThemeProvider defaultTheme="light-gray">
      {/* ================================================================== */}
      {/* MODE 1: OFFICIAL EGWEBCORE LIBRARY WEBSITE & PORTAL                */}
      {/* ================================================================== */}
      {appMode === 'portal' && (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* Official Library Header */}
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
              {
                label: 'OVERVIEW',
                href: '#overview',
                active: portalSection === 'overview',
              },
              {
                label: 'FEATURES',
                href: '#features',
                active: portalSection === 'features',
              },
              {
                label: 'DOCUMENTATION',
                href: '#docs',
                active: portalSection === 'docs',
              },
              {
                label: 'COMPONENTS',
                href: '#components',
                active: portalSection === 'components',
              },
              {
                label: '🛍️ SAMPLE APP',
                href: '#example',
                highlight: true,
              },
            ]}
            onNavigate={(href) => {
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
            }}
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
              {(
                [
                  { id: 'overview', label: '📖 Overview & Quickstart', icon: '⚡' },
                  { id: 'features', label: '✨ Core Features', icon: '🎨' },
                  { id: 'docs', label: '📚 Full Documentation (eg-web-core/docs)', icon: '📑' },
                  { id: 'components', label: '🧩 Interactive Playground', icon: '🛠️' },
                ] as const
              ).map((tab) => {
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

            {/* ------------------------------------------------------------ */}
            {/* Section 1: Overview & Hero                                   */}
            {/* ------------------------------------------------------------ */}
            {portalSection === 'overview' && (
              <>
                {/* Changing Banner Card (ImageSlider) Positioned on Top */}
                <div style={{ marginBottom: '32px' }}>
                  <ImageSlider
                    slides={PORTAL_HERO_SLIDES}
                    intervalMs={6000}
                    onButtonClick={(slide) => {
                      if (slide.buttonHref === '#docs') {
                        setPortalSection('docs');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else if (slide.buttonHref === '#components') {
                        setPortalSection('components');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else if (slide.buttonHref === '#features') {
                        setPortalSection('features');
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

                    {/* Action Buttons (Single prominent example link) */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', marginBottom: '32px' }}>
                      <Button
                        variant="primary"
                        size="lg"
                        onClick={() => {
                          setAppMode('example');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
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
                        onClick={() => setPortalSection('docs')}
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
            )}

            {/* ------------------------------------------------------------ */}
            {/* Section 2: Core Features Grid                                */}
            {/* ------------------------------------------------------------ */}
            {portalSection === 'features' && (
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
                  {[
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
                  ].map((feat, i) => (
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
            )}

            {/* ------------------------------------------------------------ */}
            {/* Section 3: Full Documentation (from eg-web-core/docs)        */}
            {/* ------------------------------------------------------------ */}
            {portalSection === 'docs' && (
              <Section>
                <PageHeader
                  badge="Official Documentation"
                  title="Authoritative Library Reference"
                  subtitle="Rendered live from eg-web-core/docs/*.md with interactive search, Table of Contents, and copyable code."
                />
                <DocsViewer articles={CORE_DOCUMENTATION_ARTICLES} defaultArticleId="overview" />
              </Section>
            )}

            {/* ------------------------------------------------------------ */}
            {/* Section 4: Interactive Component Playground                  */}
            {/* ------------------------------------------------------------ */}
            {portalSection === 'components' && (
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
                    <Button variant="primary" size="md">
                      Primary Button
                    </Button>
                    <Button variant="secondary" size="md">
                      Secondary Button
                    </Button>
                    <Button variant="outline" size="md">
                      Outline Button
                    </Button>
                    <Button variant="danger" size="md">
                      Danger Button
                    </Button>
                    <Button variant="ghost" size="md">
                      Ghost Button
                    </Button>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
                    <Button variant="primary" size="sm">
                      Small Button
                    </Button>
                    <Button variant="primary" size="md">
                      Medium Button
                    </Button>
                    <Button variant="primary" size="lg">
                      Large Button
                    </Button>
                    <Button variant="outline" size="md" onClick={() => setDemoModalOpen(true)}>
                      🪟 Open Interactive Modal
                    </Button>
                    <Button variant="outline" size="md" onClick={() => setDemoShareOpen(true)}>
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
                      <>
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
                      </>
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
      <Badge variant="primary">Active v{LIB_VERSION}</Badge>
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
              </Section>
            )}
          </Container>

          {/* Official Library Footer */}
          <Footer
            preset="generic"
            containerMaxWidth="var(--eg-container-wide, min(1680px, 96%))"
            containerPadding="0 clamp(16px, 2.5vw, 32px)"
            onNavigate={(href) => {
              if (href === '#example') {
                setAppMode('example');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else if (href === '#docs') {
                setPortalSection('docs');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else if (href === '#components') {
                setPortalSection('components');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else if (href === '#features') {
                setPortalSection('features');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else if (href === '#overview') {
                setPortalSection('overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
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

      {/* ================================================================== */}
      {/* MODE 2: FULL CONSUMER WEB APP EXAMPLE (Acme Demo Store)            */}
      {/* ================================================================== */}
      {appMode === 'example' && (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* Persistent Return Bar */}
          <div
            style={{
              background: 'linear-gradient(90deg, #1e1b4b 0%, #064e3b 100%)',
              color: '#ffffff',
              padding: '10px 20px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              fontSize: '13px',
              fontWeight: 600,
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
              position: 'sticky',
              top: 0,
              zIndex: 9999,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '16px' }}>⚡</span>
              <span>
                <strong>SAMPLE APPLICATION</strong> — Demonstrating an illustrative sample app (<strong>Acme Demo Store</strong>) built with <strong>EGWebCore Library</strong>.
              </span>
            </div>

            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setAppMode('portal');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                background: '#10b981',
                color: '#ffffff',
                border: 'none',
                fontWeight: 800,
                boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)',
              }}
            >
              ← Back to EGWebCore Library
            </Button>
          </div>

          {/* Consumer Web App Header (Completely transformed brand & nav) */}
          <Header
            preset="custom"
            brandLogo={
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '20px',
                  }}
                >
                  🛍️
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    style={{
                      fontWeight: 800,
                      fontSize: '19px',
                      letterSpacing: '-0.3px',
                      color: 'var(--eg-text-primary, #0f172a)',
                    }}
                  >
                    Acme <span style={{ color: '#10b981' }}>Demo Store</span>
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      color: 'var(--eg-text-muted, #94a3b8)',
                      fontWeight: 600,
                      letterSpacing: '0.4px',
                    }}
                  >
                    Sample E-Commerce & Catalog Application
                  </span>
                </div>
              </div>
            }
            brandUrl="#"
            containerMaxWidth="var(--eg-container-wide, min(1680px, 96%))"
            containerPadding="0 clamp(16px, 2.5vw, 32px)"
            showForkRibbon={false}
            showThemeToggle={true}
            showNotificationBell={true}
            showCacheBuster={true}
            navLinks={[
              { label: 'DEMO PRODUCTS', href: '#products', active: true },
              { label: 'ANALYTICS', href: '#analytics' },
              { label: 'SAMPLE POSTS', href: '#insights' },
              { label: 'CHANGELOG', href: '#releases' },
              { label: 'SAMPLE CONTACT', href: '#contact' },
            ]}
            quickAction={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setAppMode('portal');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                ← Exit Demo
              </Button>
            }
          />

          <Container wide style={{ flex: 1, paddingBottom: '60px' }}>
            {/* Consumer Hero Slider */}
            <div style={{ marginTop: '20px' }}>
              <ImageSlider />
            </div>

            {/* Consumer News Ticker */}
            <TotemTicker
              items={[
                {
                  id: '1',
                  title: `Acme Demo Store v${LIB_VERSION} Active`,
                  description: 'Illustrative sample demonstration showcasing EGWebCore layout, charts, DataGrid, and UI primitives.',
                },
                {
                  id: '2',
                  title: 'Demonstration Notice',
                  description: 'All products, blog posts, and contact forms on this page are non-real sample mockups.',
                },
              ]}
            />

            {/* Consumer Products Section */}
            <Section id="products">
              <PageHeader
                badge="Demo Catalog"
                title="Sample Products Showcase"
                subtitle="Illustrating how ProductGrid and ProductCard look in an e-commerce or product catalog web app."
              />
              <ProductGrid products={EXAMPLE_PRODUCTS} />
            </Section>

            {/* Consumer Store Analytics & Mock Graphs Section */}
            <Section id="analytics">
              <PageHeader
                badge="Live Mock Analytics"
                title="Store Telemetry & Sales Insights"
                subtitle="Sample e-commerce dashboard built with EGWebCore StatCard, Sparkline, BarChart, LineChart, PieChart, Histogram, and ScatterPlot using mock store data."
              />

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '16px',
                  marginBottom: '20px',
                }}
              >
                <StatCard
                  title="Monthly Store Revenue"
                  value="$48,240"
                  subtitle="Mock 12-week gross sales"
                  trend={{ value: '+14.8%', direction: 'up' }}
                  sparkline={
                    <Sparkline
                      data={[28, 31, 30, 35, 39, 38, 42, 44, 41, 46, 47, 48]}
                      variant="area"
                      width="100%"
                      height={36}
                      showMinMaxDots
                    />
                  }
                />
                <StatCard
                  title="Orders Fulfilled"
                  value={1428}
                  subtitle="Across 4 product categories"
                  trend={{ value: '+9.2%', direction: 'up' }}
                  sparkline={
                    <Sparkline
                      data={[92, 104, 98, 112, 118, 125, 121, 134, 130, 141, 138, 149]}
                      variant="bar"
                      width="100%"
                      height={36}
                      color="var(--eg-color-sky, #38bdf8)"
                    />
                  }
                />
                <StatCard
                  title="Avg. Order Value"
                  value="$64.50"
                  subtitle="Sample basket benchmark"
                  trend={{ value: '+3.1%', direction: 'up' }}
                  sparkline={
                    <Sparkline
                      data={[58, 60, 59, 61, 63, 62, 64, 63, 65, 64, 66, 65]}
                      variant="line"
                      width="100%"
                      height={36}
                      color="var(--eg-color-amber, #f59e0b)"
                    />
                  }
                />
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                  gap: '20px',
                }}
              >
                <BarChart
                  title="Monthly Orders by Category"
                  subtitle="Mock unit volume across storefront lines"
                  variant="stacked"
                  exportable
                  exportFileName="acme-orders-by-category"
                  xAxisLabel="Month"
                  yAxisLabel="Orders"
                  data={[
                    { label: 'Jul', widgets: 140, apparel: 95, gadgets: 62 },
                    { label: 'Aug', widgets: 165, apparel: 110, gadgets: 74 },
                    { label: 'Sep', widgets: 190, apparel: 125, gadgets: 88 },
                    { label: 'Oct', widgets: 215, apparel: 142, gadgets: 105 },
                    { label: 'Nov', widgets: 248, apparel: 168, gadgets: 124 },
                    { label: 'Dec', widgets: 280, apparel: 192, gadgets: 148 },
                  ]}
                  series={[
                    { key: 'widgets', label: 'Widgets' },
                    { key: 'apparel', label: 'Apparel' },
                    { key: 'gadgets', label: 'Gadgets' },
                  ]}
                />

                <LineChart
                  title="Weekly Storefront Visits vs. Checkouts"
                  subtitle="Mock visitor funnel with 2,500 daily target"
                  showArea
                  exportable
                  exportFileName="acme-store-traffic"
                  referenceLines={[{ value: 2500, label: 'Target (2.5K)' }]}
                  data={[
                    { label: 'Mon', visits: 1950, checkouts: 410 },
                    { label: 'Tue', visits: 2240, checkouts: 485 },
                    { label: 'Wed', visits: 2580, checkouts: 560 },
                    { label: 'Thu', visits: 2490, checkouts: 520 },
                    { label: 'Fri', visits: 2980, checkouts: 675 },
                    { label: 'Sat', visits: 3210, checkouts: 730 },
                    { label: 'Sun', visits: 2890, checkouts: 640 },
                  ]}
                  series={[
                    { key: 'visits', label: 'Store Visits' },
                    { key: 'checkouts', label: 'Checkouts', dashed: true },
                  ]}
                />

                <PieChart
                  title="Revenue Share by Product Line"
                  subtitle="Mock category revenue breakdown"
                  variant="donut"
                  centerValue="$48.2K"
                  centerLabel="Gross Sales"
                  exportable
                  exportFileName="acme-revenue-share"
                  valueFormatter={(v) => `$${v.toLocaleString()}`}
                  data={[
                    { label: 'Hardware Gadgets', value: 21400 },
                    { label: 'Developer Widgets', value: 14800 },
                    { label: 'Apparel & Merch', value: 8240 },
                    { label: 'Accessories', value: 3800 },
                  ]}
                />

                <Histogram
                  title="Order Basket Value Distribution ($)"
                  subtitle="Mock checkout totals with Mean & Median markers"
                  bins={7}
                  showMean
                  showMedian
                  xAxisLabel="Basket Total ($)"
                  yAxisLabel="Orders"
                  valueFormatter={(v) => `$${Math.round(v)}`}
                  data={[
                    18, 22, 25, 29, 34, 38, 42, 45, 49, 52, 54, 58, 62, 65,
                    68, 72, 75, 79, 84, 88, 95, 104, 118, 129, 142,
                  ]}
                />

                <ScatterPlot
                  title="Product Price vs. Monthly Units Sold"
                  subtitle="Mock SKU performance with review count bubble sizing & trendline"
                  showTrendline
                  xAxisLabel="Price ($)"
                  yAxisLabel="Units Sold"
                  xFormatter={(v) => `$${v}`}
                  data={[
                    { x: 19, y: 240, z: 185, group: 'Widgets', label: 'Mini Cable Clip' },
                    { x: 29, y: 195, z: 140, group: 'Apparel', label: 'Demo T-Shirt' },
                    { x: 49, y: 160, z: 120, group: 'Widgets', label: 'Acme Widget A' },
                    { x: 65, y: 132, z: 95, group: 'Apparel', label: 'Dev Hoodie' },
                    { x: 89, y: 110, z: 160, group: 'Gadgets', label: 'USB-C Hub' },
                    { x: 129, y: 78, z: 115, group: 'Gadgets', label: 'Test Gadget Pro' },
                    { x: 169, y: 52, z: 85, group: 'Gadgets', label: 'Dock Station' },
                  ]}
                />
              </div>
            </Section>

            {/* Consumer Blog / Insights Section */}
            <Section id="insights">
              <PageHeader
                badge="Sample Articles"
                title="Demo Blog & Guides"
                subtitle="Illustrating how BlogList and MarkdownViewer render in a documentation or content portal."
              />
              <BlogList posts={EXAMPLE_BLOG_POSTS} />
            </Section>

            {/* Consumer Updates Timeline */}
            <Section id="releases">
              <PageHeader
                badge="Changelog"
                title="Sample Release Timeline"
                subtitle="Illustrating how UpdatesTimeline renders version badges, release dates, and highlight bullet points."
              />
              <UpdatesTimeline updates={EXAMPLE_UPDATES} />
            </Section>

            {/* Consumer Contact Form */}
            <Section id="contact">
              <PageHeader
                badge="Sample Form"
                title="Demo Contact Inquiry"
                subtitle="A sample contact form demonstrating math CAPTCHA, form validation, and feedback states."
              />
              <ContactForm
                title="Send a Sample Message (Demo)"
                subtitle="This is a demonstration form. Submissions will log to your browser console without storing data."
                requireContactNumber={false}
                enableCaptcha={true}
                onSubmit={async (payload) => {
                  console.log('Sample Demo Contact Inquiry:', payload);
                  return {
                    success: true,
                    message: 'Thank you! Your sample message has been received in the demo environment.',
                  };
                }}
                channels={[
                  {
                    id: 'email',
                    label: 'Sample Desk',
                    value: 'demo@example.com',
                    href: 'mailto:demo@example.com',
                  },
                  {
                    id: 'docs',
                    label: 'Sample Help',
                    value: 'help.example.com',
                    href: '#',
                  },
                ]}
              />
            </Section>
          </Container>

          {/* Consumer Web App Footer */}
          <Footer
            preset="custom"
            containerMaxWidth="var(--eg-container-wide, min(1680px, 96%))"
            containerPadding="0 clamp(16px, 2.5vw, 32px)"
            brandLogo={
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '22px' }}>🛍️</span>
                <span style={{ fontSize: '18px', fontWeight: 800, color: '#ffffff' }}>
                  Acme <span style={{ color: '#10b981' }}>Demo Store</span>
                </span>
              </div>
            }
            brandSubtitle="Sample Demo Application"
            aboutText="Acme Demo Store is an illustrative demonstration application built with EGWebCore Library to show reusable components, theming, and layout primitives."
            copyrightText="© 2026 Acme Demo Store (Illustrative Example). Powered by EGWebCore."
            developedByText="Return to EGWebCore Library Portal"
            developedByUrl="#"
            onNavigate={() => {
              setAppMode('portal');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            sections={[
              {
                title: 'Sample Products',
                links: [
                  { label: 'Acme Demo Widget A', href: '#products' },
                  { label: 'Acme Sample T-Shirt', href: '#products' },
                  { label: 'Acme Test Gadget Pro', href: '#products' },
                  { label: 'Store Analytics', href: '#analytics' },
                ],
              },
              {
                title: 'Sample Resources',
                links: [
                  { label: 'Welcome to Acme Demo Store', href: '#insights' },
                  { label: 'Customizing Components Guide', href: '#insights' },
                  { label: 'Sample Release Timeline', href: '#releases' },
                ],
              },
            ]}
          />
        </div>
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

      {/* Global GDPR Consent Banner */}
      <ConsentBanner />
    </ThemeProvider>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(<ShowcaseApp />);
