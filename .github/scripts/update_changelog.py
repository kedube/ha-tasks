"""
Rotate the CHANGELOG.md "Unreleased" section into a released version section.

Used by .github/workflows/release.yml. If CHANGELOG.md has a non-empty
"## Unreleased" section, its heading is renamed to "## <version> — <date>".
A heading with trailing text ("## Unreleased — next") is rotated too, and the
dropped text is reported on stderr. If there is no Unreleased content, the
changelog is left untouched (the release notes fall back to the commit list).
Prints "rotated" or "skipped"; the reason for a skip goes to stderr.
"""

from __future__ import annotations

import datetime
import re
import sys
from pathlib import Path

# The first "## Unreleased" heading line (with any trailing text) and the
# section body up to the next "## " heading or the end of the file.
UNRELEASED_RE = re.compile(
    r"^## Unreleased\b(?P<suffix>[^\n]*)(?P<body>.*?)(?=^## |\Z)",
    re.MULTILINE | re.DOTALL,
)


def rotate(text: str, version: str, today: str) -> str | None:
    """Return the changelog with Unreleased renamed, or None to leave it."""
    match = UNRELEASED_RE.search(text)
    if match is None:
        print('No "## Unreleased" section in the changelog.', file=sys.stderr)
        return None
    if not match["body"].strip():
        print('The "## Unreleased" section is empty.', file=sys.stderr)
        return None
    if match["suffix"].strip():
        print(
            f'Dropping "{match["suffix"].strip()}" from the Unreleased heading.',
            file=sys.stderr,
        )
    # Replace exactly the heading the regex matched, never an earlier
    # mention of "## Unreleased" elsewhere in the file.
    heading = f"## {version} — {today}"
    return text[: match.start()] + heading + text[match.end("suffix") :]


def main() -> int:
    """Rotate the changelog for the version given on the command line."""
    if len(sys.argv) < 2:
        msg = "usage: update_changelog.py <version> [changelog_path]"
        raise SystemExit(msg)
    version = sys.argv[1]
    changelog_path = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("CHANGELOG.md")

    today = datetime.datetime.now(tz=datetime.UTC).date().isoformat()
    updated = rotate(changelog_path.read_text(encoding="utf-8"), version, today)
    if updated is None:
        print("skipped")
        return 0
    changelog_path.write_text(updated, encoding="utf-8")
    print("rotated")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
