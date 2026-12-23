"""Tests for the release automation scripts in .github/scripts."""

import importlib.util
import json
import os
import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

import pytest
import yaml

REPO_ROOT = Path(__file__).parent.parent
SCRIPTS_DIR = REPO_ROOT / ".github" / "scripts"

CONST_TEMPLATE = 'VERSION = "{version}"\n'
MANIFEST_TEMPLATE = '{{\n  "domain": "tasks",\n  "version": "{version}"\n}}\n'


def load_script(name: str):
    """Load a release script as a module (siblings importable, as in CI)."""
    if str(SCRIPTS_DIR) not in sys.path:
        sys.path.insert(0, str(SCRIPTS_DIR))
    spec = importlib.util.spec_from_file_location(name, SCRIPTS_DIR / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def _git(cwd: Path, *args: str) -> str:
    return subprocess.run(
        [
            "git",
            "-c",
            "user.email=t@t",
            "-c",
            "user.name=t",
            "-c",
            "commit.gpgsign=false",
            "-c",
            "tag.gpgsign=false",
            *args,
        ],
        cwd=cwd,
        check=True,
        capture_output=True,
        text=True,
    ).stdout.strip()


def _commit(cwd: Path, content: str, message: str) -> None:
    (cwd / "file").write_text(content)
    _git(cwd, "add", "-A")
    _git(cwd, "commit", "-qm", message)


def _commit_files(cwd: Path, message: str, *paths: str) -> None:
    for path in paths:
        target = cwd / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(f"{path} {message}\n")
    _git(cwd, "add", "-A")
    _git(cwd, "commit", "-qm", message)


# --- bump_version.py ---------------------------------------------------------


def write_version_fixtures(
    tmp_path: Path, version: str, manifest_version: str | None = None
) -> tuple[Path, Path]:
    component = tmp_path / "custom_components" / "tasks"
    component.mkdir(parents=True)
    const = component / "const.py"
    manifest = component / "manifest.json"
    const.write_text(CONST_TEMPLATE.format(version=version))
    manifest.write_text(MANIFEST_TEMPLATE.format(version=manifest_version or version))
    return const, manifest


def run_bump(tmp_path, monkeypatch, capsys, *args: str) -> str:
    monkeypatch.chdir(tmp_path)
    monkeypatch.setattr(sys, "argv", ["bump_version.py", *args])
    load_script("bump_version").main()
    return capsys.readouterr().out.strip()


def test_bump_steps_by_a_tenth_in_const_and_manifest(
    tmp_path, monkeypatch, capsys
) -> None:
    const, manifest = write_version_fixtures(tmp_path, "1.6")
    assert run_bump(tmp_path, monkeypatch, capsys) == "1.7"
    assert 'VERSION = "1.7"' in const.read_text()
    assert '"version": "1.7"' in manifest.read_text()


def test_bump_rolls_over_to_the_next_major_after_9(
    tmp_path, monkeypatch, capsys
) -> None:
    write_version_fixtures(tmp_path, "0.9")
    assert run_bump(tmp_path, monkeypatch, capsys) == "1.0"
    assert run_bump(tmp_path, monkeypatch, capsys) == "1.1"


def test_bump_drops_the_patch_part_of_older_versions(
    tmp_path, monkeypatch, capsys
) -> None:
    const, _ = write_version_fixtures(tmp_path, "1.5.27")
    assert run_bump(tmp_path, monkeypatch, capsys) == "1.6"
    assert 'VERSION = "1.6"' in const.read_text()


def test_bump_major(tmp_path, monkeypatch, capsys) -> None:
    write_version_fixtures(tmp_path, "1.6")
    assert run_bump(tmp_path, monkeypatch, capsys, "--bump", "major") == "2.0"
    assert run_bump(tmp_path, monkeypatch, capsys, "--bump", "minor") == "2.1"


def test_bump_print_current_modifies_nothing(tmp_path, monkeypatch, capsys) -> None:
    const, manifest = write_version_fixtures(tmp_path, "1.6")
    assert run_bump(tmp_path, monkeypatch, capsys, "--print-current") == "1.6"
    assert 'VERSION = "1.6"' in const.read_text()
    assert '"version": "1.6"' in manifest.read_text()


def test_bump_without_a_manifest_version_writes_nothing(
    tmp_path, monkeypatch, capsys
) -> None:
    """A bad manifest must fail before const.py is touched."""
    const, manifest = write_version_fixtures(tmp_path, "1.6")
    manifest.write_text('{\n  "domain": "tasks"\n}\n')
    with pytest.raises(ValueError, match="version field"):
        run_bump(tmp_path, monkeypatch, capsys)
    assert const.read_text() == CONST_TEMPLATE.format(version="1.6")


def test_bump_refuses_const_and_manifest_that_disagree(
    tmp_path, monkeypatch, capsys
) -> None:
    const, manifest = write_version_fixtures(tmp_path, "1.6", manifest_version="1.7")
    for args in ((), ("--print-current",)):
        with pytest.raises(ValueError, match="make them agree"):
            run_bump(tmp_path, monkeypatch, capsys, *args)
    assert const.read_text() == CONST_TEMPLATE.format(version="1.6")
    assert manifest.read_text() == MANIFEST_TEMPLATE.format(version="1.7")


# --- update_changelog.py -----------------------------------------------------


def run_update_changelog(
    tmp_path, monkeypatch, capsys, text: str, version: str = "1.5.6"
) -> tuple[str, str, str]:
    """Run the script on text; return (stdout, stderr, resulting changelog)."""
    changelog = tmp_path / "CHANGELOG.md"
    changelog.write_text(text)
    monkeypatch.setattr(sys, "argv", ["update_changelog.py", version, str(changelog)])
    load_script("update_changelog").main()
    captured = capsys.readouterr()
    return captured.out.strip(), captured.err, changelog.read_text()


def test_update_changelog_rotates_unreleased(tmp_path, monkeypatch, capsys) -> None:
    out, _, text = run_update_changelog(
        tmp_path,
        monkeypatch,
        capsys,
        "# Changelog\n\n## Unreleased\n\n- something new\n\n"
        "## 1.5.5 — 2026-08-01\n\n- old\n",
    )
    assert out == "rotated"
    assert "## Unreleased" not in text
    assert "## 1.5.6 — " in text
    assert "- something new" in text


def test_update_changelog_skips_empty_unreleased(tmp_path, monkeypatch, capsys) -> None:
    original = "# Changelog\n\n## Unreleased\n\n## 1.5.5 — 2026-08-01\n\n- old\n"
    out, err, text = run_update_changelog(tmp_path, monkeypatch, capsys, original)
    assert out == "skipped"
    assert "empty" in err
    assert text == original


def test_update_changelog_skips_a_missing_section(
    tmp_path, monkeypatch, capsys
) -> None:
    original = "# Changelog\n\n## 1.5.5 — 2026-08-01\n\n- old\n"
    out, err, text = run_update_changelog(tmp_path, monkeypatch, capsys, original)
    assert out == "skipped"
    assert "No " in err
    assert text == original


def test_update_changelog_renames_the_heading_not_an_earlier_mention(
    tmp_path, monkeypatch, capsys
) -> None:
    """str.replace's first match was the preamble, not the section heading."""
    preamble = "Add entries under a `## Unreleased` heading; releases rename it.\n"
    out, _, text = run_update_changelog(
        tmp_path,
        monkeypatch,
        capsys,
        f"# Changelog\n\n{preamble}\n## Unreleased\n\n- fixed\n\n"
        "## 1.5.5 — 2026-08-01\n\n- old\n",
    )
    assert out == "rotated"
    assert preamble in text
    assert "\n## Unreleased\n" not in text
    assert text.index("## 1.5.6 — ") < text.index("- fixed")


def test_update_changelog_rotates_a_heading_with_trailing_text(
    tmp_path, monkeypatch, capsys
) -> None:
    out, err, text = run_update_changelog(
        tmp_path,
        monkeypatch,
        capsys,
        "# Changelog\n\n## Unreleased — next\n\n- fixed\n\n## 1.5.5\n\n- old\n",
    )
    assert out == "rotated"
    assert "Dropping" in err
    assert "— next" in err
    assert "Unreleased" not in text
    assert "next" not in text
    assert "\n\n- fixed\n\n## 1.5.5" in text


def test_update_changelog_ignores_lookalike_headings(
    tmp_path, monkeypatch, capsys
) -> None:
    original = "# Changelog\n\n### Unreleased\n\n- a\n\n## Unreleasedish\n\n- b\n"
    out, _, text = run_update_changelog(tmp_path, monkeypatch, capsys, original)
    assert out == "skipped"
    assert text == original


# --- generate_release_notes.py -----------------------------------------------


def _generate_notes(tmp_path, monkeypatch, capsys, version: str, *args: str) -> str:
    monkeypatch.chdir(tmp_path)
    monkeypatch.setenv("GITHUB_REPOSITORY", "kedube/ha-tasks")
    monkeypatch.setattr(
        sys, "argv", ["generate_release_notes.py", version, "notes.md", *args]
    )
    load_script("generate_release_notes").main()
    capsys.readouterr()
    return (tmp_path / "notes.md").read_text()


def test_generate_release_notes(tmp_path, monkeypatch, capsys) -> None:
    _git(tmp_path, "init", "-q")
    _commit(tmp_path, "a", "initial commit")
    _git(tmp_path, "tag", "1.6")
    _commit(tmp_path, "b", "fix: a real change")
    _commit(tmp_path, "c", "chore(release): 1.7 [skip ci]")
    (tmp_path / "CHANGELOG.md").write_text(
        "# Changelog\n\n## 1.7 — 2026-10-01\n\n- highlight entry\n\n"
        "## 1.6 — 2026-09-26\n\n- older entry\n"
    )

    notes = _generate_notes(tmp_path, monkeypatch, capsys, "1.7")

    assert "## Highlights" in notes
    assert "- highlight entry" in notes
    assert "- older entry" not in notes
    assert "fix: a real change" in notes
    assert "chore(release)" not in notes
    assert "https://github.com/kedube/ha-tasks/compare/1.6...1.7" in notes


def test_release_notes_compare_against_the_highest_older_release(
    tmp_path, monkeypatch, capsys
) -> None:
    """Tags sort by number (10.0 after 9.9); non-release tags are ignored."""
    _git(tmp_path, "init", "-q")
    _commit(tmp_path, "a", "initial commit")
    _git(tmp_path, "tag", "9.9")
    _commit(tmp_path, "b", "change one")
    _git(tmp_path, "tag", "10.0")
    _commit(tmp_path, "c", "change two")
    for stray in ("v99.0.0", "99.0.1", "nightly"):
        _git(tmp_path, "tag", stray)

    notes = _generate_notes(tmp_path, monkeypatch, capsys, "10.1")
    assert "compare/10.0...10.1" in notes
    assert "change two" in notes
    assert "change one" not in notes


def test_changelog_section_does_not_match_a_longer_version() -> None:
    notes = load_script("generate_release_notes")
    text = "# Changelog\n\n## 1.5.27 — 2026-09-25\n\n- patch-era entry\n"
    assert notes._changelog_section("1.5", text) == ""
    assert notes._changelog_section("1.5.27", text) == "- patch-era entry"


def test_release_notes_for_a_tag_ignore_later_commits(
    tmp_path, monkeypatch, capsys
) -> None:
    """--ref describes the tag: its commits and its own CHANGELOG.md."""
    _git(tmp_path, "init", "-q")
    _commit(tmp_path, "a", "initial commit")
    _git(tmp_path, "tag", "1.6")
    _commit(tmp_path, "b", "fix: shipped in 1.7")
    (tmp_path / "CHANGELOG.md").write_text("## 1.7 — 2026-10-01\n\n- as released\n")
    _git(tmp_path, "add", "-A")
    _git(tmp_path, "commit", "-qm", "chore(release): 1.7 [skip ci]")
    _git(tmp_path, "tag", "1.7")
    _commit(tmp_path, "c", "fix: after 1.7")
    (tmp_path / "CHANGELOG.md").write_text("## 1.7 — 2026-10-01\n\n- edited later\n")

    notes = _generate_notes(tmp_path, monkeypatch, capsys, "1.7", "--ref", "1.7")
    assert "fix: shipped in 1.7" in notes
    assert "after 1.7" not in notes
    assert "- as released" in notes
    assert "edited later" not in notes


def test_release_notes_without_previous_tags(tmp_path, monkeypatch, capsys) -> None:
    _git(tmp_path, "init", "-q")
    _commit(tmp_path, "a", "initial commit")
    notes = _generate_notes(tmp_path, monkeypatch, capsys, "0.1")
    assert "initial commit" in notes
    assert "Full Changelog" not in notes

    _git(tmp_path, "tag", "0.1")
    _commit(tmp_path, "b", "chore(release): 0.2 [skip ci]")
    notes = _generate_notes(tmp_path, monkeypatch, capsys, "0.2")
    assert (
        notes
        == "**Full Changelog**: https://github.com/kedube/ha-tasks/compare/0.1...0.2\n"
    )

    # Nothing to say at all: no changelog, no commits, no earlier release.
    empty = tmp_path / "empty"
    empty.mkdir()
    _git(empty, "init", "-q")
    _commit(empty, "a", "chore(release): 0.1 [skip ci]")
    assert _generate_notes(empty, monkeypatch, capsys, "0.1") == "Release 0.1.\n"


# --- release.yml -------------------------------------------------------------


def _release_workflow() -> dict:
    path = REPO_ROOT / ".github" / "workflows" / "release.yml"
    return yaml.safe_load(path.read_text())


def test_releases_only_start_by_hand() -> None:
    # YAML 1.1 reads the bare key "on" as True.
    assert list(_release_workflow()[True]) == ["workflow_dispatch"]


def _plan(repo: Path, started_sha: str, bump: str = "minor", version: str = ""):
    """Run the workflow's "Decide what to release" step on repo's HEAD."""
    steps = _release_workflow()["jobs"]["release"]["steps"]
    script = next(step["run"] for step in steps if step.get("id") == "plan")
    output = repo.parent / "github_output"
    output.write_text("")
    result = subprocess.run(
        ["bash", "-e", "-o", "pipefail", "-c", script],
        cwd=repo,
        env={
            **os.environ,
            "PATH": f"{Path(sys.executable).parent}{os.pathsep}{os.environ['PATH']}",
            "GITHUB_OUTPUT": str(output),
            "STARTED_SHA": started_sha,
            "BUMP_INPUT": bump,
            "VERSION_INPUT": version,
        },
        capture_output=True,
        text=True,
        check=False,
    )
    outputs = dict(line.split("=", 1) for line in output.read_text().splitlines())
    return result, outputs


def test_release_plan(tmp_path) -> None:
    repo = tmp_path / "repo"
    scripts = repo / ".github" / "scripts"
    scripts.mkdir(parents=True)
    shutil.copy(SCRIPTS_DIR / "bump_version.py", scripts)
    const, manifest = write_version_fixtures(repo, "3.4")
    _git(repo, "init", "-q")
    _commit(repo, "a", "feature")
    started = _git(repo, "rev-parse", "HEAD")

    assert _plan(repo, started)[1] == {"action": "bump"}
    assert _plan(repo, started, "major")[1] == {"action": "bump"}
    assert _plan(repo, started, "none")[1] == {"action": "rebuild", "version": "3.4"}
    assert _plan(repo, started, "none", "3.1")[1]["version"] == "3.1"
    result, outputs = _plan(repo, started, "none", "v3.1")
    assert (result.returncode, outputs) == (1, {})

    # The run pushed 3.5 and then failed: re-running it finishes 3.5 instead
    # of bumping again.
    const.write_text(CONST_TEMPLATE.format(version="3.5"))
    manifest.write_text(MANIFEST_TEMPLATE.format(version="3.5"))
    _commit(repo, "b", "chore(release): 3.5 [skip ci]")
    assert _plan(repo, started)[1] == {"action": "finish", "version": "3.5"}

    # Something else was pushed since: refuse rather than release it.
    _commit(repo, "c", "another feature")
    result, outputs = _plan(repo, started)
    assert (result.returncode, outputs) == (1, {})
    assert "::error::This run was started on" in result.stdout


# --- publish_release.py ------------------------------------------------------

INTEGRATION_FILES = {
    "custom_components/tasks/__init__.py": "code v1\n",
    "custom_components/tasks/manifest.json": '{"domain": "tasks"}\n',
    "custom_components/tasks/translations/en.json": "{}\n",
    "custom_components/tasks/brand/icon.png": "png\n",
    "custom_components/tasks/panel/dist/main.js": "bundle v1\n",
    "custom_components/tasks/panel/src/main.ts": "source\n",
    "custom_components/tasks/panel/localize/en.json": "{}\n",
    "custom_components/tasks/panel/tests/x.test.ts": "test\n",
    "custom_components/tasks/panel/package.json": "{}\n",
    "custom_components/tasks/.hidden": "hidden\n",
    "README.md": "readme\n",
    "CHANGELOG.md": "# Changelog\n\n## 1.0 — 2026-01-01\n\n- first release\n",
}
SHIPPED = [
    "__init__.py",
    "brand/icon.png",
    "manifest.json",
    "panel/dist/main.js",
    "translations/en.json",
]


class FakeGitHub:
    """Stands in for the gh CLI: releases keyed by tag, every call recorded."""

    def __init__(self) -> None:
        self.releases: dict[str, dict] = {}
        self.calls: list[tuple[str, ...]] = []

    def add(self, tag: str, assets: dict[str, bytes], *, draft: bool = False) -> None:
        self.releases[tag] = {"assets": dict(assets), "draft": draft, "notes": ""}

    def verbs(self) -> list[str]:
        return [call[1] for call in self.calls]

    def __call__(self, *args: str) -> subprocess.CompletedProcess[str]:
        self.calls.append(args)
        verb, tag = args[1], args[2]
        release = self.releases.get(tag)

        def option(name: str) -> str:
            return args[args.index(name) + 1]

        if verb == "view":
            if release is None:
                return subprocess.CompletedProcess(args, 1, "", "release not found\n")
            body = {
                "assets": [{"name": name} for name in release["assets"]],
                "isDraft": release["draft"],
            }
            return subprocess.CompletedProcess(args, 0, json.dumps(body), "")
        if verb == "create":
            asset = Path(args[3])
            self.add(tag, {asset.name: asset.read_bytes()})
            self.releases[tag]["notes"] = Path(option("--notes-file")).read_text()
        elif verb == "upload":
            asset = Path(args[3])
            if asset.name in release["assets"] and "--clobber" not in args:
                return subprocess.CompletedProcess(args, 1, "", "asset exists\n")
            release["assets"][asset.name] = asset.read_bytes()
        elif verb == "download":
            target = Path(option("--dir"))
            target.mkdir(parents=True, exist_ok=True)
            name = option("--pattern")
            (target / name).write_bytes(release["assets"][name])
        elif verb == "edit":
            if "--notes-file" in args:
                release["notes"] = Path(option("--notes-file")).read_text()
            if "--draft=false" in args:
                release["draft"] = False
        return subprocess.CompletedProcess(args, 0, "", "")


def make_integration_repo(tmp_path: Path, monkeypatch) -> Path:
    """A repo with the integration layout, its first commit tagged 1.0."""
    repo = tmp_path / "repo"
    repo.mkdir()
    _git(repo, "init", "-q")
    for path, content in INTEGRATION_FILES.items():
        target = repo / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content)
    _git(repo, "add", "-A")
    _git(repo, "commit", "-qm", "initial")
    _git(repo, "tag", "1.0")
    monkeypatch.chdir(repo)
    return repo


def _publisher(monkeypatch) -> tuple[object, FakeGitHub]:
    publish = load_script("publish_release")
    github = FakeGitHub()
    monkeypatch.setattr(publish, "run_gh", github)
    return publish, github


def _zip_files(data: bytes, tmp_path: Path) -> dict[str, bytes]:
    path = tmp_path / "check.zip"
    path.write_bytes(data)
    return load_script("publish_release").zip_contents(path)


def test_zip_ships_the_integration_minus_panel_tooling(tmp_path, monkeypatch) -> None:
    make_integration_repo(tmp_path, monkeypatch)
    publish = load_script("publish_release")
    output = tmp_path / "tasks.zip"

    assert publish.build_zip("1.0", output) == SHIPPED
    with zipfile.ZipFile(output) as archive:
        names = archive.namelist()
        assert archive.read("panel/dist/main.js") == b"bundle v1\n"
    assert sorted(n for n in names if not n.endswith("/")) == SHIPPED
    assert {"brand/", "panel/", "panel/dist/", "translations/"} <= set(names)


def test_zip_is_built_from_the_tag_not_the_working_tree(tmp_path, monkeypatch) -> None:
    repo = make_integration_repo(tmp_path, monkeypatch)
    _commit_files(repo, "after the tag", "custom_components/tasks/__init__.py")
    (repo / "custom_components/tasks/manifest.json").write_text("uncommitted\n")
    publish = load_script("publish_release")

    first, second = tmp_path / "a.zip", tmp_path / "b.zip"
    publish.build_zip("1.0", first)
    publish.build_zip("1.0", second)
    contents = publish.zip_contents(first)
    assert contents["__init__.py"] == b"code v1\n"
    assert contents["manifest.json"] == b'{"domain": "tasks"}\n'
    assert first.read_bytes() == second.read_bytes()


def test_zip_of_this_repository(monkeypatch, tmp_path) -> None:
    """The real integration: runtime files ship, panel sources don't."""
    monkeypatch.chdir(REPO_ROOT)
    head = subprocess.run(
        ["git", "rev-parse", "HEAD"], capture_output=True, check=False
    )
    if head.returncode:
        pytest.skip("not a git checkout")
    names = load_script("publish_release").build_zip("HEAD", tmp_path / "tasks.zip")
    for required in (
        "__init__.py",
        "manifest.json",
        "services.yaml",
        "translations/en.json",
        "brand/icon.png",
        "panel/dist/main.js",
        "panel/dist/add-task-card.js",
    ):
        assert required in names
    panel = [name for name in names if name.startswith("panel/")]
    assert all(name.startswith("panel/dist/") for name in panel), panel


def test_publish_creates_a_missing_release(tmp_path, monkeypatch, capsys) -> None:
    make_integration_repo(tmp_path, monkeypatch)
    publish, github = _publisher(monkeypatch)

    assert publish.publish("1.0", "finish") == "created"
    create = next(call for call in github.calls if call[1] == "create")
    assert "--verify-tag" in create
    assert "--latest=true" in create
    release = github.releases["1.0"]
    assert sorted(_zip_files(release["assets"]["tasks.zip"], tmp_path)) == SHIPPED
    assert "- first release" in release["notes"]


def test_finish_leaves_a_complete_release_alone(tmp_path, monkeypatch, capsys) -> None:
    make_integration_repo(tmp_path, monkeypatch)
    publish, github = _publisher(monkeypatch)
    github.add("1.0", {"tasks.zip": b"published"})

    assert publish.publish("1.0", "finish") == "complete"
    assert github.verbs() == ["view"]
    assert github.releases["1.0"]["assets"]["tasks.zip"] == b"published"


def test_finish_completes_an_unfinished_release(tmp_path, monkeypatch, capsys) -> None:
    make_integration_repo(tmp_path, monkeypatch)
    publish, github = _publisher(monkeypatch)
    github.add("1.0", {})
    assert publish.publish("1.0", "finish") == "asset-added"
    assert "tasks.zip" in github.releases["1.0"]["assets"]

    github.add("1.0", {"tasks.zip": b"uploaded"}, draft=True)
    assert publish.publish("1.0", "finish") == "undrafted"
    assert github.releases["1.0"]["draft"] is False
    assert github.releases["1.0"]["assets"]["tasks.zip"] == b"uploaded"


def test_rebuild_keeps_an_asset_that_matches_the_tag(
    tmp_path, monkeypatch, capsys
) -> None:
    make_integration_repo(tmp_path, monkeypatch)
    publish, github = _publisher(monkeypatch)
    built = tmp_path / "built.zip"
    publish.build_zip("1.0", built)
    github.add("1.0", {"tasks.zip": built.read_bytes()})

    assert publish.publish("1.0", "rebuild") == "unchanged"
    assert "upload" not in github.verbs()
    assert "- first release" in github.releases["1.0"]["notes"]
    assert "::warning::" not in capsys.readouterr().out


def test_rebuild_replaces_an_asset_built_from_a_later_commit(
    tmp_path, monkeypatch, capsys
) -> None:
    """The old re-release path zipped main's tip under the tag's version."""
    repo = make_integration_repo(tmp_path, monkeypatch)
    _commit_files(repo, "later", "custom_components/tasks/__init__.py")
    publish, github = _publisher(monkeypatch)
    wrong = tmp_path / "wrong.zip"
    publish.build_zip("HEAD", wrong)
    github.add("1.0", {"tasks.zip": wrong.read_bytes()})

    assert publish.publish("1.0", "rebuild") == "replaced"
    out = capsys.readouterr().out
    assert "::warning::" in out
    assert "changed: __init__.py" in out
    upload = next(call for call in github.calls if call[1] == "upload")
    assert "--clobber" in upload
    asset = github.releases["1.0"]["assets"]["tasks.zip"]
    assert _zip_files(asset, tmp_path)["__init__.py"] == b"code v1\n"


def test_an_older_release_is_not_marked_latest(tmp_path, monkeypatch, capsys) -> None:
    repo = make_integration_repo(tmp_path, monkeypatch)
    _commit_files(repo, "next", "custom_components/tasks/__init__.py")
    _git(repo, "tag", "1.1")
    publish, github = _publisher(monkeypatch)

    publish.publish("1.0", "finish")
    assert "--latest=false" in next(c for c in github.calls if c[1] == "create")


def test_publish_rejects_bad_versions_and_missing_tags(
    tmp_path, monkeypatch, capsys
) -> None:
    make_integration_repo(tmp_path, monkeypatch)
    publish, github = _publisher(monkeypatch)
    with pytest.raises(SystemExit, match="not a release version"):
        publish.publish("v1.0", "finish")
    with pytest.raises(SystemExit, match="does not exist"):
        publish.publish("9.9", "rebuild")
    assert github.calls == []


def test_latest_tag_is_the_numerically_highest_release(tmp_path, monkeypatch) -> None:
    """10.0 is newer than 9.9, and stray tags never count as releases."""
    _git(tmp_path, "init", "-q")
    _commit(tmp_path, "a", "initial")
    monkeypatch.chdir(tmp_path)
    publisher = load_script("publish_release")
    assert publisher.latest_tag() is None
    for tag in ("9.9", "10.0", "v11.5.27", "nightly"):
        _git(tmp_path, "tag", tag)
    assert publisher.latest_tag() == "10.0"


def test_check_latest_warns_about_an_unfinished_release(
    tmp_path, monkeypatch, capsys
) -> None:
    make_integration_repo(tmp_path, monkeypatch)
    publish, github = _publisher(monkeypatch)

    assert publish.check_latest() == "missing"
    assert "::warning::Tag 1.0 has no GitHub release" in capsys.readouterr().out
    github.add("1.0", {})
    assert publish.check_latest() == "unfinished"
    github.add("1.0", {"tasks.zip": b"zip"}, draft=True)
    assert publish.check_latest() == "unfinished"
    github.add("1.0", {"tasks.zip": b"zip"})
    capsys.readouterr()
    assert publish.check_latest() == "complete"
    assert capsys.readouterr().out == ""


# --- verify_ci.py ------------------------------------------------------------


def _release_commit(repo: Path, version: str, *paths: str) -> None:
    for path in paths:
        target = repo / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(f"{version}\n")
    _git(repo, "add", "-A")
    _git(repo, "commit", "-qm", f"chore(release): {version} [skip ci]")


VERSION_FILES = (
    "custom_components/tasks/const.py",
    "custom_components/tasks/manifest.json",
    "CHANGELOG.md",
)


def test_release_bookkeeping_commits_are_vouched_for_by_their_parent(
    tmp_path, monkeypatch
) -> None:
    _git(tmp_path, "init", "-q")
    _commit_files(tmp_path, "feature", "custom_components/tasks/sensor.py")
    feature = _git(tmp_path, "rev-parse", "HEAD")
    _release_commit(tmp_path, "1.1", *VERSION_FILES)
    _release_commit(tmp_path, "1.2", *VERSION_FILES[:2])
    monkeypatch.chdir(tmp_path)
    verify = load_script("verify_ci")

    assert verify.vouching_commit("HEAD") == feature

    _release_commit(tmp_path, "1.3", "custom_components/tasks/sensor.py")
    head = _git(tmp_path, "rev-parse", "HEAD")
    assert verify.vouching_commit("HEAD") == head


def test_verify_ci_requires_a_successful_run(tmp_path, monkeypatch, capsys) -> None:
    _git(tmp_path, "init", "-q")
    _commit_files(tmp_path, "feature", "custom_components/tasks/sensor.py")
    feature = _git(tmp_path, "rev-parse", "HEAD")
    _release_commit(tmp_path, "1.1", *VERSION_FILES)
    monkeypatch.chdir(tmp_path)
    monkeypatch.setenv("GITHUB_REPOSITORY", "owner/repo")
    monkeypatch.setattr(sys, "argv", ["verify_ci.py"])
    verify = load_script("verify_ci")
    queries = []

    def fake_gh(count: str):
        def run(*args: str) -> subprocess.CompletedProcess[str]:
            queries.append(args)
            return subprocess.CompletedProcess(args, 0, f"{count}\n", "")

        return run

    monkeypatch.setattr(verify, "run_gh", fake_gh("0"))
    assert verify.main() == 1
    assert "::error::No successful CI run" in capsys.readouterr().out

    monkeypatch.setattr(verify, "run_gh", fake_gh("2"))
    assert verify.main() == 0
    endpoint = queries[-1][1]
    assert endpoint.startswith("repos/owner/repo/actions/workflows/ci.yml/runs")
    assert f"head_sha={feature}" in endpoint
    assert "status=success" in endpoint
