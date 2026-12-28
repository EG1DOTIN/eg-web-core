import type { SlideItem } from '../../index';

declare const __LIB_VERSION__: string | undefined;

export const LIB_VERSION = typeof __LIB_VERSION__ !== 'undefined' ? __LIB_VERSION__ : '1.3.0';

/* -------------------------------------------------------------------------- */
/* Portal Hero Banner Slides (Consumer Portals & Architecture News Highlights) */
/* -------------------------------------------------------------------------- */

export const PORTAL_HERO_SLIDES: SlideItem[] = [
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
