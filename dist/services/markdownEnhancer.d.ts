import { marked } from 'marked';
interface MermaidApi {
    initialize: (config: Record<string, unknown>) => void;
    run?: (options: {
        nodes: ArrayLike<HTMLElement>;
    }) => Promise<void>;
    init?: (config?: unknown, nodes?: ArrayLike<HTMLElement>) => void;
    render?: (id: string, text: string) => Promise<{
        svg: string;
    }>;
}
interface PrismApi {
    highlightAllUnder: (container: Element) => void;
    highlightElement: (element: Element) => void;
}
export declare function slugify(text: string): string;
/**
 * Escapes HTML special characters (`&`, `<`, `>`, `"`, `'`) to prevent HTML and attribute breakout injection.
 *
 * @param str Raw string input
 * @returns HTML-entity-escaped string
 *
 * @example
 * ```ts
 * escapeHtmlEntities('<a title="x">\'y\'</a>');
 * ```
 */
export declare function escapeHtmlEntities(str: string): string;
export interface ParsedFrontmatter {
    meta: Record<string, any>;
    body: string;
}
/**
 * Parses YAML frontmatter (`--- ... ---`) from Markdown text.
 * Supports quoted strings, inline `[a, b]` arrays, and one-level nested key/value maps.
 *
 * @param raw Raw Markdown text with optional YAML frontmatter block
 * @returns Parsed `meta` dictionary and remaining Markdown `body`
 *
 * @example
 * ```ts
 * const { meta, body } = parseFrontmatter('---\ntitle: Hello\n---\n# Body');
 * ```
 */
export declare function parseFrontmatter(raw: string): ParsedFrontmatter;
export interface TocHeading {
    level: number;
    text: string;
    id: string;
}
/**
 * Extracts Markdown headings (default H2 and H3) for Table of Contents navigation.
 * Skips fenced code blocks, strips inline Markdown formatting, reuses `slugify()`,
 * and deduplicates repeated heading slugs with numeric suffixes (`-1`, `-2`, ...).
 *
 * @param markdown Raw Markdown content
 * @param levels Heading levels to include (default: [2, 3])
 * @returns Ordered list of TocHeading items
 *
 * @example
 * ```ts
 * const toc = extractTocHeadings('## Overview\n```bash\n## not a heading\n```\n## Details');
 * ```
 */
export declare function extractTocHeadings(markdown: string, levels?: number[]): TocHeading[];
export declare function ensureMermaidLoaded(): Promise<MermaidApi | null>;
export declare function ensurePrismLoaded(): Promise<PrismApi | null>;
export declare function transformAlertCallouts(html: string): string;
export declare function highlightCode(rawCode: string, lang: string): string;
export declare function createCustomMarkedRenderer(): InstanceType<typeof marked.Renderer>;
/**
 * Parses raw Markdown text into sanitized HTML with syntax highlighting,
 * alert callouts, and Mermaid diagrams.
 *
 * @param markdown - Raw Markdown string
 * @returns Sanitized and formatted HTML markup
 *
 * @example
 * ```ts
 * const html = parseMarkdownToHtml('# Hello World\n> [!NOTE]\n> Note text');
 * ```
 */
export declare function parseMarkdownToHtml(markdown: string): string;
export declare function openMermaidFullscreenModal(svgEl: SVGElement, title?: string): void;
export declare function openImageLightbox(src: string, title?: string): void;
export declare function enhanceMarkdownContainer(container: HTMLElement | null, onOpenDiagramModal?: (svg: SVGElement, title: string) => void): void;
export {};
