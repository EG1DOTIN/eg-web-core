# 04. Content & Domain Feature Modules

Source files: [`src/components/content/`](../../src/components/content/MarkdownViewer.tsx)

---

## 1. `MarkdownViewer` (Alias: `MdViewer`) & `normalizeMarkdown`

Renders raw Markdown strings or external `.md` files with YAML frontmatter extraction, XSS sanitization (`sanitizeHtml`), syntax-highlighted code blocks with 1-click copy, GitHub alert callouts (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`), interactive Mermaid diagrams (with fullscreen zoom/pan modal), image lightbox, and Table of Contents.

### `MarkdownViewerProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `content` | `string` | `undefined` | Raw Markdown text (supports YAML frontmatter) |
| `url` | `string` | `undefined` | URL or relative path to fetch `.md` file |
| `metadata` | `MarkdownMetadata` | `{}` | Fallback metadata (`title`, `author`, `date`, `category`, `tags`, `readingTime`, `imageUrl`, `description`) |
| `title` / `author` / `date` / `category` / `tags` / `readingTime` / `imageUrl` / `description` | Explicit overrides | `undefined` | Overrides parsed frontmatter values |
| `textAlign` | `'left' \| 'center' \| 'right' \| 'justify'` | `'justify'` | Prose alignment |
| `onBack` / `backLabel` | `() => void` / `string` | `'Back'` | Optional back button above article |
| `showShare` / `shareUrl` | `boolean` / `string` | `true` | Enables `ShareModal` button |
| `showRaw` | `boolean` | `true` | Enables raw Markdown view & copy modal |
| `showToc` | `boolean` | `false` | Renders extracted `H2`/`H3` Table of Contents (uses shared `extractTocHeadings()`, skipping fenced code blocks and deduplicating repeated slugs) |
| `showReadingProgress` | `boolean` | `false` | Displays a sticky top scroll progress bar |
| `headerExtra` / `footerExtra` | `React.ReactNode` | `undefined` | Custom slots before/after article body |

> **Print Styling:** `src/styles/markdown.css` includes `@media print` rules that automatically hide headers, footers, sidebars, copy buttons, consent banners, toasts, and reading progress bars while expanding overflow wrappers for clean PDF/paper output.

### `normalizeMarkdown(md: string): string`
Utility function exported alongside `MarkdownViewer` that strips legacy MS Office conditional comments and normalizes markdown formatting outside fenced code blocks.

### Example
```tsx
import React from 'react';
import { MarkdownViewer, normalizeMarkdown } from 'eg-web-core';

const mdSource = normalizeMarkdown(`---
title: "Zero-Read DataCache Pattern"
author: "Core Team"
date: "2026-12-10"
category: "Architecture"
tags: ["Cache", "Performance"]
---

## Why Static JSON + LocalStorage?

> [!TIP]
> Serving bundled JSON prevents Firestore read spikes on high-traffic pages.
`);

export function GuidePage() {
  return <MarkdownViewer content={mdSource} showToc showShare showRaw />;
}
```

---

## 2. `DocsViewer`

Multi-document knowledge base explorer with categorized collapsible sidebar, live fuzzy search, auto-generated `"On This Page"` TOC (with `IntersectionObserver` scroll spy and code-block-safe deduplicated slugs), optional URL deep-linking (`?doc=<id>`), optional reading progress bar, breadcrumb navigation, raw Markdown modal, copy action, and mobile drawer.

### `DocsViewerProps` & `DocArticle`
```ts
export interface DocArticle {
  id: string;
  title: string;
  category: string;
  content: string;
  tags?: string[];
  readingTime?: string;
}

export interface DocsViewerProps {
  articles: DocArticle[];
  defaultArticleId?: string;
  /** Sync active article ID with URL query parameter (`?doc=<id>`) (default: false) */
  syncUrl?: boolean;
  /** Show a thin sticky reading progress bar at the top of the viewport (default: false) */
  showReadingProgress?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
```

### Example
```tsx
import React from 'react';
import { DocsViewer, DocArticle } from 'eg-web-core';

const docs: DocArticle[] = [
  {
    id: 'quickstart',
    title: 'Quickstart',
    category: 'Getting Started',
    tags: ['install', 'setup'],
    readingTime: '3 min read',
    content: '# Quickstart\n\nInstall `eg-web-core` and import `eg-web-core/style.css`.',
  },
];

export function KnowledgeBase() {
  return <DocsViewer articles={docs} defaultArticleId="quickstart" />;
}
```

---

## 3. `BlogList`, `BlogCard`, `BlogPostView`, & `BlogSidebar`

Complete blog engine consuming `BlogPostItem[]`.

### Prop Tables
- **`BlogListProps`:**
  - `posts: BlogPostItem[]` (Required)
  - `pageSize?: number`
  - `currentPage?: number`
  - `showExcerpt?: boolean` (default `false`)
  - `fallbackImageUrl?: string`
  - `onPageChange?: (page: number) => void`
  - `onSelectPost?: (post: BlogPostItem) => void`
- **`BlogCardProps`:** `post: BlogPostItem`, `onSelect?`, `showExcerpt?`, `fallbackImageUrl?`, `className?`, `style?`.
- **`BlogPostViewProps`:** `post: BlogPostItem`, `onBack?`, `textAlign?` (`'justify'`), `showToc?` (`true`), `showShare?` (`true`), `shareUrl?`, `className?`, `style?`.
- **`BlogSidebarProps`:** `categories: { name: string; count: number }[]`, `recentPosts: BlogPostItem[]`, `selectedCategory?`, `searchQuery?`, `onSearchChange?`, `onCategorySelect?`, `onPostSelect?`.

### Example
```tsx
import React, { useState, useMemo } from 'react';
import { BlogList, BlogPostView, BlogSidebar, BlogPostItem, useBlogs } from 'eg-web-core';

export function BlogSection() {
  const { blogs } = useBlogs('data/blog-index.json');
  const [selected, setSelected] = useState<BlogPostItem | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return blogs.filter((b) => {
      const catOk = !category || b.category === category;
      const qOk = !query || b.title.toLowerCase().includes(query.toLowerCase());
      return catOk && qOk;
    });
  }, [blogs, category, query]);

  if (selected) {
    return <BlogPostView post={selected} onBack={() => setSelected(null)} showToc showShare />;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 280px', gap: '24px' }}>
      <BlogList posts={filtered} pageSize={6} showExcerpt onSelectPost={setSelected} />
      <BlogSidebar
        categories={[{ name: 'Engineering', count: blogs.length }]}
        recentPosts={blogs.slice(0, 5)}
        selectedCategory={category}
        searchQuery={query}
        onSearchChange={setQuery}
        onCategorySelect={setCategory}
        onPostSelect={setSelected}
      />
    </div>
  );
}
```

---

## 4. `ProductGrid`, `ProductCard`, & `ProductDetail`

Application and product catalog components backed by `ProductItem[]`.

### Prop Tables
- **`ProductGridProps`:** `products: ProductItem[]`, `columns?: number`, `onSelect?: (product: ProductItem) => void`.
- **`ProductCardProps`:** `product: ProductItem`, `onSelect?: (product: ProductItem) => void`.
- **`ProductDetailProps`:** `product: ProductItem`, `onBack?: () => void`, `backLabel?: string` (`'← Back to all applications'`), `onShare?: () => void`, `customActions?: React.ReactNode`, `className?`, `style?`.

### Example
```tsx
import React, { useState } from 'react';
import { ProductGrid, ProductDetail, ProductItem, useProducts, Button } from 'eg-web-core';

export function AppsShowcase() {
  const { products } = useProducts('data/apps.json');
  const [activeApp, setActiveApp] = useState<ProductItem | null>(null);

  if (activeApp) {
    return (
      <ProductDetail
        product={activeApp}
        onBack={() => setActiveApp(null)}
        customActions={<Button variant="primary">Launch App</Button>}
      />
    );
  }

  return <ProductGrid products={products} onSelect={setActiveApp} />;
}
```

---

## 5. `UpdatesTimeline`

Filterable changelog and release history timeline supporting static JSON and live GitHub Releases.

### `UpdatesTimelineProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `updates` | `UpdateItem[]` | **Required** | Normalized release/update items |
| `title` / `subtitle` | `string` | `undefined` | Section header copy |
| `filterTabs` | `FilterTabOption[]` | Auto-inferred | Custom tab filters (`{ id, label, filter? }`) |
| `defaultFilter` | `string` | `'all'` | Initially active filter tab ID |
| `showFilterCounts` | `boolean` | `true` | Displays count badges on tabs |
| `showSearch` / `searchPlaceholder` | `boolean` / `string` | `true` | Live search bar |
| `onNavigate` / `onUpdateClick` | `Function` | `undefined` | Link navigation & card click handlers |
| `seenStorageKey` | `string` | `'eg_seen_updates'` | Marks updates seen in `localStorage` |
| `emptyMessage` / `getActionLabel` | `string` / `Function` | Defaults | Empty message & custom CTA label builder |

### Example
```tsx
import React from 'react';
import { UpdatesTimeline, useUpdates } from 'eg-web-core';

export function ChangelogView() {
  const { updates } = useUpdates({ updatesUrl: 'data/updates.json' });

  return (
    <UpdatesTimeline
      title="Release History"
      subtitle="All platform milestones and asset downloads"
      updates={updates}
      showFilterCounts
      showSearch
      onUpdateClick={(item) => console.log('Selected release:', item.version)}
    />
  );
}
```

---

## 6. `ContactForm`

Anti-spam inquiry form with arithmetic CAPTCHA, dual local + cloud rate limiting, offline fallback queueing, and direct contact channels.

### `ContactFormProps`
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` / `subtitle` / `submitButtonText` | `string` | Defaults | Form heading, subcopy, and submit label |
| `requireContactNumber` | `boolean` | `true` | Makes phone/contact input required |
| `enableCaptcha` / `lazyCaptcha` | `boolean` | `true` / `true` | Arithmetic bot check (mounts on input focus when lazy) |
| `rateLimitHours` / `rateLimitKey` | `number` / `string` | `24` / `'lastMessageTime'` | Sliding rate-limit window (`0` disables) |
| `allowLocalhostBypass` | `boolean` | `false` | Bypasses rate limiting on `localhost` / `127.0.0.1` / `[::1]` |
| `firestoreCollection` / `analyticsCollection` | `string` | `'messages'` / `'visitor_analytics'` | Firestore targets |
| `db` / `firebaseConfig` / `appName` | Various | From `FirebaseProvider` | Firebase overrides |
| `transformPayload` | `(payload) => Record<string, any>` | `undefined` | Custom Firestore document mapper |
| `onSubmit` | `(payload) => Promise<{ success, message? }>` | `undefined` | Custom backend handler (REST, Webhook, Supabase) |
| `channels` / `channelsTitle` / `channelsSubtitle` | `ContactChannel[]` / `string` | `undefined` | Side column contact cards |
| `successTitle` / `successMessage` / `maxMessageLength` | `string` / `number` | `2000` | Success confirmation and message length cap |

### Example
```tsx
import React from 'react';
import { ContactForm } from 'eg-web-core';

export function ContactUsPage() {
  return (
    <ContactForm
      title="Send an Inquiry"
      requireContactNumber={false}
      enableCaptcha
      rateLimitHours={24}
      channels={[
        { id: 'mail', label: 'Support Desk', value: 'support@example.com', href: 'mailto:support@example.com' },
      ]}
      onSubmit={async (payload) => {
        console.log('Contact payload:', payload);
        return { success: true, message: 'Message sent successfully.' };
      }}
    />
  );
}
```

---

**Previous:** [← 03. UI Primitives & Icons](./03-ui-primitives-and-icons.md) | **Next:** [05. Charts & Data Visualization →](./05-charts-and-visualization.md)
