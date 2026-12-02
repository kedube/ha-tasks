"""
Check that CI passed on the commit a manual release is cut from.

Used by .github/workflows/release.yml for manually dispatched minor/major
bumps (automatic releases only ever run after a green CI run). Exits 1 with
an error annotation unless the CI workflow has a successful run for the
commit.

Release bookkeeping commits ("chore(release): X.Y [skip ci]") never run CI.
When HEAD is one, and it changes nothing but the version files, the commit it
was made on vouches for it instead.

Usage: verify_ci.py [commit]   (default HEAD; needs GH_TOKEN and
$GITHUB_REPOSITORY)
"""

from __future__ import annotations

import os
import re
import subprocess
import sys

CI_WORKFLOW = "ci.yml"
RELEASE_SUBJECT_RE = re.compile(r"^chore\(release\): \S+ \[skip ci\]$")
VERSION_FILES = frozenset(
    {
        "CHANGELOG.md",
        "custom_components/tasks/const.py",
        "custom_components/tasks/manifest.json",
    }
)


def _git(*args: str) -> str:
    return subprocess.run(
        ["git", *args], check=True, capture_output=True, text=True
    ).stdout.strip()


def run_gh(*args: str) -> subprocess.CompletedProcess[str]:
    """Run gh; tests replace this."""
    return subprocess.run(["gh", *args], capture_output=True, text=True, check=False)


def vouching_commit(commit: str) -> str:
    """The commit whose CI run speaks for commit (itself, unless bookkeeping)."""
    sha = _git("rev-parse", f"{commit}^{{commit}}")
    while RELEASE_SUBJECT_RE.match(_git("log", "-1", "--format=%s", sha)):
        parents = _git("rev-list", "--parents", "-n", "1", sha).split()[1:]
        if len(parents) != 1:
            break
        changed = _git("diff", "--name-only", "--no-renames", parents[0], sha)
        if not set(changed.splitlines()) <= VERSION_FILES:
            break
        sha = parents[0]
    return sha


def ci_passed(sha: str, repo: str) -> bool:
    """Whether the CI workflow has a successful run for sha."""
    result = run_gh(
        "api",
        f"repos/{repo}/actions/workflows/{CI_WORKFLOW}/runs"
        f"?head_sha={sha}&status=success&per_page=1",
        "--jq",
        ".total_count",
    )
    if result.returncode != 0:
        msg = f"Could not query CI runs for {sha}: {result.stderr.strip()}"
        raise SystemExit(msg)
    return int(result.stdout.strip() or "0") > 0


def main() -> int:
    """Exit 0 when CI passed for the commit being released, else 1."""
    commit = sys.argv[1] if len(sys.argv) > 1 else "HEAD"
    repo = os.environ.get("GITHUB_REPOSITORY", "kedube/ha-tasks")
    sha = vouching_commit(commit)
    if ci_passed(sha, repo):
        print(f"CI passed for {sha}.")
        return 0
    print(
        f"::error::No successful CI run for {sha}. Wait for CI on main to pass "
        "(or re-run it) before releasing."
    )
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
