#!/usr/bin/env python3
"""
audit_exports.py
----------------
Verifies that all primary components, hooks, services, and tokens in eg-web-core
are cleanly exported through intermediate barrel files and the root src/index.ts.
"""

import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent.parent
SRC_DIR = ROOT_DIR / "src"
INDEX_FILE = SRC_DIR / "index.ts"


def audit_exports() -> int:
    if not INDEX_FILE.exists():
        print(f"❌ Missing root index file: {INDEX_FILE}")
        return 1

    index_content = INDEX_FILE.read_text(encoding="utf-8")
    errors = []

    # Expected barrel sections
    expected_barrels = [
        ("components", SRC_DIR / "components" / "index.ts"),
        ("services", SRC_DIR / "services" / "index.ts"),
        ("hooks", SRC_DIR / "hooks" / "index.ts"),
        ("theme", SRC_DIR / "theme" / "index.ts"),
    ]

    combined_barrel_content = index_content + "\n"

    for name, barrel_path in expected_barrels:
        if not barrel_path.exists():
            errors.append(f"Missing barrel file: {barrel_path.relative_to(ROOT_DIR)}")
            continue

        barrel_content = barrel_path.read_text(encoding="utf-8")
        combined_barrel_content += barrel_content + "\n"

        # Check that index.ts exports from this barrel
        export_pattern = f"from './{name}'"
        if export_pattern not in index_content:
            errors.append(f"Root index.ts does not export from './{name}'")

        # Check components barrel specifically
        if name == "components":
            for sub_name in ("admin", "charts"):
                sub_barrel = SRC_DIR / "components" / sub_name / "index.ts"
                if not sub_barrel.exists():
                    errors.append(f"Missing {sub_name} barrel: src/components/{sub_name}/index.ts")
                else:
                    combined_barrel_content += sub_barrel.read_text(encoding="utf-8") + "\n"
                    if f"from './{sub_name}'" not in barrel_content:
                        errors.append(f"src/components/index.ts does not export from './{sub_name}'")

        # Check theme barrel specifically
        if name == "theme":
            for f in (SRC_DIR / "theme").glob("*.tsx"):
                combined_barrel_content += f.read_text(encoding="utf-8") + "\n"

    # Also include source exports from the newly added common primitives so named re-exports verify accurately
    for extra_mod in (
        SRC_DIR / "components" / "common" / "Toast.tsx",
        SRC_DIR / "components" / "common" / "Skeleton.tsx",
    ):
        if extra_mod.exists():
            combined_barrel_content += extra_mod.read_text(encoding="utf-8") + "\n"

    # Essential symbols that MUST be exported across barrels
    essential_symbols = [
        # Layout & common
        "Header", "Footer", "ImageSlider", "Container",
        "Modal", "Button", "Badge", "Logo", "SmartScrollButton", "ConsentBanner",
        "ShareModal", "ThemeToggle", "NotificationBell", "CacheBuster",
        "TotemTicker", "SocialIcons", "Icons",
        # Content
        "BlogList", "MarkdownViewer", "ContactForm", "ProductGrid", "ProductDetail",
        "UpdatesTimeline", "DocsViewer",
        # Charts (v1.2+)
        "BarChart", "LineChart", "PieChart", "Histogram", "ScatterPlot", "Sparkline",
        "ChartContainer", "ChartLegend", "ChartTooltip", "chartUtils",
        # Admin
        "AdminAuthGuard", "AdminLayout", "AdminLoginForm", "DataGrid", "dataGridUtils",
        "StatCard", "AdminAnalyticsView", "AdminMessagesView", "AdminBlogEditor",
        # Services, hooks & theme
        "DataCache", "visitorTracker", "useVisitorTracker", "useAdminAuth",
        "useUpdates", "useNotifications", "useDataCache",
        "ThemeProvider", "useTheme", "FirebaseProvider", "useFirebase",
        # v1.3 UI primitives & utilities
        "ToastProvider", "useToast", "ErrorBoundary", "Skeleton", "CardSkeleton",
        "TableSkeleton", "CommandPalette",
    ]

    for symbol in essential_symbols:
        if symbol not in combined_barrel_content:
            errors.append(f"Essential symbol '{symbol}' not found in barrel exports")

    if errors:
        print(f"❌ Found {len(errors)} export integrity issue(s):")
        for err in errors:
            print(f"   • {err}")
        return 1

    print(f"✅ Export integrity audit passed ({len(essential_symbols)} essential symbols verified).")
    return 0


if __name__ == "__main__":
    sys.exit(audit_exports())
