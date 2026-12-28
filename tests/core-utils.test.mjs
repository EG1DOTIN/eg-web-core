import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizeUrl,
  sanitizeHtml,
  escapeHtmlEntities,
  highlightCode,
  extractTocHeadings,
  parseMarkdownToHtml,
  parseFrontmatter,
  slugify,
  getFoucPreventScript,
  computeNiceScale,
  computeHistogramBins,
  computeLinearRegression,
  formatBytes,
  detectPlatform,
  normalizeCategory,
  getTodayDateString,
  detectOS,
  detectBrowser,
  generateMathCaptcha,
  normalizeGpuRenderer,
  DataCache,
} from '../dist/index.js';

describe('sanitizer utilities', () => {
  it('blocks dangerous protocols and control-character obfuscation', () => {
    assert.equal(sanitizeUrl('javascript:alert(1)'), '#');
    assert.equal(sanitizeUrl('java\x00script:alert(1)'), '#');
    assert.equal(sanitizeUrl('vbscript:msgbox(1)'), '#');
    assert.equal(sanitizeUrl('data:text/html,<script>alert(1)</script>'), '#');
  });

  it('returns cleaned URLs without embedded control characters', () => {
    assert.equal(sanitizeUrl('https://ex\x00ample.com/path'), 'https://example.com/path');
    assert.equal(sanitizeUrl('/docs/guide'), '/docs/guide');
  });

  it('restricts image data URIs when allowImageDataUri is false', () => {
    assert.equal(sanitizeUrl('data:image/svg+xml;base64,PHN2Zz4=', '#', false), '#');
    assert.equal(sanitizeUrl('data:image/png;base64,iVBORw==', '#', true), 'data:image/png;base64,iVBORw==');
  });

  it('strips scripts, forms, dangerous URLs, and inline event handlers even without DOMParser (SSR)', () => {
    const dirty = [
      '<p>Hello</p>',
      '<script>alert(1)</script>',
      '<form action="/steal"><input></form>',
      '<img src="x" onerror="alert(2)">',
      '<a href="  JaVa\x00ScRiPt:alert(3)">bad</a>',
      '<img src="data:text/html;base64,PHNjcmlwdD4=">',
    ].join('');
    const clean = sanitizeHtml(dirty);
    assert.ok(clean.includes('<p>Hello</p>'));
    assert.ok(!clean.includes('<script'));
    assert.ok(!clean.includes('<form'));
    assert.ok(!/onerror\s*=/i.test(clean));
    assert.ok(!/javascript:/i.test(clean));
    assert.ok(!/data:text\/html/i.test(clean));
  });
});

describe('markdownEnhancer utilities', () => {
  it('escapes HTML entities including single and double quotes', () => {
    assert.equal(escapeHtmlEntities('a "b" \'c\' <d> & e'), 'a &quot;b&quot; &#39;c&#39; &lt;d&gt; &amp; e');
  });

  it('classifies javascript and typescript properly without C++ false positives', () => {
    const js = highlightCode('const url = "https://example.com"; // comment', 'javascript');
    assert.ok(js.includes('hljs-keyword') && js.includes('const'));
    assert.ok(js.includes('hljs-string') && js.includes('https://example.com'));
    assert.ok(!js.match(/hljs-comment[^>]*>[^<]*example\.com/));

    const ts = highlightCode('interface Item { id: string }', 'typescript');
    assert.ok(ts.includes('hljs-keyword') && ts.includes('interface'));
  });

  it('extracts TOC headings skipping fenced code blocks and deduplicating slugs', () => {
    const md = [
      '## Overview!',
      '```bash',
      '## Not a heading',
      '```',
      '## Overview!',
      '### `Code` **Bold**',
    ].join('\n');
    assert.deepEqual(extractTocHeadings(md), [
      { level: 2, text: 'Overview!', id: 'overview' },
      { level: 2, text: 'Overview!', id: 'overview-1' },
      { level: 3, text: 'Code Bold', id: 'code-bold' },
    ]);
  });

  it('keeps duplicate heading IDs aligned between extractTocHeadings and parseMarkdownToHtml', () => {
    const md = '## Intro\nOne\n## Intro\nTwo';
    const tocIds = extractTocHeadings(md).map((h) => h.id);
    const htmlIds = [...parseMarkdownToHtml(md).matchAll(/<h2[^>]*id="([^"]*)"/g)].map((m) => m[1]);
    assert.deepEqual(tocIds, ['intro', 'intro-1']);
    assert.deepEqual(htmlIds, tocIds);
  });

  it('parses YAML frontmatter with quoted values, inline arrays, and nested maps', () => {
    const raw = [
      '---',
      'title: "Hello World"',
      'tags: [guide, web]',
      'version:',
      '  version-string: "1.2.3"',
      '---',
      '# Body Heading',
    ].join('\n');
    const { meta, body } = parseFrontmatter(raw);
    assert.equal(meta.title, 'Hello World');
    assert.deepEqual(meta.tags, ['guide', 'web']);
    assert.equal(meta.version['version-string'], '1.2.3');
    assert.equal(body.trim(), '# Body Heading');
  });

  it('slugifies headings consistently', () => {
    assert.equal(slugify(' API Guide: v2! '), 'api-guide-v2');
  });
});

describe('ThemeContext, DataCache, contact, visitor, updates, and chart helpers', () => {
  it('safely escapes FOUC script arguments and handles system theme', () => {
    const s = getFoucPreventScript("k'ey", 'system');
    assert.ok(s.includes('"k\'ey"'));
    assert.ok(s.includes('prefers-color-scheme: dark'));
  });

  it('parses app markdown via DataCache with sanitized HTML and metadata', () => {
    const app = DataCache.parseAppMarkdown(
      '---\nname: Sample App\nslug: sample-app\nversion: "2.0.0"\n---\n## Features\n<script>alert(1)</script>',
      'sample-app'
    );
    assert.ok(app);
    assert.equal(app.name, 'Sample App');
    assert.equal(app.version, '2.0.0');
    assert.ok(!String(app.full_description).includes('<script'));
  });

  it('computes chart nice scale, histogram bins, and linear regression', () => {
    const scale = computeNiceScale(0, 95, 5);
    assert.ok(Array.isArray(scale.ticks) && scale.ticks.length >= 2);
    const hist = computeHistogramBins([1, 2, 2, 3, 5, 8, 9, 10], 4);
    assert.equal(hist.bins.length, 4);
    const reg = computeLinearRegression([
      { x: 1, y: 2 },
      { x: 2, y: 4 },
      { x: 3, y: 6 },
    ]);
    assert.ok(reg && Math.abs(reg.slope - 2) < 1e-6 && Math.abs(reg.r2 - 1) < 1e-6);
  });

  it('formats update metadata and platform detection', () => {
    assert.equal(formatBytes(1024), '1.0 KB');
    assert.equal(detectPlatform('app-setup.exe'), 'windows');
    assert.equal(detectPlatform('app.AppImage'), 'linux');
    assert.equal(normalizeCategory('bugfix'), 'BUG-FIX');
  });

  it('handles visitor tracking and contact captcha helpers', () => {
    assert.match(getTodayDateString(), /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(detectOS('Mozilla/5.0 (X11; Linux x86_64)'), 'Linux');
    assert.equal(detectBrowser('Mozilla/5.0 Chrome/120.0.0.0 Safari/537.36'), 'Chrome');
    assert.equal(normalizeGpuRenderer('ANGLE (Intel, Mesa Intel(R) UHD Graphics, OpenGL 4.6)'), 'mesa intel uhd graphics');
    const c = generateMathCaptcha();
    assert.ok(typeof c.expected === 'number' && c.expected >= 0);
  });
});
