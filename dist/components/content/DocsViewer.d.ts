import { default as React } from 'react';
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
    /** Sync active article ID with URL query parameter (`?doc=<id>`) for bookmarking & sharing (default: false). */
    syncUrl?: boolean;
    /** Show a thin sticky reading progress bar at the top of the viewport (default: false). */
    showReadingProgress?: boolean;
    className?: string;
    style?: React.CSSProperties;
}
/**
 * Interactive documentation explorer featuring categorized collapsible sidebar,
 * live fuzzy search, auto-generated Table of Contents ("On This Page"),
 * copyable code snippets, breadcrumb navigation, interactive Mermaid diagrams,
 * and XSS-sanitized Markdown pane.
 *
 * @example
 * ```tsx
 * <DocsViewer
 *   articles={docArticles}
 *   defaultArticleId="cli-flags"
 * />
 * ```
 */
export declare const DocsViewer: React.FC<DocsViewerProps>;
