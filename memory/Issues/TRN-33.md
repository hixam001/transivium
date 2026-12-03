---
id: "memory-issues-trn-33"
type: "reference"
status: "active"
created: "2026-12-03"
updated: "2026-12-03"
confidence: "high"
source: "user-request-and-repository-evidence"
tags: ["transivium", "documentation"]
issue_key: "TRN-33"
issue_type: "Task"
summary: "Ignore local tooling/workflow files and improve the README"
issue_status: "Done"
priority: "P0"
epic: "TRN-104"
depends_on: ["TRN-32"]
requirements: []
tests: []
estimate_person_days: null
---

# TRN-33 — Gitignore cleanup and README improvement

## Acceptance criteria

- [x] `.gitignore` ignores `.github/workflows/`, `.obsidian/`, `.node-version`, `.python-version`, `AGENTS.md` and `CONTRIBUTING.md`, and those tracked paths are untracked from Git while remaining locally on disk.
- [x] `README.md` is reorganized and improved with accurate capabilities, launch instructions, API and repository overview, verification commands and documentation index, without referencing ignored files.
- [x] Memory checks and repository script unit tests pass, and changes are committed and pushed to `main` without adding contributor attribution.

## Executed evidence

`.gitignore` updated and all 8 tracked files under `.github/workflows/`, `.obsidian/`, `.node-version`, `.python-version`, `AGENTS.md` and `CONTRIBUTING.md` untracked via `git rm --cached` (retained on disk). `README.md` rewritten and verified against actual codebase routes, scripts and guides. `python scripts/memory.py refresh`, `python scripts/memory.py check` and `python -m unittest discover -s scripts -p 'test_*.py' -v` passed. Backend and frontend runtime test suites were NOT RUN (`backend/.venv` and `frontend/node_modules` not installed).

## Links

- [[README]]
- [[memory/Issues/TRN-32]]
- [[memory/Handoffs/TRN-33]]
- [[memory/Sessions/2026-12-03-TRN-33]]
