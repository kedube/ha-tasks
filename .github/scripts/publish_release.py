"""
Build tasks.zip from a release tag and publish its GitHub release.

Used by .github/workflows/release.yml. The asset and the notes are always
built from the tag, never from the working tree, so a release's tasks.zip
matches its version even when main has moved on.

  publish_release.py publish <version> --mode finish
      Create the release, or complete one a failed run left unfinished
      (a draft, or no tasks.zip). A complete release is left alone, so
      re-running is safe.
  publish_release.py publish <version> --mode rebuild
      Re-publish an existing release from its tag: rebuild tasks.zip and the
      notes. A published asset whose contents differ from the tag is
      replaced, with a warning listing the differences; an identical one is
      kept.
  publish_release.py check-latest
      Warn when the newest release tag has no finished GitHub release.
  publish_release.py zip <ref> <output>
      Build tasks.zip for any commit, without touching GitHub.

tasks.zip holds everything tracked under custom_components/tasks/ except
hidden files, Python caches, and the panel's build tooling: of panel/, only
the committed bundles in panel/dist/ ship. GitHub is driven through the gh
CLI (GH_TOKEN in the environment).
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import tempfile
import time
import zipfile
from pathlib import Path

from generate_release_notes import release_notes

COMPONENT = "custom_components/tasks/"
PANEL = "panel/"
PANEL_DIST = "panel/dist/"
ASSET = "tasks.zip"
# Release tags are the bare X.Y version (no "v" prefix).
RELEASE_TAG_RE = re.compile(r"^(\d+)\.(\d+)$")
FILE_MODES = {"100644": 0o100644, "100755": 0o100755}


def _git(*args: str) -> str:
    return subprocess.run(
        ["git", *args], check=True, capture_output=True, text=True
    ).stdout.strip()


def _git_bytes(*args: str) -> bytes:
    return subprocess.run(["git", *args], check=True, capture_output=True).stdout


def run_gh(*args: str) -> subprocess.CompletedProcess[str]:
    """Run gh; tests replace this."""
    return subprocess.run(["gh", *args], capture_output=True, text=True, check=False)


def _gh(*args: str) -> str:
    result = run_gh(*args)
    if result.returncode != 0:
        msg = f"gh {' '.join(args)} failed: {result.stderr.strip()}"
        raise SystemExit(msg)
    return result.stdout


def latest_tag() -> str | None:
    """Highest release tag, compared numerically (10.0 after 9.9), or None."""
    releases = []
    for candidate in _git("tag").splitlines():
        match = RELEASE_TAG_RE.match(candidate)
        if match:
            releases.append(((int(match[1]), int(match[2])), candidate))
    return max(releases)[1] if releases else None


def is_shipped(path: str) -> bool:
    """Whether a path inside the integration directory goes into tasks.zip."""
    parts = path.split("/")
    if any(part.startswith(".") or part == "__pycache__" for part in parts):
        return False
    if path.endswith(".pyc"):
        return False
    return not path.startswith(PANEL) or path.startswith(PANEL_DIST)


def shipped_files(ref: str) -> list[tuple[str, int, str]]:
    """(path inside the integration, file mode, blob id) for each shipped file."""
    listing = _git_bytes("ls-tree", "-r", "-z", ref, "--", COMPONENT)
    files = []
    for entry in filter(None, listing.split(b"\0")):
        meta, path = entry.decode().split("\t", 1)
        mode, kind, blob = meta.split()
        relative = path.removeprefix(COMPONENT)
        if not is_shipped(relative):
            continue
        if kind != "blob" or mode not in FILE_MODES:
            msg = f"{path} at {ref} is not a regular file (mode {mode}); can't zip it"
            raise SystemExit(msg)
        files.append((relative, FILE_MODES[mode], blob))
    return sorted(files)


def build_zip(ref: str, output: Path) -> list[str]:
    """Write tasks.zip for ref; return the file paths it holds."""
    files = shipped_files(ref)
    names = [path for path, _, _ in files]
    if "manifest.json" not in names:
        msg = f"{ref} has no {COMPONENT}manifest.json"
        raise SystemExit(msg)
    # The commit's own timestamp keeps rebuilds of a tag byte-identical.
    stamp = time.gmtime(int(_git("log", "-1", "--format=%ct", ref)))[:6]
    directories = {
        "/".join(path.split("/")[:depth]) + "/"
        for path in names
        for depth in range(1, path.count("/") + 1)
    }
    blobs = {path: (mode, blob) for path, mode, blob in files}
    with zipfile.ZipFile(output, "w") as archive:
        for name in sorted(directories | set(names)):
            info = zipfile.ZipInfo(name, date_time=stamp)
            info.create_system = 3
            if name in directories:
                info.external_attr = (0o40755 << 16) | 0x10
                archive.writestr(info, b"")
                continue
            mode, blob = blobs[name]
            info.external_attr = mode << 16
            info.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(info, _git_bytes("cat-file", "blob", blob))
    return names


def zip_contents(path: Path) -> dict[str, bytes]:
    """File name -> bytes for every file (not directory) in a zip."""
    with zipfile.ZipFile(path) as archive:
        return {
            info.filename: archive.read(info)
            for info in archive.infolist()
            if not info.is_dir()
        }


def describe_differences(old: dict[str, bytes], new: dict[str, bytes]) -> list[str]:
    """Human-readable differences between two zips' contents."""
    groups = (
        ("added", sorted(new.keys() - old.keys())),
        ("removed", sorted(old.keys() - new.keys())),
        ("changed", sorted(k for k in old.keys() & new.keys() if old[k] != new[k])),
    )
    return [f"{label}: {', '.join(paths)}" for label, paths in groups if paths]


def release_state(tag: str) -> dict | None:
    """{"assets": [names], "draft": bool} for the tag's release, or None."""
    result = run_gh("release", "view", tag, "--json", "assets,isDraft")
    if result.returncode != 0:
        if "release not found" in result.stderr.lower():
            return None
        msg = f"gh release view {tag} failed: {result.stderr.strip()}"
        raise SystemExit(msg)
    data = json.loads(result.stdout)
    return {
        "assets": [asset["name"] for asset in data.get("assets", [])],
        "draft": bool(data.get("isDraft")),
    }


def _tag_exists(tag: str) -> bool:
    return (
        subprocess.run(
            ["git", "rev-parse", "-q", "--verify", f"refs/tags/{tag}^{{commit}}"],
            capture_output=True,
            check=False,
        ).returncode
        == 0
    )


def publish(version: str, mode: str) -> str:
    """Publish (finish) or re-publish (rebuild) the release for version."""
    if not RELEASE_TAG_RE.match(version):
        msg = f"{version!r} is not a release version (X.Y)"
        raise SystemExit(msg)
    tag = version
    if not _tag_exists(tag):
        msg = f"Tag {tag} does not exist; there is nothing to publish."
        raise SystemExit(msg)

    state = release_state(tag)
    complete = state is not None and not state["draft"] and ASSET in state["assets"]
    if mode == "finish" and complete:
        print(f"Release {tag} is already published with {ASSET}; nothing to do.")
        return "complete"

    latest = "true" if tag == latest_tag() else "false"
    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp)
        zip_path = work / ASSET
        build_zip(tag, zip_path)
        notes_path = work / "release_notes.md"
        notes_path.write_text(release_notes(version, ref=tag) + "\n", encoding="utf-8")

        if state is None:
            _gh(
                "release", "create", tag, str(zip_path),
                "--verify-tag", "--title", tag,
                "--notes-file", str(notes_path), f"--latest={latest}",
            )  # fmt: skip
            print(f"Published release {tag}.")
            return "created"

        outcome = "unchanged"
        if ASSET not in state["assets"]:
            _gh("release", "upload", tag, str(zip_path))
            outcome = "asset-added"
        elif mode == "rebuild":
            published = work / "published"
            _gh("release", "download", tag, "--pattern", ASSET, "--dir", str(published))
            differences = describe_differences(
                zip_contents(published / ASSET), zip_contents(zip_path)
            )
            if differences:
                print(
                    f"::warning::Replacing {ASSET} on release {tag}: the published "
                    f"asset did not match the tag ({'; '.join(differences)})."
                )
                _gh("release", "upload", tag, str(zip_path), "--clobber")
                outcome = "replaced"
            else:
                print(f"The published {ASSET} already matches tag {tag}; keeping it.")

        if mode == "rebuild":
            _gh("release", "edit", tag, "--notes-file", str(notes_path))
        if state["draft"]:
            _gh("release", "edit", tag, "--draft=false", f"--latest={latest}")
            outcome = "undrafted" if outcome == "unchanged" else outcome
        print(f"Release {tag}: {outcome}.")
        return outcome


def check_latest() -> str:
    """Warn (as a workflow annotation) if the newest tag's release is unfinished."""
    tag = latest_tag()
    if tag is None:
        return "untagged"
    state = release_state(tag)
    hint = (
        "Re-run the release run that pushed it, or run the Release workflow "
        f"with bump=none and version={tag}."
    )
    if state is None:
        print(
            f"::warning::Tag {tag} has no GitHub release, so HACS can't offer it. {hint}"
        )
        return "missing"
    if state["draft"] or ASSET not in state["assets"]:
        problem = "is still a draft" if state["draft"] else f"has no {ASSET}"
        print(f"::warning::Release {tag} {problem}, so HACS can't install it. {hint}")
        return "unfinished"
    return "complete"


def main() -> int:
    """Dispatch the publish, check-latest and zip commands."""
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    publish_parser = commands.add_parser("publish")
    publish_parser.add_argument("version")
    publish_parser.add_argument("--mode", choices=("finish", "rebuild"), required=True)
    commands.add_parser("check-latest")
    zip_parser = commands.add_parser("zip")
    zip_parser.add_argument("ref")
    zip_parser.add_argument("output", type=Path)
    args = parser.parse_args()

    if args.command == "publish":
        publish(args.version, args.mode)
    elif args.command == "check-latest":
        check_latest()
    else:
        for name in build_zip(args.ref, args.output):
            print(name)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
