import type { ProductItem, BlogPostItem, UpdateEntry } from '../../index';

/* -------------------------------------------------------------------------- */
/* Consumer Web App Example Mock Data (Acme Demo Store)                       */
/* -------------------------------------------------------------------------- */

export const EXAMPLE_PRODUCTS: ProductItem[] = [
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

export const EXAMPLE_BLOG_POSTS: BlogPostItem[] = [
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

export const EXAMPLE_UPDATES: UpdateEntry[] = [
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
