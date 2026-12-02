"""
Generate GitHub release notes markdown for a version.

Used by publish_release.py (and so .github/workflows/release.yml). Builds the
release body from:
  1. The CHANGELOG.md section for the version (rotated there from
     "Unreleased" by update_changelog.py), shown as Highlights.
  2. The commit subjects since the previous release tag (release
     bookkeeping commits are excluded).
  3. A GitHub compare link between the previous tag and the new one.

Usage: generate_release_notes.py <version> [output_path] [--ref REF]
By default the notes describe HEAD and read CHANGELOG.md from the working
tree; with --ref (the release tag) both come from that commit instead, so
re-publishing an old release doesn't pick up later commits.
Tags are the bare version (1.6). The repository slug is taken from
$GITHUB_REPOSITORY when set.
"""

from __future__ import annotations

import argparse
import os
import re
import subprocess
from pathlib import Path

RELEASE_TAG_RE = re.compile(r"^(\d+)\.(\d+)$")


def _git(*args: str) -> str:
    return subprocess.run(
        ["git", *args],
        check=True,
        capture_output=True,
        text=True,
    ).stdout.strip()


def _version_key(version: str) -> tuple[int, ...]:
    return tuple(int(part) for part in version.split("."))


def _previous_tag(version: str) -> str | None:
    """
    Highest release tag below the version being published.

    Compared numerically rather than as strings, which would rank 9.9
    above 10.0.
    """
    current = _version_key(version)
    releases = []
    for candidate in _git("tag").splitlines():
        if RELEASE_TAG_RE.match(candidate) and _version_key(candidate) < current:
            releases.append((_version_key(candidate), candidate))
    return max(releases)[1] if releases else None


def _changelog_text(ref: str | None) -> str:
    if ref is None:
        changelog_path = Path("CHANGELOG.md")
        return (
            changelog_path.read_text(encoding="utf-8")
            if changelog_path.exists()
            else ""
        )
    try:
        return _git("show", f"{ref}:CHANGELOG.md")
    except subprocess.CalledProcessError:
        return ""


def _changelog_section(version: str, text: str) -> str:
    # (?![.\d]) keeps "1.5" from matching the old "## 1.5.27" heading.
    match = re.search(
        rf"^## {re.escape(version)}(?![.\d])[^\n]*\n(.*?)(?=^## |\Z)",
        text,
        re.MULTILINE | re.DOTALL,
    )
    return match.group(1).strip() if match else ""


def _commit_lines(previous_tag: str | None, ref: str) -> list[str]:
    log_range = f"{previous_tag}..{ref}" if previous_tag else ref
    subjects = _git("log", "--no-merges", "--format=%s (%h)", log_range).splitlines()
    return [
        f"- {subject}"
        for subject in subjects
        if subject and not subject.startswith("chore(release):")
    ]


def release_notes(version: str, ref: str | None = None) -> str:
    """
    Release notes markdown for a version.

    ref None describes HEAD with the working tree's CHANGELOG.md; otherwise
    commits and changelog both come from ref (normally the release tag).
    """
    tag = version
    repo = os.environ.get("GITHUB_REPOSITORY", "kedube/ha-tasks")
    previous_tag = _previous_tag(version)
    sections: list[str] = []

    highlights = _changelog_section(version, _changelog_text(ref))
    if highlights:
        sections.append(f"## Highlights\n\n{highlights}")

    commits = _commit_lines(previous_tag, ref or "HEAD")
    if commits:
        sections.append("## Commits\n\n" + "\n".join(commits))

    if previous_tag:
        sections.append(
            f"**Full Changelog**: "
            f"https://github.com/{repo}/compare/{previous_tag}...{tag}"
        )

    return "\n\n".join(sections) if sections else f"Release {tag}."


def main() -> int:
    """Write the release notes markdown and echo it to stdout."""
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("version")
    parser.add_argument("output_path", nargs="?", default="release_notes.md")
    parser.add_argument("--ref", help="Describe this commit (the release tag)")
    args = parser.parse_args()

    body = release_notes(args.version, args.ref)
    Path(args.output_path).write_text(body + "\n", encoding="utf-8")
    print(body)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
