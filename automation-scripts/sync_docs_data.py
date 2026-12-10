#!/usr/bin/env python3
"""
sync_docs_data.py
-----------------
Generates src/dev/docsData.ts directly from the canonical Markdown guides in
eg-web-core/docs/ (README.md, complete-guide/*.md, and DEVELOPER_GUIDE.md)
so the online DocsViewer showcase stays synchronized without duplicate entries.

Usage:
    python3 automation-scripts/sync_docs_data.py
"""

import json
import math
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DOCS_DIR = ROOT_DIR / "docs"
OUTPUT_FILE = ROOT_DIR / "src" / "dev" / "docsData.ts"

ARTICLES_MANIFEST = [
    {
        "file": "README.md",
        "id": "overview",
        "title": "Architecture & Overview",
        "category": "Getting Started",
        "tags": ["architecture", "overview", "quickstart"],
    },
    {
        "file": "complete-guide/README.md",
        "id": "complete-guide-index",
        "title": "Complete Handbook Index",
        "category": "Complete Guide",
        "tags": ["handbook", "index", "reference"],
    },
    {
        "file": "complete-guide/00-getting-started.md",
        "id": "guide-00-getting-started",
        "title": "00. Getting Started & Architecture",
        "category": "Complete Guide",
        "tags": ["install", "setup", "exports", "architecture"],
    },
    {
        "file": "complete-guide/01-theming-and-tokens.md",
        "id": "guide-01-theming-tokens",
        "title": "01. Theming, Tokens & Firebase Context",
        "category": "Complete Guide",
        "tags": ["themeprovider", "usetheme", "tokens", "firebase"],
    },
    {
        "file": "complete-guide/02-layout-and-navigation.md",
        "id": "guide-02-layout-navigation",
        "title": "02. Layout & Navigation Components",
        "category": "Complete Guide",
        "tags": ["header", "footer", "imageslider", "container"],
    },
    {
        "file": "complete-guide/03-ui-primitives-and-icons.md",
        "id": "guide-03-ui-primitives",
        "title": "03. UI Primitives & Iconography",
        "category": "Complete Guide",
        "tags": ["button", "badge", "modal", "icons", "consent"],
    },
    {
        "file": "complete-guide/04-content-and-domain-modules.md",
        "id": "guide-04-content-modules",
        "title": "04. Content & Domain Modules",
        "category": "Complete Guide",
        "tags": ["markdownviewer", "docsviewer", "bloglist", "productgrid", "contactform"],
    },
    {
        "file": "complete-guide/05-charts-and-visualization.md",
        "id": "guide-05-charts",
        "title": "05. Charts & Data Visualization",
        "category": "Complete Guide",
        "tags": ["barchart", "linechart", "piechart", "histogram", "scatterplot", "sparkline"],
    },
    {
        "file": "complete-guide/06-admin-suite-and-datagrid.md",
        "id": "guide-06-admin-datagrid",
        "title": "06. Admin Suite & Enhanced DataGrid",
        "category": "Complete Guide",
        "tags": ["datagrid", "admin", "2fa", "analytics", "statcard"],
    },
    {
        "file": "complete-guide/07-hooks-api.md",
        "id": "guide-07-hooks-api",
        "title": "07. React Hooks API Reference",
        "category": "Complete Guide",
        "tags": ["hooks", "useproducts", "useadminauth", "usevisitortracker", "usenotifications", "useupdates"],
    },
    {
        "file": "complete-guide/08-services-datacache-and-security.md",
        "id": "guide-08-services-core",
        "title": "08. Services: DataCache, Sanitizer, AdminAuth & Telemetry",
        "category": "Complete Guide",
        "tags": ["datacache", "sanitizer", "adminauthservice", "visitortracker"],
    },
    {
        "file": "complete-guide/09-services-contact-updates-firebase-markdown.md",
        "id": "guide-09-services-ext",
        "title": "09. Services: Contact, Updates, Firebase & Markdown",
        "category": "Complete Guide",
        "tags": ["contactservice", "updatesservice", "firebase", "markdownenhancer"],
    },
    {
        "file": "complete-guide/10-build-testing-and-deployment.md",
        "id": "guide-10-build-deployment",
        "title": "10. Build, Audits & Deployment",
        "category": "Complete Guide",
        "tags": ["build", "audits", "deployment", "troubleshooting"],
    },
    {
        "file": "DEVELOPER_GUIDE.md",
        "id": "developer-guide",
        "title": "Developer & Release Quick Guide",
        "category": "Workflows & Ops",
        "tags": ["guide", "release", "testing", "ci-cd"],
    },
]


def estimate_reading_time(content: str) -> str:
    words = len(content.split())
    minutes = max(1, math.ceil(words / 200))
    return f"{minutes} min read"


def main() -> int:
    articles = []
    for entry in ARTICLES_MANIFEST:
        md_path = DOCS_DIR / entry["file"]
        if not md_path.exists():
            raise FileNotFoundError(f"Missing documentation source file: {md_path}")
        content = md_path.read_text(encoding="utf-8")
        articles.append(
            {
                "id": entry["id"],
                "title": entry["title"],
                "category": entry["category"],
                "content": content,
                "tags": entry["tags"],
                "readingTime": estimate_reading_time(content),
            }
        )

    header = (
        "// Auto-generated from eg-web-core/docs/*.md via automation-scripts/sync_docs_data.py\n"
        "import type { DocArticle } from '../components/content/DocsViewer';\n\n"
        "export const CORE_DOCUMENTATION_ARTICLES: DocArticle[] = "
    )
    payload = json.dumps(articles, indent=2) + ";\n"
    OUTPUT_FILE.write_text(header + payload, encoding="utf-8")
    print(f"Synced {len(articles)} documentation articles to {OUTPUT_FILE.relative_to(ROOT_DIR)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
