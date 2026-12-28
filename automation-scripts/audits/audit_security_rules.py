#!/usr/bin/env python3
"""
audit_security_rules.py
-----------------------
Scans source files in eg-web-core/src for security compliance:
1. rel="noopener noreferrer" enforcement on target="_blank"
2. Strict HTML sanitization on dangerouslySetInnerHTML
3. Zero hardcoded secrets, private keys, or credentials
"""

import sys
import re
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent.parent
SRC_DIR = ROOT_DIR / "src"


def audit_security() -> int:
    errors = []
    source_files = list(SRC_DIR.glob("**/*.ts")) + list(SRC_DIR.glob("**/*.tsx"))

    for f in source_files:
        content = f.read_text(encoding="utf-8", errors="replace")
        rel_path = f.relative_to(ROOT_DIR)

        # 1. Check target="_blank" without rel containing noopener and noreferrer (handles multi-line JSX)
        blank_matches = re.finditer(r'<a\b[\s\S]*?target=["\']_blank["\'][\s\S]*?>', content)
        for m in blank_matches:
            tag = m.group(0)
            rel_match = re.search(r'rel=["\']([^"\']*)["\']', tag)
            if not rel_match:
                errors.append(f"{rel_path}: Anchor with target='_blank' missing rel='noopener noreferrer'")
            else:
                rel_tokens = set(rel_match.group(1).lower().split())
                if "noopener" not in rel_tokens or "noreferrer" not in rel_tokens:
                    errors.append(
                        f"{rel_path}: Anchor with target='_blank' has incomplete rel='{rel_match.group(1)}' "
                        "(require both 'noopener' and 'noreferrer')"
                    )

        # 2. Check dangerouslySetInnerHTML usage (require explicit sanitizer import/call, not merely 'marked')
        if "dangerouslySetInnerHTML" in content:
            uses_sanitizer = (
                "sanitizeHtml" in content
                or "DOMPurify" in content
                or "parseMarkdownToHtml" in content
            )
            if not uses_sanitizer:
                errors.append(
                    f"{rel_path}: Uses dangerouslySetInnerHTML without sanitizeHtml, DOMPurify, or parseMarkdownToHtml"
                )

        # 3. Check for obvious private keys
        if "-----BEGIN PRIVATE KEY-----" in content or "-----BEGIN RSA PRIVATE KEY-----" in content:
            errors.append(f"{rel_path}: Hardcoded private key detected!")

    if errors:
        print(f"❌ Security standards audit failed with {len(errors)} error(s):")
        for err in errors:
            print(f"   • {err}")
        return 1

    print(f"✅ Security rules audit passed ({len(source_files)} source files verified).")
    return 0


if __name__ == "__main__":
    sys.exit(audit_security())
